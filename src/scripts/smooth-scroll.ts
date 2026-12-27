// Slow, gliding scroll for mouse wheels and trackpads across the site.
// Touch devices keep their own native scrolling, and anyone who asks for less motion gets none.
// Decorative animations pause while the page moves (see motion.ts), so the glide gets every frame.
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function smoothScroll() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const lenis = new Lenis({
    duration: 1.25,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
    anchors: true,
    autoRaf: true,
    // Panels that scroll on their own (mobile menu, assistant chat) keep native scrolling.
    prevent: (node: HTMLElement) => !!node.closest(".sheet, .va-log, .va-lead, [data-lenis-prevent]"),
  });
  (window as unknown as { __lenis: Lenis }).__lenis = lenis;
}
