// Read-only MCP server (streamable HTTP, stateless) over the public pages.
// It reads the Markdown copies written at build time by scripts/agent-files.mjs.
const SITE = "https://www.relyxus.com";
const OWN = /^https:\/\/((www\.)?relyxus\.com|relyxus-website[a-z0-9-]*\.vercel\.app)$|^http:\/\/localhost(:\d+)?$/;
const PROTOCOLS = ["2025-11-25", "2025-06-18", "2025-03-26"];
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, MCP-Protocol-Version, Mcp-Session-Id",
};
const TOOLS = [
  { name: "list_pages", title: "List pages", description: "List every public Relyxus page with its path, title and description.", inputSchema: { type: "object", properties: {} }, annotations: { readOnlyHint: true } },
  { name: "read_page", title: "Read page", description: "Read one public Relyxus page as Markdown.", inputSchema: { type: "object", properties: { path: { type: "string", description: "Page path from list_pages, for example /pricing" } }, required: ["path"] }, annotations: { readOnlyHint: true } },
];

type Entry = { path: string; title: string; description: string; markdown: string };

const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: CORS });

async function callTool(origin: string, name: string, args: Record<string, unknown>) {
  const index = await fetch(`${origin}/_md/index.json`);
  if (!index.ok) throw new Error("Page list unavailable");
  const pages = (await index.json()) as Entry[];
  const text = (t: string, isError = false) => ({ content: [{ type: "text", text: t }], isError });
  if (name === "list_pages") return text(JSON.stringify(pages.map(({ path, title, description }) => ({ path, title, description }))));
  // Only paths from the list are fetched.
  const page = pages.find((p) => p.path === args.path);
  if (!page) return text(`No page at ${String(args.path)}. Call list_pages for the valid paths.`, true);
  const res = await fetch(origin + page.markdown);
  return res.ok ? text(await res.text()) : text("That page could not be read.", true);
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS });
}

export function GET(): Response {
  return new Response(null, { status: 405, headers: { ...CORS, Allow: "POST, OPTIONS" } });
}

export async function POST(req: Request): Promise<Response> {
  let msg: { jsonrpc?: string; id?: string | number; method?: string; params?: Record<string, any> };
  try { msg = await req.json(); } catch { return reply({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400); }
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return reply({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid request" } }, 400);
  if (msg.id === undefined) return new Response(null, { status: 202, headers: CORS });

  const { id, method, params = {} } = msg;
  const ok = (result: unknown) => reply({ jsonrpc: "2.0", id, result });
  const fail = (code: number, message: string) => reply({ jsonrpc: "2.0", id, error: { code, message } });

  if (method === "initialize") {
    const asked = String(params.protocolVersion);
    return ok({ protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0], capabilities: { tools: {} }, serverInfo: { name: "com.relyxus/website", version: "1.0.0" } });
  }
  if (method === "ping") return ok({});
  if (method === "tools/list") return ok({ tools: TOOLS });
  if (method === "tools/call") {
    if (!TOOLS.some((t) => t.name === params.name)) return fail(-32602, "Unknown tool");
    const own = new URL(req.url).origin;
    try { return ok(await callTool(OWN.test(own) ? own : SITE, params.name, params.arguments ?? {})); }
    catch { return fail(-32603, "Could not read the site"); }
  }
  return fail(-32601, "Method not found");
}
