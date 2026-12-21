import { kit, curve, point, region, segment } from '@jaywoo0830a/logos';

const main = '#106878', accent = '#c04c21';

// Reserve space for tick labels without extending the physical model.
function pad([lo, hi]) {
  const margin = (hi - lo) * 0.09;
  return [lo - margin, hi + margin];
}

export function panel(title, x, y, span, limits, f, marks, comparison, bands, path) {
  let g = kit.plot2d(pad(span), pad(limits), {
    size: [510, 370], axes: { x: { label: x }, y: { label: y } }, grid: false,
  }).title(title + "  ·  " + y + " vs " + x);
  if (path) {
    for (let i = 1; i < path.length; i++)
      g = g.add(segment(path[i-1], path[i]).color(main).stroke(3));
    for (const xy of path) g = g.add(point(...xy).dot().color(main).size(4));
    return g;
  }
  for (const [a,b,alternate] of bands)
    g = g.add(region.between(0, f).on([a,b]).fill(alternate ? accent : main).opacity(0.2));
  g = g.add(curve.fn(f).on(span).color(main).stroke(2.7).n(241));
  if (comparison)
    g = g.add(curve.fn(comparison).on(span).color(accent).stroke(2.2).dash([6,4]).n(241));
  for (const a of marks) g = g.add(point(a, f(a)).dot().color(main).size(4.5));
  return g;
}
