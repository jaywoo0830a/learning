import { pair, guide, label, dot, contrast, ink } from '../_calculus-panel.js';
import { patch, plane, path } from '../_foundations.js';

const turn = ([x,y]) => [-y,x];
const shift = ([x,y]) => [x+3,y];

function marker(first, second, title) {
  const start = [[0,0],[2,0],[2,1]];
  const mid = start.map(first);
  const end = mid.map(second);
  return plane([-2,6],[-1,6]).title(title).add(
    ...patch(start), ...patch(end,contrast), guide(start[2],mid[2]), guide(mid[2],end[2]),
    dot(...mid[2],ink), dot(...end[2],contrast), label(0.85,1.82,'Start'),
    label(end[2][0]+(end[2][0]<0 ? -0.35 : 0.9),end[2][1]+0.42,'('+end[2].join(', ')+')',contrast),
  );
}

function ellipse(map, title) {
  const circle = t => [Math.cos(t), Math.sin(t)];
  const domain = [0,2*Math.PI];
  return plane([-3,3],[-3,3]).title(title).add(
    path(circle,domain,contrast).dash([5,4]), path(t => map(...circle(t)),domain),
    dot(...map(1,0)), dot(...map(0,1)));
}

export const figures = {
  '12c1-order': () => pair(marker(turn,shift,'Turn, then shift'),marker(shift,turn,'Shift, then turn')),
  '12c1-ellipse': () => pair(ellipse((x,y) => [2*x+y,x+2*y],'A stretches along the diagonals'),
    ellipse((x,y) => [-y,3*x],'B stretches, then turns')),
};
