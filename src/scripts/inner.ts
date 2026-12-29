// Behaviour for the inner pages. Nothing here changes how a page looks at
// rest: it makes the approved designs work. Questions open, the demo form
// books, the deadline calculator calculates, chips toggle.

import { sendLead, leadsOn, mirrorLead } from "./assistant/leads";

const $$ = <T extends HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const FREE_MAIL = /@(gmail|googlemail|yahoo|hotmail|outlook|live|msn|icloud|me|aol|proton|protonmail|gmx|mail|yandex|zoho)\./i;
const pad = (n: number) => String(n).padStart(2, "0");

export function wire() {
  faq();
  copyLink();
  toggles();
  stackPicker();
  askChips();
  replay();
  demoForm();
  calculator();
  toc();
  docs();
  clearStorage();
  trust();
  smallBits();
}

// Legal document cards: the privacy notice opens; signed documents are requested through the form.
function docs() {
  $$(".lh-doc").forEach((d) => {
    const t = d.querySelector("b")?.textContent?.trim() || "";
    d.style.cursor = "pointer"; d.setAttribute("role", "link"); d.tabIndex = 0; d.setAttribute("aria-label", t);
    if (/privacy/i.test(t)) {
      d.addEventListener("click", () => (location.href = "/privacy"));
      d.addEventListener("keydown", (e) => { if (e.key === "Enter") location.href = "/privacy"; });
      return;
    }
    // signed documents are requested through the Talk to the team form, so the request becomes a lead
    d.dataset.leadForm = t + " request";
    d.addEventListener("keydown", (e) => { if (e.key === "Enter") d.click(); });
  });
}

// Privacy page: one button clears everything the site keeps in the browser.
function clearStorage() {
  $$<HTMLButtonElement>("[data-clear-storage]").forEach((b) => b.addEventListener("click", () => {
    try { localStorage.removeItem("relyxus.visited"); sessionStorage.removeItem("vigil.chat.v2"); } catch {}
    b.textContent = "Cleared. Nothing from this site is stored in your browser"; b.disabled = true;
  }));
}

// Article contents links scroll to their heading.
function toc() {
  const heads = $$(".pgm h2");
  $$(".ar-toc a, .lg-toc a").forEach((a) => {
    const t = a.textContent?.trim().toLowerCase() || "";
    const h = heads.find((x) => x.textContent?.trim().toLowerCase().startsWith(t));
    if (!h) return;
    h.id ||= t.replace(/[^a-z0-9]+/g, "-");
    a.setAttribute("href", "#" + h.id);
  });
}

// Questions and answers open one at a time.
function faq() {
  $$(".qi").forEach((q) => {
    const b = q.querySelector<HTMLElement>("b"); if (!b) return;
    b.setAttribute("role", "button"); b.tabIndex = 0; b.style.cursor = "pointer";
    b.setAttribute("aria-expanded", String(q.classList.contains("on")));
    const flip = () => { q.classList.toggle("on"); b.setAttribute("aria-expanded", String(q.classList.contains("on"))); };
    b.addEventListener("click", flip);
    b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  });
}

function copyLink() {
  $$("span.b1").filter((s) => s.textContent?.trim() === "Copy link").forEach((s) => {
    s.setAttribute("role", "button"); s.tabIndex = 0; s.style.cursor = "pointer";
    s.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText("https://www.relyxus.com/trust"); s.textContent = "Link copied"; setTimeout(() => (s.textContent = "Copy link"), 2000); } catch {}
    });
  });
}

// Choice chips in the designs that should respond when clicked.
function toggles() {
  $$(".dm-tg span, .dc-ck span").forEach((s) => {
    s.setAttribute("role", "checkbox"); s.tabIndex = 0; s.style.cursor = "pointer";
    s.setAttribute("aria-checked", String(s.classList.contains("on")));
    const flip = () => { s.classList.toggle("on"); s.setAttribute("aria-checked", String(s.classList.contains("on"))); s.dispatchEvent(new Event("change", { bubbles: true })); };
    s.addEventListener("click", flip);
    s.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } });
  });
}

