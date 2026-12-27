// Smooth, momentum style scrolling for mouse wheels and trackpads across the site.
// Touch devices keep their own native scrolling, and anyone who asks for less motion gets none.
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function smoothScroll() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    anchors: true,
    // Panels that scroll on their own (mobile menu, assistant chat) keep native scrolling.
    prevent: (node: HTMLElement) => !!node.closest(".sheet, .va-log, .va-lead, [data-lenis-prevent]"),
  });
  const raf = (t: number) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  (window as any).__lenis = lenis;
}
