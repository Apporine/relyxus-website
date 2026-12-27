// Renders the two page case study PDFs from /case-studies/print/<slug>
// into public/case-studies/<slug>.pdf. Run after any change to a story:
//   npm run pdfs
// Needs Chrome or Chromium installed; set CHROME_PATH if it is not found.
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { chromium } from "playwright-core";

const candidates = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);
const executablePath = candidates.find((p) => existsSync(p));
if (!executablePath) throw new Error("Chrome not found. Set CHROME_PATH.");

const caseSlugs = [...readFileSync("src/data/case-studies.ts", "utf8").matchAll(/^    slug: "([a-z0-9-]+)"/gm)].map((m) => m[1]);

const port = 4329;
const server = spawn("npx", ["astro", "preview", "--port", String(port)], { stdio: "ignore", shell: true });
await new Promise((r) => setTimeout(r, 4000));

const browser = await chromium.launch({ executablePath });
const page = await browser.newPage();
try {
  for (const slug of caseSlugs) {
    await page.goto(`http://localhost:${port}/case-studies/print/${slug}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: `public/case-studies/${slug}.pdf`, format: "A4", printBackground: true, preferCSSPageSize: true });
    console.log(`public/case-studies/${slug}.pdf`);
  }
} finally {
  await browser.close();
  server.kill();
}