function stackPicker() {
  const box = document.querySelector<HTMLElement>(".in-pick"); if (!box) return;
  const go = box.parentElement?.querySelector<HTMLAnchorElement>("a.b1");
  const update = () => {
    const on = $$(".in-pick span.on", document).map((s) => s.textContent?.trim()).filter((t) => t && t !== "Something else");
    if (go) go.dataset.ask = `I'd like a demo with my stack: ${on.join(", ")}`;
  };
  $$("span", box).forEach((s) => {
    s.setAttribute("role", "checkbox"); s.tabIndex = 0; s.style.cursor = "pointer";
    s.setAttribute("aria-checked", String(s.classList.contains("on")));
    const flip = () => { s.classList.toggle("on"); s.setAttribute("aria-checked", String(s.classList.contains("on"))); update(); };
    s.addEventListener("click", flip);
    s.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } });
  });
  update();
}

// Suggested questions on the Vigil page open the website assistant.
function askChips() {
  $$(".vg-sug span, .vg-conv .ask span, .ask span").forEach((s) => {
    s.dataset.ask = s.textContent?.trim() || ""; s.setAttribute("role", "button"); s.tabIndex = 0; s.style.cursor = "pointer";
  });
  const box = document.querySelector<HTMLElement>(".vg-ask");
  if (box) {
    const live = (import.meta.env.PUBLIC_LIVE_DEMO_URL as string | undefined) || "/demo#book";
    box.style.cursor = "pointer"; box.setAttribute("role", "link"); box.tabIndex = 0;
    box.addEventListener("click", () => (location.href = live));
  }
}

const REPLAY_EXT = /\.(pdf|doc|docx|txt|md|csv|xlsx|json|log|zip)$/i;
const REPLAY_MAX = 20 * 1024 * 1024;

