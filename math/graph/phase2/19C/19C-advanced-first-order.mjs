import { circle, point } from '@jaywoo0830a/logos';
import { pair, plot, trace, compare, dot, guide, label, ink, contrast } from '../_calculus-panel.js';

function ratio() {
  const domain = [0.25, 3];
  const logs = domain.map(Math.log);
  return pair(
    plot([0, 3], [-1, 10], { xTick: 0.5, yTick: 2 })
      .title('Different starting rays').xlabel('Distance x').ylabel('Height y')
      .add(
        trace(x => x*(2 + Math.log(x)), domain), compare(x => x*(1 + Math.log(x)), domain),
        dot(1, 2), dot(1, 1, contrast), label(1.3, 5.33, 'Starts at (1, 2)'), label(2.28, 2.34, 'Starts at (1, 1)', contrast),
      ),
    plot(logs, [-0.5, 3.2], { xTick: 0.5, yTick: 1 })
      .title('Parallel lines after rescaling').xlabel('Log distance ln x').ylabel('Ray slope y/x')
      .add(
        trace(s => 2 + s, logs), compare(s => 1 + s, logs),
        dot(0, 2), dot(0, 1, contrast), label(-0.74, 2.12, 'Intercept 2'), label(0.68, 0.77, 'Intercept 1', contrast),
      ),
  );
}

function reciprocal() {
  const time = [0, 3];
  const z = t => (1 + Math.exp(-2*t))/2;
  return pair(
    plot(time, [0, 2], { xTick: 0.5, yTick: 0.5 })
      .title('Crowding limits growth').xlabel('Time t').ylabel('Population y')
      .add(
        guide([0, 2], [3, 2]), trace(t => 1/z(t), time), dot(0, 1),
        label(0.5, 2.16, 'Ceiling 2'), label(1.66, 1.36, 'y = 1/z'),
      ),
    plot(time, [0, 1], { xTick: 0.5, yTick: 0.25 })
      .title('A linear law for the reciprocal').xlabel('Time t').ylabel('Reciprocal z')
      .add(guide([0, 0.5], [3, 0.5]), trace(z, time), dot(0, 1), label(1.6, 0.69, 'z = 1/y'), label(2.3, 0.38, 'Limit 1/2')),
  );
}

function geometry() {
  const extent = [-6, 6];
  const rays = [Math.PI/9, Math.atan2(4, 3), 2*Math.PI/3, 5*Math.PI/6];
  const plane = plot(extent, extent, { xTick: 2, yTick: 2 }).equal();
  return pair(
    plane.title('Radial paths cross circles at 90°').xlabel('x').ylabel('y')
      .add(
        ...[2, 3.5, 5].map(r => circle.center(point(0, 0)).radius(r).color(ink).stroke(2)),
        ...rays.map(a => guide([-6*Math.cos(a), -6*Math.sin(a)], [6*Math.cos(a), 6*Math.sin(a)])),
        compare(x => 4 - 0.75*(x - 3), [1.4, 4.6]), dot(3, 4, contrast),
        label(4.7, 5.55, '(3, 4)', contrast),
      ),
    plot([-4, 4], [-2, 4], { xTick: 1, yTick: 1 })
      .title('One envelope touches every line').xlabel('x').ylabel('y')
      .add(
        ...[-1.5, -1, -0.5, 0.5, 1, 1.5].map(c =>
          compare(x => c*x - c*c, [Math.max(-4, 2*c - 1.45), Math.min(4, 2*c + 1.45)])),
        trace(x => x*x/4, [-4, 4]), dot(2, 1), label(1.55, 2.4, 'y = x²/4'),
      ),
  );
}

export const figures = { '19c-ratio': ratio, '19c-reciprocal': reciprocal, '19c-geometry': geometry };
