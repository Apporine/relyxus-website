// Runs after astro build. Writes a Markdown copy of every page to dist/_md and
// the agent skills index, whose digest must match the published SKILL.md.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import TurndownService from "turndown";

const SITE = "https://www.relyxus.com";
const turndown = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", codeBlockStyle: "fenced" });
turndown.remove(["script", "style", "noscript", "template", "button", "form", "video", "nav"]);
turndown.addRule("drop-svg", { filter: (node) => node.nodeName.toLowerCase() === "svg", replacement: () => "" });

const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const pages = [];
for (const file of readdirSync("dist", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const name = relative("dist", join("dist", file)).replace(/\\/g, "/").replace(/\.html$/, "");
  // 404 and the noindex print layouts behind the case study PDFs are not pages to index.
  if (name === "404" || name.startsWith("case-studies/print/")) continue;
  const html = readFileSync(join("dist", file), "utf8");
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "Relyxus");
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  // The navbar sits inside <main>; it repeats on every page, so leave it out.
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1].replace(/<header class="r-nav"[\s\S]*?<\/header>/, "");
  if (!main) throw new Error(`No <main> in ${file}`);
  const path = name === "index" ? "/" : `/${name}`;
  const out = join("dist/_md", `${name}.md`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, `# ${title}\n\n${description}\n\nSource: ${SITE}${path}\n\n${turndown.turndown(main)}\n`);
  pages.push({ path, title, description, markdown: `/_md/${name}.md` });
}
pages.sort((a, b) => a.path.localeCompare(b.path));
writeFileSync("dist/_md/index.json", JSON.stringify(pages, null, 2));

const skillPath = ".well-known/agent-skills/relyxus-website/SKILL.md";
const skill = readFileSync(join("dist", skillPath));
writeFileSync("dist/.well-known/agent-skills/index.json", JSON.stringify({
  $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
  skills: [{
    name: "relyxus-website",
    type: "skill-md",
    description: skill.toString().match(/^description:\s*(.+?)\r?$/m)[1],
    url: `/${skillPath}`,
    digest: `sha256:${createHash("sha256").update(skill).digest("hex")}`,
  }],
}, null, 2));
console.log(`agent files written: ${pages.length} pages`);