function replay() {
  const body = "Hello,\n\nI'd like a free replay of one of our past incidents. I've attached what we have:\n\n- The postmortem or incident review\n- The timeline\n- Chat or bridge notes, with names removed\n- Which regulators we reported to\n\nName:\nCompany:\n";
  const href = `mailto:support@relyxus.com?subject=${encodeURIComponent("Replay my outage")}&body=${encodeURIComponent(body)}`;
  const mb = (n: number) => (n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : n >= 1024 ? Math.round(n / 1024) + " KB" : n + " B");
  const setup = (u: HTMLElement) => {
    const send = u.querySelector<HTMLElement>(".b1");
    if (!leadsOn) {
      u.style.cursor = "pointer"; u.setAttribute("role", "link"); u.tabIndex = 0;
      u.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) return; location.href = href; });
      u.addEventListener("keydown", (e) => { if (e.key === "Enter") location.href = href; });
      return;
    }
    // With the lead sheet connected: real upload into a private Google Drive folder.
    const original = u.innerHTML;
    // Only the drop area opens the file picker, not the space around the Send button.
    const drop = document.createElement("div"); drop.className = "rpl-drop";
    for (const el of [...u.children]) { if (el === send) break; drop.append(el); }
    u.prepend(drop);
    const orLine = drop.querySelector<HTMLElement>(".rpl-or");
    if (orLine) orLine.insertAdjacentHTML("beforebegin", `<p class="rpl-browse"><button type="button" class="rpl-pick">or browse files</button></p>`);
    const pick = document.createElement("input"); pick.type = "file"; pick.multiple = true; pick.hidden = true;
    pick.accept = ".pdf,.doc,.docx,.txt,.md,.csv,.xlsx,.json,.log,.zip";
    const box = document.createElement("form"); box.className = "rpl-form"; box.noValidate = true;
    const field = (n: string, label: string, type: string, ac: string) => `<label for="rpl-${n}">${label}</label><input id="rpl-${n}" name="${n}" type="${type}" placeholder="${label}" autocomplete="${ac}" aria-describedby="rpl-${n}-e"><span class="rpl-e" id="rpl-${n}-e" role="alert"></span>`;
    box.innerHTML = field("name", "Your name", "text", "name") + field("email", "Work email", "email", "email") + field("company", "Company", "text", "organization")
      + `<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="rpl-hp"><ul class="rpl-files"></ul><span class="rpl-e rpl-fe" role="alert"></span>`;
    u.append(pick); drop.after(box);
    let files: File[] = [];
    const list = box.querySelector<HTMLElement>(".rpl-files")!, fileErr = box.querySelector<HTMLElement>(".rpl-fe")!;
    const input = (n: string) => box.querySelector<HTMLInputElement>(`[name=${n}]`)!;
    const setErr = (n: string, msg: string) => {
      const el = box.querySelector<HTMLElement>(`#rpl-${n}-e`); if (el) el.textContent = msg;
      input(n).classList.toggle("bad", !!msg); input(n).setAttribute("aria-invalid", String(!!msg));
    };
    const clear = () => { ["name", "email", "company"].forEach((n) => setErr(n, "")); fileErr.textContent = ""; };
    const draw = () => {
      list.innerHTML = "";
      files.forEach((f, i) => {
        const li = document.createElement("li"); const t = document.createElement("span"); t.textContent = `${f.name} (${mb(f.size)})`;
        const x = document.createElement("button"); x.type = "button"; x.textContent = "\u00d7"; x.setAttribute("aria-label", `Remove ${f.name}`);
        x.addEventListener("click", (e) => { e.stopPropagation(); files.splice(i, 1); fileErr.textContent = ""; draw(); });
        li.append(t, x); list.append(li);
      });
    };
    // New files are added to the list, never replace it. Dropped files get the same checks as picked ones.
    const take = (fl: FileList | null) => {
      const bad: string[] = []; let total = files.reduce((a, f) => a + f.size, 0);
      for (const f of [...(fl || [])]) {
        if (!REPLAY_EXT.test(f.name)) { bad.push(`${f.name} is not a supported type`); continue; }
        if (files.some((x) => x.name === f.name && x.size === f.size)) continue;
        if (files.length >= 10) { bad.push("Up to 10 files"); break; }
        if (total + f.size > REPLAY_MAX) { bad.push(`${f.name} would take you over 20 MB in total`); continue; }
        files.push(f); total += f.size;
      }
      draw(); fileErr.textContent = bad.length ? bad.join(". ") + ". Email anything else to support@relyxus.com." : "";
    };
    drop.style.cursor = "pointer";
    drop.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) return; pick.click(); });
    pick.addEventListener("change", () => { take(pick.files); pick.value = ""; });
    u.addEventListener("dragover", (e) => { e.preventDefault(); u.classList.add("drag"); });
    u.addEventListener("dragleave", () => u.classList.remove("drag"));
    u.addEventListener("drop", (e) => { e.preventDefault(); u.classList.remove("drag"); take(e.dataTransfer?.files || null); });
    box.addEventListener("input", (e) => { const n = (e.target as HTMLInputElement).name; if (n) setErr(n, ""); });
    send?.setAttribute("role", "button"); if (send) { send.tabIndex = 0; send.style.cursor = "pointer"; }
    const status = document.createElement("div"); status.className = "rpl-prog"; status.hidden = true;
    status.innerHTML = `<div class="rpl-bar2"><i></i></div><span role="status"></span>`; send?.after(status);
    const bar = status.querySelector<HTMLElement>("i")!, pct = status.querySelector<HTMLElement>("span")!;
    let busy = false;
    const submit = async () => {
      if (busy || !send) return;
      const name = input("name").value.trim(), email = input("email").value.trim(), company = input("company").value.trim();
      clear();
      let first: HTMLElement | null = null; const bad = (n: string, m: string) => { setErr(n, m); first ||= input(n); };
      if (!name) bad("name", "Add your name.");
      if (!email) bad("email", "Add your work email.");
      else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) bad("email", "Enter a valid email address.");
      else if (FREE_MAIL.test(email)) bad("email", "Please use your company email, not a personal one.");
      if (!company) bad("company", "Add your company.");
      if (!files.length) { fileErr.textContent = "Choose at least one file, or email them to support@relyxus.com."; first ||= drop; }
      if (first) { first.scrollIntoView({ block: "center", behavior: "smooth" }); if (first instanceof HTMLInputElement) first.focus(); return; }
      if (input("website").value) return; // spam trap
      busy = true; send.setAttribute("aria-disabled", "true"); send.classList.add("busy"); send.textContent = "Sending"; status.hidden = false; bar.style.width = "0%"; pct.textContent = "Starting upload";
      const fail = (why = "") => { busy = false; send.removeAttribute("aria-disabled"); send.classList.remove("busy"); send.textContent = "Send for replay"; status.hidden = true; fileErr.textContent = (why ? why + " " : "That did not send. ") + "You can also email your files to support@relyxus.com."; };
      // Files go straight into Relyxus' private Vercel Blob store; the lead sheet only receives who sent them and where they are.
      try {
        const { upload } = await import("@vercel/blob/client");
        const total = files.reduce((a, f) => a + f.size, 0) || 1, done = files.map(() => 0);
        const stamp = new Date().toISOString().slice(0, 10);
        const stored: string[] = [];
        for (const [i, f] of files.entries()) {
          const safe = f.name.replace(/[^A-Za-z0-9._-]+/g, "_");
          const b = await upload(`replay/${stamp}/${safe}`, f, {
            access: "private", handleUploadUrl: "/api/replay-upload", multipart: f.size > 8 * 1024 * 1024,
            clientPayload: JSON.stringify({ name, email, company, size: f.size }),
            onUploadProgress: ({ loaded }) => { done[i] = loaded; const p = Math.min(100, Math.round((done.reduce((a, x) => a + x, 0) / total) * 100)); bar.style.width = p + "%"; pct.textContent = `Uploading ${p}%`; },
          });
          done[i] = f.size; stored.push(`${b.pathname} (${mb(f.size)})`);
        }
        bar.style.width = "100%"; pct.textContent = "Upload complete, confirming"; send.textContent = "Finishing";
        const note = JSON.stringify({ kind: "replay", lead: { name, email, company, questions: ["Replay files in the private Vercel Blob store relyxus-replays:", ...stored], interest: "Replay" }, files: [], blobFiles: stored, page: location.pathname, sentAt: new Date().toISOString() });
        mirrorLead({ name, email, company }, "Outage replay");
        try { await fetch(import.meta.env.PUBLIC_VIGIL_LEADS_URL as string, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: note }); } catch {}
      } catch (e) {
        return fail(/Add your name/.test(String(e)) ? "Check your name, company and work email." : "");
      }
      u.innerHTML = `<h3>Sent for replay</h3><p>Thank you, ${name.split(" ")[0].replace(/[<>&]/g, "")}. The team will confirm by email to ${email.replace(/[<>&]/g, "")}, usually with a few questions.</p><div class="rpl-next"><button type="button" class="b1 rpl-again">Send another file</button><a class="b2" href="/demo#book">Book a call</a></div>`;
      const done = u.querySelector<HTMLElement>("h3"); if (done) { done.tabIndex = -1; done.focus({ preventScroll: true }); }
      u.scrollIntoView({ block: "center", behavior: "smooth" });
      u.querySelector(".rpl-again")?.addEventListener("click", () => {
        u.innerHTML = original; setup(u);
        const again = u.querySelector<HTMLFormElement>(".rpl-form");
        if (again) { (again.elements.namedItem("name") as HTMLInputElement).value = name; (again.elements.namedItem("email") as HTMLInputElement).value = email; (again.elements.namedItem("company") as HTMLInputElement).value = company; }
        u.querySelector<HTMLElement>(".rpl-pick")?.focus();
      });
    };
    box.addEventListener("submit", (e) => { e.preventDefault(); submit(); });
    box.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.target as HTMLElement).tagName === "INPUT") { e.preventDefault(); submit(); } });
    send?.addEventListener("click", submit);
    send?.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); submit(); } });
  };
  $$(".rpl-up").forEach(setup);
}

