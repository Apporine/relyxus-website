// Case studies: card overlays, featured slider, contents menu and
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
    // The result counts up from zero each time the summary panel opens.
    const num = card.querySelector<HTMLElement>("[data-count]");
    let raf = 0;
    const count = () => {
      if (!num) return;
      const end = parseFloat(num.dataset.count || "0"), unit = num.dataset.unit || "", dec = String(end).includes(".") ? 1 : 0;
      cancelAnimationFrame(raf);
      if (still()) { num.textContent = `${end.toFixed(dec)} ${unit}`.trim(); return; }
      const t0 = performance.now(), dur = 950;
      const tick = (t: number) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        num.textContent = `${(end * e).toFixed(dec)} ${unit}`.trim(); if (k < 1) raf = requestAnimationFrame(tick); };
      num.textContent = `0 ${unit}`.trim(); raf = requestAnimationFrame(tick);
    };
    card.addEventListener("pointerenter", (e) => { if ((e as PointerEvent).pointerType === "mouse") count(); });
    card.addEventListener("click", (e) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-close]")) { set(false); return; }
      if (t.closest("a")) return;
      // With a mouse the summary is already showing on hover, so a click opens the full story.
      if (matchMedia("(hover: hover) and (pointer: fine)").matches) { const a = card.querySelector<HTMLAnchorElement>(".qo a"); if (a) { location.href = a.href; return; } }
      const open = !card.classList.contains("open"); set(open); if (open) count();
    });
    card.addEventListener("keydown", (e) => {
      if (e.target !== card) return;
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); const open = !card.classList.contains("open"); set(open); if (open) count(); }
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

function reveals() {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target as HTMLElement;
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
}

export function wireCases() {
  mountAllFlows();
  cards();
  slider();
  reveals();
  contents();
}
