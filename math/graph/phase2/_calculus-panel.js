// Shared typography and drawing primitives. Keep the model and its annotations together in each figure.
import { annotate, curve, kit, point, segment } from '@jaywoo0830a/logos';

const { plot2d, subplots, palette } = kit;
export const ink = palette.tab.blue;
export const contrast = palette.tab.red;
export const warm = palette.tab.orange;

export const pair = (left, right) => subplots([left, right], { cols: 2, tight: true });

// Pad the view only. Curve domains and integration bounds stay in physical units.
const pad = ([lo, hi]) => [lo - (hi - lo) * 0.1, hi + (hi - lo) * 0.12];

// The automatic precision rounds quarter steps (0.25, 0.75) to tenths.
const axis = tick => ({ tick, decimals: (String(tick).split('.')[1] || '').length });

export const plot = (xs, ys, { xTick, yTick }) =>
  plot2d(pad(xs), pad(ys), {
    size: [530, 390],
    axes: { x: axis(xTick), y: axis(yTick) },
    grid: false,
  });

export const trace = (f, domain) => curve.fn(f).on(domain).n(241).color(ink).stroke(2.8);
export const compare = (f, domain) => curve.fn(f).on(domain).n(241).color(contrast).stroke(2.3).dash([7, 4]);
export const dot = (x, y, color = ink) => point(x, y).dot().color(color).size(4.8);
export const guide = (a, b) => segment(a, b).color(palette.gray).stroke(1.2).dash([4, 4]);
export const label = (x, y, text, color = ink) =>
  annotate.text(point(x, y)).label(text).anchor('middle').color(color).font(15).bold();

export const area = (f, a, b, color = ink) => annotate.integral(f).from(a).to(b).shade(color).opacity(0.21);
