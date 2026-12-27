// SVG paths for the case study recovery charts: service health drops at the
// fault, then climbs back at the recovery time. Before is drawn dashed.

export function recovery(minutes: number, span: number, w: number, h: number, pad = { l: 44, r: 12, t: 14, b: 26 }) {
  const x = (m: number) => pad.l + 8 + (m / span) * (w - pad.l - pad.r - 8);
  const top = pad.t, low = h - pad.b;
  const back = x(minutes), k = back - x(0);
  return {
    d: `M${pad.l} ${top} L${x(0) - 2} ${top} L${x(0) + 2} ${low} C${x(0) + k * 0.4} ${low},${x(0) + k * 0.62} ${top},${back} ${top} L${w - pad.r} ${top}`,
    backX: back, top, low, x,
  };
}
