import { circle, point } from '@jaywoo0830a/logos';
import { pair, dot, guide, label, ink, contrast } from '../_calculus-panel.js';
import { plane, edge, patch } from '../_foundations.js';

const complexPlane = (radius, tick = 1) => plane([-radius, radius], [-radius, radius], tick)
  .xlabel('Real part').ylabel('Imaginary part');

function turn() {
  const orbit = [[2,1], [-1,2], [-2,-1], [1,-2]];
  return pair(
    complexPlane(3).title('Multiply by i at each step').add(
      circle.center(point(0, 0)).radius(Math.sqrt(5)).color(ink).dash([4, 4]),
      ...orbit.flatMap(p => [edge([0,0], p), dot(...p)]),
      label(2.34, 1.64, 'z'), label(-1.54, 2.44, 'iz'), label(-2.48, -1.55, '−z'), label(1.6, -2.41, '−iz'),
    ),
    complexPlane(3).title('Conjugation reflects across the real axis').add(
      guide([2, -1], [2, 1]), edge([0, 0], [2, 1]), edge([0, 0], [2, -1], contrast),
      dot(2, 1), dot(2, -1, contrast), label(2, 1.56, '2 + i'), label(2, -1.69, '2 − i', contrast),
    ),
  );
}

function roots() {
  const vertices = [[Math.sqrt(3),1], [-Math.sqrt(3),1], [0,-2]];
  return pair(
    complexPlane(2.8).title('Three cube roots spaced by 120°').add(
      circle.center(point(0,0)).radius(2).color(ink).stroke(1.4),
      ...patch(vertices), ...vertices.map(p => dot(...p)),
      label(2.1, 1.73, '30°'), label(-2.15, 1.73, '150°'), label(0.88, -2.42, '270°'),
    ),
    complexPlane(9, 4).title('Each root cubes to the same point').add(
      edge([0,0], [0,8], contrast), dot(0, 8, contrast), label(2.3, 8, '8i', contrast),
      label(4.8, 4, 'Radius 8'), label(4.8, 2.2, 'Angle 90°'),
    ),
  );
}
export const figures = { '12a1-turn': turn, '12a1-roots': roots };