// The demo booking form: real fields in the approved layout.
function demoForm() {
  const f = document.querySelector<HTMLElement>(".dm-form"); if (!f) return;
  const fields: [string, string, string, string][] = [["name", "text", "Emma Clarke", "name"], ["email", "email", "emma@examplebank.co.uk", "email"], ["company", "text", "Example Bank", "organization"], ["role", "text", "Head of operational resilience", "organization-title"]];
  $$(".dm-f .ip", f).forEach((ip, i) => {
    const [n, t, ph, ac] = fields[i] || ["x", "text", "", "off"];
    const label = ip.parentElement!.querySelector("label")!;
    const inp = document.createElement("input"); inp.className = "ip"; inp.type = t; inp.name = n; inp.placeholder = ph; inp.setAttribute("autocomplete", ac); inp.id = "dm-" + n; inp.required = n !== "role";
    label.htmlFor = inp.id; ip.replaceWith(inp);
  });
  const cal = f.querySelector<HTMLElement>(".dm-cal")!, sl = f.querySelector<HTMLElement>(".dm-sl")!, go = f.querySelector<HTMLElement>(".dm-go")!;
  const days: Date[] = []; const d = new Date(); d.setHours(12, 0, 0, 0);
  while (days.length < 5) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) days.push(new Date(d)); }
  cal.innerHTML = days.map((x, i) => `<button type="button" class="${i === 1 ? "on" : ""}" data-i="${i}">${x.toLocaleDateString("en-GB", { weekday: "short" })}<b>${x.getDate()}</b></button>`).join("");
  sl.innerHTML = ["09:30", "11:00", "14:00", "15:30", "16:30"].map((t, i) => `<button type="button" class="${i === 1 ? "on" : ""}">${t}</button>`).join("");
  let day = 1, slot = "11:00";
  const label = () => { const x = days[day]; go.textContent = `Book ${x.toLocaleDateString("en-GB", { weekday: "long" })} ${x.getDate()} at ${slot}`; };
  cal.addEventListener("click", (e) => { const b = (e.target as HTMLElement).closest("button"); if (!b) return; $$("button", cal).forEach((x) => x.classList.remove("on")); b.classList.add("on"); day = +b.dataset.i!; label(); });
  sl.addEventListener("click", (e) => { const b = (e.target as HTMLElement).closest("button"); if (!b) return; $$("button", sl).forEach((x) => x.classList.remove("on")); b.classList.add("on"); slot = b.textContent!; label(); });
  label();
  const btn = document.createElement("button"); btn.type = "button"; btn.className = go.className; btn.textContent = go.textContent; go.replaceWith(btn);
  const note = document.createElement("p"); note.className = "dm-err"; note.setAttribute("role", "alert"); btn.after(note);
  const refresh = () => { btn.textContent = `Book ${days[day].toLocaleDateString("en-GB", { weekday: "long" })} ${days[day].getDate()} at ${slot}`; };
  cal.addEventListener("click", refresh); sl.addEventListener("click", refresh);
  btn.addEventListener("click", async () => {
    const v = (n: string) => (f.querySelector<HTMLInputElement>(`[name=${n}]`)?.value || "").trim();
    const name = v("name"), email = v("email"), company = v("company"), role = v("role");
    if (!name || !company) { note.textContent = "Add your name and company."; return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { note.textContent = "Add a valid work email."; return; }
    if (FREE_MAIL.test(email)) { note.textContent = "Use your work email, so we can prepare for your company."; return; }
    note.textContent = "";
    const regs = $$(".dm-tg span.on", f).map((s) => s.textContent).join(", ");
    const when = `${days[day].toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} at ${slot}, UK time`;
    const lead = { name, email, company, sector: role, regulators: regs, interest: `Demo, ${when}`, questions: [], page: location.pathname, startedAt: new Date().toISOString() };
    if (leadsOn) {
      btn.disabled = true; await sendLead(lead, []);
      f.innerHTML = `<h3>Request sent</h3><p class="dm-ok">Thank you, ${name.split(" ")[0]}. We have asked for ${when}. The team will confirm by email to ${email}.</p>`;
    } else {
      const body = `Name: ${name}\nWork email: ${email}\nCompany: ${company}\nRole: ${role}\nRegulators: ${regs}\nPreferred time: ${when}`;
      location.href = `mailto:support@relyxus.com?subject=${encodeURIComponent("Demo request, " + company)}&body=${encodeURIComponent(body)}`;
      f.innerHTML = `<h3>One last step</h3><p class="dm-ok">Your email app has opened with your request for ${when}. Send it, and the team will confirm by email.</p>`;
    }
  });
}

