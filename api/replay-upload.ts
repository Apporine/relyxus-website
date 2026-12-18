// Replay uploads: hands the visitor's browser a short lived, single file
// upload token for the private Vercel Blob store, so incident files go
// straight into Relyxus owned storage and never through a third party script.
// BLOB_READ_WRITE_TOKEN is set by Vercel when the Blob store is connected.

import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";

const ALLOWED = /^https:\/\/((www\.)?relyxus\.com|relyxus-website[a-z0-9-]*\.vercel\.app)$|^http:\/\/localhost(:\d+)?$/;
const TYPES = /\.(pdf|doc|docx|txt|md|csv|xlsx|json|log|zip)$/i;
const FREE_MAIL = /@(gmail|googlemail|yahoo|hotmail|outlook|live|msn|icloud|me|aol|proton|protonmail|gmx|mail|yandex|zoho)\./i;
const MAX_BYTES = 20 * 1024 * 1024;
// At most 30 file tokens per visitor address every 30 minutes.
const seen = new Map<string, number[]>();

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}

// Emails the team through Resend. Needs RESEND_API_KEY; REPLAY_ALERT_FROM must be an address on a domain verified in Resend.
async function alert(pathname: string, who: { name?: string; email?: string; company?: string; size?: number }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) { console.warn("replay alert skipped: RESEND_API_KEY is not set"); return; }
  const size = who.size ? (who.size >= 1048576 ? (who.size / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(who.size / 1024)) + " KB") : "unknown size";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.REPLAY_ALERT_FROM || "Relyxus alerts <alerts@relyxus.com>",
      to: [process.env.REPLAY_ALERT_TO || "support@relyxus.com"],
      reply_to: who.email,
      subject: `Replay file uploaded: ${who.name || who.email}, ${who.company || "no company"}`,
      text: [`${who.name || ""} (${who.email || ""}) from ${who.company || ""} uploaded a file for a replay.`, "", `File: ${pathname} (${size})`, "Store: relyxus-replays (private Vercel Blob)", "Fetch it: vercel blob get " + pathname, "", "Reply to this email to reach the sender."].join("\n"),
    }),
  });
  if (!res.ok) console.error("replay alert failed", res.status, await res.text().catch(() => ""));
}

export async function POST(req: Request): Promise<Response> {
  const origin = req.headers.get("origin") || "";
  if (!ALLOWED.test(origin)) return json({ error: "forbidden" }, 403);
  if (!process.env.BLOB_READ_WRITE_TOKEN) return json({ error: "uploads_not_configured" }, 503);

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  const now = Date.now(), recent = (seen.get(ip) || []).filter((t) => now - t < 30 * 60e3);
  if (recent.length >= 30) return json({ error: "too_many_uploads" }, 429);
  seen.set(ip, [...recent, now]);

  let body: HandleUploadBody;
  try { body = (await req.json()) as HandleUploadBody; } catch { return json({ error: "bad_request" }, 400); }

  try {
    const result = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        let who: { name?: string; email?: string; company?: string; size?: number } = {};
        try { who = JSON.parse(clientPayload || "{}"); } catch {}
        const email = String(who.email || "").trim();
        if (!String(who.name || "").trim() || !String(who.company || "").trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || FREE_MAIL.test(email)) throw new Error("Add your name, company and work email first.");
        if (!pathname.startsWith("replay/") || !TYPES.test(pathname) || pathname.includes("..")) throw new Error("That file type is not accepted.");
        return {
          maximumSizeInBytes: MAX_BYTES,
          addRandomSuffix: true,
          validUntil: now + 15 * 60e3,
          tokenPayload: JSON.stringify({ name: String(who.name).trim().slice(0, 100), email, company: String(who.company).trim().slice(0, 160), size: Number(who.size) || 0 }),
        };
      },
      // Vercel calls this once the file is stored, so the alert does not depend on the visitor's browser staying open.
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        let who: { name?: string; email?: string; company?: string; size?: number } = {};
        try { who = JSON.parse(tokenPayload || "{}"); } catch {}
        await alert(blob.pathname, who);
      },
    });
    return json(result);
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "upload_failed" }, 400);
  }
}
