import { circle, point } from '@jaywoo0830a/logos';
import { pair, plot, trace, dot, guide, label, ink, contrast } from '../_calculus-panel.js';
import { plane, edge } from '../_foundations.js';

function readings() {
  const x = Math.sqrt(3)/2;
  const times = [1/6, 5/6];
  return pair(
    plane([-1.35, 1.35], [-1.2, 1.2], 1)
      .title('One height, two directions').xlabel('Horizontal position').ylabel('Height')
      .add(
        circle.center(point(0, 0)).radius(1).color(ink).stroke(2.4),
        guide([-1.2, 0.5], [1.2, 0.5]),
        ...[-x, x].flatMap(a => [edge([0, 0], [a, 0.5], contrast), dot(a, 0.5, contrast)]),
        label(-1.03, 0.83, '150°', contrast), label(1, 0.83, '30°', contrast),
      ),
    plot([0, 2], [-1, 1], { xTick: 0.5, yTick: 0.5 })
      .title('The same reading in one turn').xlabel('Angle / π').ylabel('Sine')
      .add(
        trace(t => Math.sin(Math.PI*t), [0, 2]), guide([0, 0.5], [2, 0.5]),
        ...times.map(t => dot(t, 0.5, contrast)), label(1.54, 0.66, 'Height 1/2', contrast),
      ),
  );
}

function branches() {
  const pieces = [[0, 0.42], [0.58, 1.42], [1.58, 2]];
  const axes = title => plot([0, 2], [-4.2, 4.2], { xTick: 0.5, yTick: 2 })
    .title(title).xlabel('Angle / π')
    .add(...[0.5, 1.5].map(x => guide([x, -4.2], [x, 4.2])));
  return pair(
    axes('Slope of a ray').ylabel('Tangent')
      .add(...pieces.map(d => trace(x => Math.tan(Math.PI*x), d))),
    axes('Reciprocal horizontal coordinate').ylabel('Secant')
      .add(...pieces.map(d => trace(x => 1/Math.cos(Math.PI*x), d)),
        guide([0, 1], [2, 1]), guide([0, -1], [2, -1]), dot(1, -1)),
  );
}
export const figures = { '11a-two-angles': readings, '11a-branches': branches };
