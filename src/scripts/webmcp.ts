// WebMCP: offers the site's read and navigation actions to AI agents running in
// the browser. Does nothing where the browser has no WebMCP support.
type Entry = { path: string; title: string; description: string; markdown: string };
type Input = Record<string, unknown>;

export function registerTools(): void {
  const manager = (window as any).toolManager, context = (document as any).modelContext;
  if (!manager && !context?.registerTool) return;
  const pages = async (): Promise<Entry[]> => (await fetch("/_md/index.json")).json();
  const find = async (path: unknown) => {
    const page = (await pages()).find((p) => p.path === path);
    if (!page) throw new Error(`No page at ${String(path)}. Call list_pages for the valid paths.`);
    return page;
  };
  const none = { type: "object", properties: {} };
  const byPath = { type: "object", properties: { path: { type: "string", description: "Page path from list_pages, for example /pricing" } }, required: ["path"] };
  const tools = [
    { name: "list_pages", title: "List pages", description: "List every public Relyxus page with its path, title and description.", inputSchema: none, readOnly: true,
      execute: async () => (await pages()).map(({ path, title, description }) => ({ path, title, description })) },
    { name: "read_page", title: "Read page", description: "Read one Relyxus page as Markdown without leaving the current page.", inputSchema: byPath, readOnly: true,
      execute: async ({ path }: Input) => (await fetch((await find(path)).markdown)).text() },
    { name: "open_page", title: "Open page", description: "Show the visitor one Relyxus page.", inputSchema: byPath, readOnly: false,
      execute: async ({ path }: Input) => { const page = await find(path); setTimeout(() => location.assign(page.path)); return `Opening ${page.path}`; } },
    { name: "book_demo", title: "Book a demo", description: "Take the visitor to the demo booking section. It does not submit anything.", inputSchema: none, readOnly: false,
      execute: async () => { setTimeout(() => location.assign("/demo#book")); return "Opening the demo booking section"; } },
  ];
  for (const { name, title, description, inputSchema, readOnly, execute } of tools) {
    const annotations = { readOnlyHint: readOnly };
    try {
      const done = manager
        ? manager.registerTool({ name, naturalLanguageProperties: { title, description, inputSchema, annotations }, execute })
        : context.registerTool({ name, title, description, inputSchema, annotations, execute });
      Promise.resolve(done).catch(() => {});
    } catch { /* an unsupported draft of the API must not break the page */ }
  }
}