// The deadline calculator, following the published rules.
type Rule = { id: string; name: string; place: string; what: string; at: (det: Date, cls: Date, hrs: number) => Date; then: string; c: string };
const H = 3600e3;
const RULES: Rule[] = [
  { id: "MAS", name: "MAS", place: "Singapore", what: "Notify within 1 hour of discovery", at: (d) => new Date(+d + H), then: "Root cause report in 14 days", c: "#FF6B4A" },
  { id: "Your contracts", name: "Your contract", place: "", what: "Notice to affected clients", at: (d, _c, h) => new Date(+d + h * H), then: "As your contract says", c: "#FFB199" },
  { id: "US service provider", name: "US service provider", place: "United States", what: "Tell your bank customers after 4 hours of material disruption", at: (d) => new Date(+d + 4 * H), then: "As soon as possible", c: "#C79A8C" },
  { id: "DORA", name: "DORA", place: "European Union", what: "Initial notification, 4 hours from classification", at: (d, c) => new Date(Math.min(+c + 4 * H, +d + 24 * H)), then: "Then 72h, 1 month", c: "#F2C27B" },
  { id: "FCA and PRA", name: "FCA and PRA", place: "United Kingdom", what: "Initial report, generally 24 hours", at: (_d, c) => new Date(+c + 24 * H), then: "Final in 30 working days", c: "#9FB4D6" },
  { id: "US banks", name: "US banking agencies", place: "United States", what: "Notify within 36 hours of determination", at: (_d, c) => new Date(+c + 36 * H), then: "Primary federal regulator", c: "#3DAE80" },
];

