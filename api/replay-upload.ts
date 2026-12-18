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
        let who: { name?: string; email?: string; company?: string } = {};
        try { who = JSON.parse(clientPayload || "{}"); } catch {}
        const email = String(who.email || "").trim();
        if (!String(who.name || "").trim() || !String(who.company || "").trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || FREE_MAIL.test(email)) throw new Error("Add your name, company and work email first.");
        if (!pathname.startsWith("replay/") || !TYPES.test(pathname) || pathname.includes("..")) throw new Error("That file type is not accepted.");
        return {
          maximumSizeInBytes: MAX_BYTES,
          addRandomSuffix: true,
          validUntil: now + 15 * 60e3,
          tokenPayload: JSON.stringify({ email }),
        };
      },
    });
    return json(result);
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "upload_failed" }, 400);
  }
}
