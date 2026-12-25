// Additional primitives for equal-scale geometry and sampled sequences.
import { curve, point, polygon, segment } from '@jaywoo0830a/logos';
import { ink, dot, plot } from './_calculus-panel.js';

export const plane = (xs, ys, tick = 1) =>
  plot(xs, ys, { xTick: tick, yTick: tick }).equal().xlabel('x').ylabel('y');

export const path = (f, range, color = ink) =>
  curve.parametric(f).on(range).n(481).color(color).stroke(2.5);

export const edge = (a, b, color = ink) => segment(a, b).color(color).stroke(2.4);

export const patch = (vertices, color = ink) => [
  polygon(...vertices.map(([x,y]) => point(x, y))).fill(color).opacity(0.14),
  ...vertices.map((p, i) => edge(p, vertices[(i + 1) % vertices.length], color)),
];

export const samples = (first, last, f, color = ink) =>
  Array.from({ length: last - first + 1 }, (_, i) => dot(first + i, f(first + i), color));

export const stems = (first, last, f, color = ink) =>
  Array.from({ length: last - first + 1 }, (_, i) => {
    const k = first + i;
    return edge([k, 0], [k, f(k)], color).stroke(1.6);
  });
