// Markdown for agents: a page requested with Accept: text/markdown is served
// from the copy written at build time. Browsers never send that, so they get HTML.
import { next, rewrite } from "@vercel/functions";

// Pages only: nothing with a file extension, and not the API or MCP routes.
export const config = { matcher: ["/", "/((?!api/|mcp|_md/|_astro/|\\.well-known/)[^.]*)"] };

export default function middleware(req: Request) {
  const wants = (req.headers.get("accept") || "").split(",").some((part) => {
    const [type, ...params] = part.split(";").map((s) => s.trim().toLowerCase());
    return type === "text/markdown" && !params.some((p) => /^q=0(\.0*)?$/.test(p));
  });
  if (!wants || (req.method !== "GET" && req.method !== "HEAD")) return next();
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "") || "/index";
  return rewrite(new URL(`/_md${path}.md`, url), { headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" } });
}
