import { segment } from '@jaywoo0830a/logos';
import { pair, plot, trace, compare, dot, guide, label, ink, contrast } from '../_calculus-panel.js';

function damping() {
  const time = [0, 6];
  const w = Math.sqrt(3);
  const light = t => Math.exp(-t)*(Math.cos(w*t) + Math.sin(w*t)/w);
  const critical = t => (1 + 2*t)*Math.exp(-2*t);
  const heavy = t => (4*Math.exp(-t) - Math.exp(-4*t))/3;
  return pair(
    plot(time, [-0.25, 1], { xTick: 1, yTick: 0.25 })
      .title('Light damping allows overshoot').xlabel('Time (s)').ylabel('Displacement (m)')
      .add(trace(light, time), dot(Math.PI/w, light(Math.PI/w)), label(3.2, 0.4, 'Damping b = 2')),
    plot(time, [0, 1], { xTick: 1, yTick: 0.25 })
      .title('More damping can slow the return').xlabel('Time (s)').ylabel('Displacement (m)')
      .add(
        trace(critical, time), compare(heavy, time),
        guide([2, 0], [2, heavy(2)]), dot(2, critical(2)), dot(2, heavy(2), contrast),
        label(3.78, 0.5, 'Heavy   b = 5', contrast), label(3.78, 0.29, 'Critical   b = 4'),
      ),
  );
}

function resonance() {
  const time = [0, 12];
  const axes = () => plot(time, [-3, 3], { xTick: 2, yTick: 1 })
    .xlabel('Time (s)').ylabel('Displacement (m)');
  return pair(
    axes().title('Drive at 1 rad/s').add(
      guide([0, 2/3], [12, 2/3]), guide([0, -2/3], [12, -2/3]),
      trace(t => (Math.cos(t) - Math.cos(2*t))/3, time), label(6, 1.63, 'Fixed bounds ±2/3 m'),
    ),
    axes().title('Drive at the natural 2 rad/s').add(
      compare(t => t/4, time), compare(t => -t/4, time),
      trace(t => t*Math.sin(2*t)/4, time).n(601), label(3.5, 2.38, 'Bounds ±t/4', contrast),
    ),
  );
}

// Compute each state from the previous one. Only the display joins samples by lines.
function energyTrace(advance, color) {
  const h = 0.1;
  let x = 1, v = 0;
  const samples = [[0, 2]];
  for (let i = 1; i <= 50; i++) {
    [x, v] = advance(x, v, h);
    samples.push([i*h, v*v/2 + 2*x*x]);
  }
  return samples.slice(1).map((p, i) => segment(samples[i], p).color(color).stroke(2.5));
}

function steps() {
  const euler = (x, v, h) => [x + h*v, v - 4*h*x];
  const heun = (x, v, h) => [x + h*v - 2*h*h*x, v - 4*h*x - 2*h*h*v];
  const symplectic = (x, v, h) => [x + h*(v - 4*h*x), v - 4*h*x];
  const time = [0, 5];
  return pair(
    plot(time, [0, 15], { xTick: 1, yTick: 3 })
      .title('Forward Euler creates energy').xlabel('Time (s)').ylabel('Energy (J)')
      .add(
        ...energyTrace(euler, contrast), trace(() => 2, time),
        label(3, 11, 'Forward Euler', contrast), label(4.04, 3.18, 'Exact 2 J'),
      ),
    plot(time, [1.7, 2.3], { xTick: 1, yTick: 0.1 })
      .title('Closer view around 2 J').xlabel('Time (s)').ylabel('Energy (J)')
      .add(
        guide([0, 2], [5, 2]), ...energyTrace(symplectic, ink), ...energyTrace(heun, contrast),
        label(2.5, 2.3, 'Velocity first'), label(1.18, 2.088, 'Heun', contrast), guide([1.18, 2.063], [1.18, 2.01]),
      ),
  );
}

export const figures = { '19d-damping': damping, '19d-resonance': resonance, '19d-steps': steps };
