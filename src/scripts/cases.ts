// Case studies: card overlays, featured slider, counters, contents menu and
// the reveal moments on story pages.
import { mountAllFlows } from "./case-flow";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function cards() {
  document.querySelectorAll<HTMLElement>("[data-card]").forEach((card) => {
    const qo = card.querySelector<HTMLElement>(".qo");
    if (!qo) return;
    const inner = qo.querySelectorAll<HTMLElement>("a,button");
    const set = (open: boolean) => {
      card.classList.toggle("open", open);
      qo.setAttribute("aria-hidden", String(!open));
      inner.forEach((el) => (el.tabIndex = open ? 0 : -1));
    };
    card.addEventListener("click", (e) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-close]")) { set(false); return; }
      if (t.closest("a")) return;
      set(!card.classList.contains("open"));
    });
    card.addEventListener("keydown", (e) => {
      if (e.target !== card) return;
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); set(!card.classList.contains("open")); }
      if (e.key === "Escape") set(false);
    });
  });
}

function slider() {
  const root = document.querySelector<HTMLElement>("[data-slider]");
  if (!root) return;
  const slides = [...root.querySelectorAll<HTMLElement>("[data-slide]")];
  const dots = [...root.querySelectorAll<HTMLButtonElement>("[data-dot]")];
  const live = root.querySelector<HTMLElement>("[data-live]");
  let i = 0;
  const go = (n: number) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, j) => {
      s.hidden = j !== i;
      if (j === i) s.querySelectorAll<SVGPathElement>(".draw").forEach((p) => { p.classList.remove("go"); void p.getBoundingClientRect(); p.classList.add("go"); });
    });
    dots.forEach((d, j) => d.setAttribute("aria-current", String(j === i)));
    if (live) live.textContent = `Story ${i + 1} of ${slides.length}: ${slides[i].dataset.name}`;
  };
  root.querySelector("[data-prev]")?.addEventListener("click", () => go(i - 1));
  root.querySelector("[data-next]")?.addEventListener("click", () => go(i + 1));
  dots.forEach((d, j) => d.addEventListener("click", () => go(j)));
  go(0);
}

function counters(el: Element) {
  el.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
    const raw = n.dataset.count || "";
    const m = raw.match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!m || still()) { n.textContent = raw; return; }
    const to = parseInt(m[2].replace(/,/g, ""), 10), start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1300), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
      n.textContent = m[1] + v.toLocaleString("en-GB") + m[3];
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function reveals() {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target as HTMLElement;
    if (el.hasAttribute("data-counters")) counters(el);
    el.classList.add("in");
    el.querySelectorAll<SVGPathElement>(".draw").forEach((p) => p.classList.add("go"));
    el.querySelectorAll<HTMLElement>("[data-line]").forEach((l, k) => setTimeout(() => l.classList.add("in"), still() ? 0 : k * 280));
  }), { threshold: 0.3 });
  document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
}

function contents() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-toc] a")];
  if (!links.length) return;
  const set = (id: string) => links.forEach((a) => a.classList.toggle("on", a.hash === `#${id}`));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) set(e.target.id); }), { rootMargin: "-20% 0px -70% 0px" });
  links.forEach((a) => { const s = document.getElementById(a.hash.slice(1)); if (s) io.observe(s); });
  const side = document.querySelector<HTMLElement>("[data-side]"), nums = document.querySelector<HTMLElement>("[data-hero-nums]");
  if (side && nums) new IntersectionObserver(([e]) => side.classList.toggle("show", !e.isIntersecting && e.boundingClientRect.top < 0)).observe(nums);
  document.querySelector("[data-print]")?.addEventListener("click", () => window.print());
}

export function wireCases() {
  mountAllFlows();
  cards();
  slider();
  reveals();
  contents();
}
