// Shared rules for decorative animation, so it never competes with scrolling.
// While the page is being scrolled, canvas animations skip their frames and give the
// scroll the whole processor; they also run at a capped frame rate the rest of the time.
let until = 0;
addEventListener("scroll", () => { until = performance.now() + 160; }, { passive: true });
export const isScrolling = () => performance.now() < until;

/** True when enough time has passed since the last drawn frame for the given rate. */
export function pacer(fps: number) {
  const gap = 1000 / fps - 2; let last = -1e9;
  return (now: number) => { if (now - last < gap) return false; last = now; return true; };
}
