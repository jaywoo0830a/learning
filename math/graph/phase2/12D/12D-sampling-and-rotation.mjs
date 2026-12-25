import { pair, plot, guide, label, dot, trace, contrast } from '../_calculus-panel.js';
import { plane, path, edge, samples, stems } from '../_foundations.js';

const theta = k => Math.PI*k/4;
const cosine = k => Math.cos(theta(k));
const sine = k => Math.sin(theta(k));
const frames = (ys, yTick) => plot([0,7],ys,{xTick:1,yTick}).xlabel('Time in frame intervals');

function alias() {
  const p = [cosine(0.5),sine(0.5)];
  const q = p.map(x => -x);
  return pair(
    frames([-1.4,1.4],0.5).title('Same eight frames, different motion').ylabel('Vertical position')
      .add(trace(k => sine(-7*k),[0,7]).n(801).color(contrast).stroke(1.8),
        trace(sine,[0,7]), ...samples(0,7,sine), label(1.8,1.24,'+1 turn/s'),label(5.6,1.24,'−7 turns/s',contrast)),
    plane([-1.35,1.35],[-1.35,1.35]).title('Extra frame at 1/16 second').add(
      path(t => [cosine(t),sine(t)],[0,8]).stroke(1.2),
      edge([0,0],p),edge([0,0],q,contrast),dot(...p),dot(...q,contrast),
      label(1.02,0.68,'+1'),label(-1.04,-0.7,'−7',contrast)),
  );
}

function recover() {
  const signal = k => 2+3*cosine(k)+4*sine(k);
  const peak = 4*Math.atan2(4,3)/Math.PI;
  const weighted = k => signal(k)*cosine(k);
  return pair(
    frames([-3,8],2).title('The largest sample misses the peak').ylabel('Reading')
      .add(trace(signal,[0,7]), ...samples(0,7,signal), dot(peak,7,contrast),
        guide([peak,7],[2.3,7.6]),label(3.3,7.6,'Peak 7',contrast)),
    frames([-2,6],1).title('Project onto the cosine samples').ylabel('Weighted reading')
      .add(...stems(0,7,weighted), ...samples(0,7,weighted), label(4.55,4.4,'Sum 12'),label(4.55,3.55,'Coefficient 12 / 4 = 3')),
  );
}
export const figures = { '12d-alias': alias, '12d-recover': recover };
