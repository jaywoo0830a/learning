import { pair, plot, trace, label, dot, guide, contrast } from '../_calculus-panel.js';
import { edge, plane, patch } from '../_foundations.js';

function columns() {
  const grid = () => plane([0, 3], [0, 3]);
  return pair(
    grid().title('Input square').add(
      ...patch([[0,0],[1,0],[1,1],[0,1]]), label(0.55, 0.48, '1'), label(1.8, 1.26, '(1, 1)'),
    ),
    grid().title('The columns are the new edges').add(
      ...patch([[0,0],[2,1],[3,3],[1,2]]), dot(2,1), dot(1,2),
      label(0.63, 2.35, '(1, 2)'), label(2.42, 0.75, '(2, 1)'), label(1.5, 1.5, 'Area 3'),
    ),
  );
}

function shadow() {
  return pair(
    plane([0, 5], [0, 5]).title('A perpendicular residual').add(
      trace(x => x/2, [0, 5]), edge([0, 0], [3, 4]),
      edge([4, 2], [3, 4], contrast), dot(4,2), dot(3,4),
      edge([3.7,1.85], [3.55,2.15]), edge([3.55,2.15], [3.85,2.3]),
      label(2.72, 4.53, 'v = (3, 4)'), label(4.23, 1.45, '(4, 2)'), label(4.61, 3.44, 'Residual', contrast),
    ),
    plot([0, 4], [0, 25], { xTick: 1, yTick: 5 })
      .title('Which multiple of u is closest?').xlabel('Coefficient c').ylabel('Squared distance')
      .add(guide([2, 0],[2, 5]), trace(c => 5*(c - 2)**2 + 5, [0, 4]), dot(2, 5), label(2, 10.3, 'Minimum 5')),
  );
}
export const figures = { '12a2-columns': columns, '12a2-shadow': shadow };
