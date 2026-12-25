import { pair, guide, label, dot, contrast } from '../_calculus-panel.js';
import { plane, path, edge } from '../_foundations.js';

const pi = Math.PI;
function winding(radius, height, span, tick, title) {
  const project = t => {
    const x = radius(t)*Math.cos(t);
    const y = radius(t)*Math.sin(t);
    return [x-0.42*y,height(t)-0.3*y];
  };
  return plane([-span,span],[-tick, height(4*pi)+tick],tick).title(title)
    .xlabel('Projected horizontal').ylabel('Projected vertical')
    .add(path(project,[0,4*pi]), ...[0,2*pi,4*pi].map(t => dot(...project(t),contrast)));
}

function paths() {
  return pair(
    plane([0,4],[0,4]).title('Bézier construction at t = 1/2').add(
      guide([0,0],[2,4]),guide([2,4],[4,0]),edge([1,2],[3,2],contrast),
      path(t => [4*t,8*t*(1-t)],[0,1]),dot(2,4),dot(1,2,contrast),dot(3,2,contrast),dot(2,2),
      label(2.35,4,'B'),label(0.7,2.2,'L',contrast),label(3.3,2.2,'R',contrast),label(2,2.4,'P')),
    plane([0,2*pi],[-1,3]).title('One turn of a rolling wheel').add(
      path(t => [pi+Math.cos(t),1+Math.sin(t)],[0,2*pi],contrast).dash([4,5]),
      edge([pi,1],[pi,2],contrast),dot(pi,1,contrast),
      path(t => [t-Math.sin(t),1-Math.cos(t)],[0,2*pi]),dot(pi,2),dot(0,0),dot(2*pi,0),
      label(pi,2.48,'Top at half a turn')),
  );
}
export const figures = {
  '12c2-spirals': () => pair(winding(() => 2,t => t/pi,2.5,1,'Fixed radius'),
    winding(t => t,t => t,14,5,'Radius grows with height')),
  '12c2-paths': paths,
};