function calculator() {
  const app = document.querySelector<HTMLElement>(".dc-app"); if (!app) return;
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const local = (x: Date) => `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}T${pad(x.getHours())}:${pad(x.getMinutes())}`;
  const now = new Date(); now.setSeconds(0, 0);
  const det0 = new Date(+now - 82 * 60e3);
  const ips = $$(".dc-f .ip", app);
  const mk = (ip: HTMLElement, type: string, value: string, id: string, extra = "") => {
    const lab = ip.parentElement!.querySelector("label")!;
    const wrap = document.createElement("div"); wrap.className = "ip";
    wrap.innerHTML = `<input id="${id}" type="${type}" value="${value}" ${extra}><span>${type === "number" ? "hours from detection" : tz}</span>`;
    lab.htmlFor = id; ip.replaceWith(wrap); return wrap.querySelector("input")!;
  };
  const det = mk(ips[0], "datetime-local", local(det0), "dc-det");
  const cls = mk(ips[1], "datetime-local", local(now), "dc-cls");
  const hrs = mk(ips[2], "number", "4", "dc-hrs", 'min="1" max="168" step="1"');
  const go = app.querySelector<HTMLElement>(".dc-in .b1");
  const out = app.querySelector<HTMLElement>(".dc-out")!, line = out.querySelector<HTMLElement>(".dc-line")!, hd = out.querySelector<HTMLElement>(".hd span")!;
  const fmt = (x: Date) => x.toLocaleString("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit" }).replace(",", "");
  let rows: { r: Rule; t: Date }[] = [];

  const run = () => {
    const d = new Date(det.value), c = new Date(cls.value), h = Math.max(1, +hrs.value || 4);
    if (isNaN(+d) || isNaN(+c)) return;
    const on = $$(".dc-ck span.on", app).map((s) => s.textContent?.trim());
    rows = RULES.filter((r) => on.includes(r.id)).map((r) => ({ r, t: r.at(d, c < d ? d : c, h) })).sort((a, b) => +a.t - +b.t);
    $$(".dc-row", out).forEach((x) => x.remove());
    hd.textContent = `${rows.length} ${rows.length === 1 ? "rule applies" : "rules apply"}`;
    const end = rows.length ? +rows[rows.length - 1].t : +d + H, span = Math.max(H, end - +d);
    line.innerHTML = `<div class="dc-p" style="left:4%;--c:#9FB4D6"><i></i><b>Detected</b></div>` +
      rows.map((x, i) => `<div class="dc-p" style="left:${(4 + ((+x.t - +d) / span) * 88).toFixed(1)}%;--c:${x.r.c};top:${i % 2 ? 54 : 30}px"><i></i><b>${x.r.id === "Your contracts" ? "Contract" : x.r.id.split(" ")[0]} ${x.t.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</b></div>`).join("");
    const act = out.querySelector(".dc-act")!;
    rows.forEach((x, i) => {
      const el = document.createElement("div"); el.className = "dc-row";
      const chip = i === 0 ? '<span class="chip co">Most urgent</span>' : i === 1 ? '<span class="chip nx">Next</span>' : `<span class="chip st">${x.r.then}</span>`;
      el.innerHTML = `<div><b>${x.r.name}</b><small>${x.r.id === "Your contracts" ? h + " hours from detection" : x.r.place}</small></div><span>${x.r.what}</span><span class="t">${fmt(x.t)}</span>${chip}`;
      act.before(el);
    });
  };
  [det, cls, hrs].forEach((i) => i.addEventListener("input", run));
  app.addEventListener("change", run);
  if (go) { go.setAttribute("role", "button"); go.tabIndex = 0; go.style.cursor = "pointer"; go.addEventListener("click", () => { run(); out.scrollIntoView({ behavior: "smooth", block: "nearest" }); }); }
  run();

  const [email, cal, how] = $$(".dc-act span", out);
  const list = () => rows.map((x) => `${x.r.name}: ${x.t.toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short" })} (${x.r.what})`).join("\n");
  const btn = (el: HTMLElement | undefined, fn: () => void) => { if (!el) return; el.setAttribute("role", "button"); el.tabIndex = 0; el.style.cursor = "pointer"; el.addEventListener("click", fn); };
  btn(email, () => (location.href = `mailto:?subject=${encodeURIComponent("Incident deadlines")}&body=${encodeURIComponent(list() + `\n\nTimes in ${tz}. Guidance only, not legal advice. Worked out at relyxus.com/deadline-calculator`)}`));
  btn(cal, () => {
    const z = (x: Date) => x.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const ev = rows.map((x, i) => `BEGIN:VEVENT\r\nUID:${+x.t}-${i}@relyxus.com\r\nDTSTAMP:${z(new Date())}\r\nDTSTART:${z(new Date(+x.t - 30 * 60e3))}\r\nDTEND:${z(x.t)}\r\nSUMMARY:Deadline: ${x.r.name}\r\nDESCRIPTION:${x.r.what}. Guidance only, not legal advice.\r\nEND:VEVENT`).join("\r\n");
    const blob = new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Relyxus//Deadline calculator//EN\r\n${ev}\r\nEND:VCALENDAR\r\n`], { type: "text/calendar" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "incident-deadlines.ics"; a.click(); URL.revokeObjectURL(a.href);
  });
  btn(how, () => (location.href = "/reporting"));
}

// Trust Center: follow your data, controls, hosting and document requests.
const DATA: Record<string, [string, string, string, string]> = {
  "Incident timeline": ["Database, your region", "Your responders", "Your setting, with legal hold", "Only a session you approve"],
  "Staff contacts": ["Database, your region", "Your admins and the paging system", "Until a person is removed, through SCIM or by hand", "Only a session you approve"],
  "Logs and metrics": ["In your own tools", "Responders on the incident, through your connectors", "As your own tools keep them", "Only a session you approve"],
  "Evidence": ["Your evidence store, locked", "Responders and the auditors you name", "Seven years, locked so nobody can change it", "Only a session you approve"],
  "Card numbers": ["Redacted before any AI sees the text", "Nobody, the AI sees a placeholder", "Never kept in prompts or answers", "Never"],
};
const CONTROLS: Record<string, [string, string][]> = {
  "Access": [["Single sign on", "SAML or OIDC through your own identity provider"], ["Passkeys", "Phishing resistant sign in to NIST AAL2, with no SMS codes"], ["Fresh sign in", "Required again for risky actions, within five minutes"], ["Leavers", "Removed everywhere at once through SCIM from Entra ID or Okta"]],
  "Encryption": [["In transit", "TLS 1.2 or 1.3 only, with HSTS for two years"], ["At rest", "One customer managed key encrypts the database, secrets, evidence, backups and logs"], ["Your own key", "Bring your own key. Revoke it and every copy becomes unreadable"], ["In the browser", "A strict content security policy, no framing, and tokens never held in the browser"]],
  "Network": [["Private nodes", "The cluster nodes and the database are not reachable from the internet"], ["One way in", "A single load balancer, with optional address ranges and a web firewall"], ["Default deny", "Inside the cluster, only Relyxus's own services can talk to each other"], ["Machine API", "Monitoring webhooks reach only the machine API, nothing else"]],
  "Supply chain": [["Locked dependencies", "Updated weekly, and every test must pass before they ship"], ["Scanned images", "Blocked on any critical vulnerability that has a fix"], ["Signed releases", "Every image carries a software bill of materials and build provenance, and is signed"], ["Secrets scanning", "Every change is checked for secrets, and deploy credentials are never stored"]],
  "Isolation": [["Your own install", "Relyxus runs in your cloud account, apart from every other customer"], ["Workspaces apart", "Row level security, forced in the database, keeps each workspace separate"], ["Least privilege", "Roles per workspace and time boxed grants"], ["Hardened containers", "Non root, read only, with every capability dropped"]],
};
function tabs(group: HTMLElement, onPick: (label: string) => void) {
  const items = $$("span", group);
  items.forEach((s) => {
    s.setAttribute("role", "tab"); s.tabIndex = 0; s.style.cursor = "pointer";
    const pick = () => { items.forEach((x) => { x.classList.toggle("on", x === s); x.setAttribute("aria-selected", String(x === s)); }); onPick(s.childNodes[0]?.textContent?.trim() || ""); };
    s.addEventListener("click", pick);
    s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
  });
  group.setAttribute("role", "tablist");
}
function trust() {
  const pick = document.querySelector<HTMLElement>(".tc-pick"), det = document.querySelector<HTMLElement>(".tc-det");
  if (pick && det) tabs(pick, (k) => {
    const v = DATA[k]; if (!v) return;
    det.querySelector("h3")!.textContent = k;
    $$(".tc-dr b", det).forEach((b, i) => (b.textContent = v[i]));
  });
  const ct = document.querySelector<HTMLElement>(".tc-ct"), grid = ct?.parentElement?.querySelector<HTMLElement>(".g2");
  if (ct && grid) tabs(ct, (k) => {
    const v = CONTROLS[k]; if (!v) return;
    $$(".cd", grid).forEach((c, i) => { c.querySelector("h3")!.textContent = v[i][0]; c.querySelector("p")!.textContent = v[i][1]; });
  });
  const tg = document.querySelector<HTMLElement>(".tc-tg");
  if (tg) {
    const zero = tg.parentElement!.querySelector<HTMLElement>(".tc-zero")!, lead = tg.parentElement!.querySelector<HTMLElement>(".lead")!;
    tabs(tg, (k) => {
      const hosted = /Apporine/.test(k);
      zero.textContent = hosted ? "1" : "0";
      lead.textContent = hosted ? "sub processor. Amazon Web Services runs the infrastructure, in the region you choose." : "sub processors. Relyxus runs in your cloud, so nobody else is involved.";
    });
  }
  const docs = $$(".tc-dc"), rq = document.querySelector<HTMLElement>(".tc-rq");
  if (docs.length && rq) {
    const count = rq.querySelector("span")!, go = rq.querySelector<HTMLAnchorElement>("a, .b1")!;
    const sync = () => {
      const sel = docs.filter((d) => d.classList.contains("sel")).map((d) => d.querySelector("b")?.textContent?.trim());
      count.textContent = `${sel.length} ${sel.length === 1 ? "document" : "documents"} selected`;
      const href = `mailto:support@relyxus.com?subject=${encodeURIComponent("Trust Center documents request")}&body=${encodeURIComponent("Please send these documents:\n" + sel.map((x) => "- " + x).join("\n") + "\n\nName:\nCompany:\n")}`;
      // the button opens the Talk to the team form with the chosen documents, so the request is emailed
      // and saved as a lead; the mailto stays as the link's no script fallback
      go.dataset.leadForm = "Trust Center documents request";
      go.dataset.leadNotes = sel.length ? "Please send these documents: " + sel.join(", ") : "Please send the Trust Center documents";
      if (go instanceof HTMLAnchorElement) go.href = href;
    };
    docs.forEach((d) => {
      const tag = d.querySelector<HTMLElement>(".tc-dm span");
      if (tag && /notify/i.test(tag.textContent || "")) return;
      d.style.cursor = "pointer"; d.setAttribute("role", "checkbox"); d.tabIndex = 0;
      const flip = () => { d.classList.toggle("sel"); d.setAttribute("aria-checked", String(d.classList.contains("sel"))); if (tag) tag.textContent = d.classList.contains("sel") ? "Selected" : "Select"; sync(); };
      d.addEventListener("click", flip);
      d.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } });
    });
    sync();
  }
}

function smallBits() {
  // Product: the timeline step under the pointer is the one lit.
  const steps = $$(".pt-st");
  steps.forEach((s) => s.addEventListener("pointerenter", () => steps.forEach((x) => x.classList.toggle("on", x === s))));
  // Payments: feature flag switches flip.
  $$(".pf-sw").forEach((s) => { s.setAttribute("role", "switch"); s.tabIndex = 0; s.style.cursor = "pointer"; s.setAttribute("aria-checked", String(s.classList.contains("on")));
    const flip = () => { s.classList.toggle("on"); s.setAttribute("aria-checked", String(s.classList.contains("on"))); };
    s.addEventListener("click", flip); s.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } }); });
}
