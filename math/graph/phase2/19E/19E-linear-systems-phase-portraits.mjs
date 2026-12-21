import { curve, point, triangle } from '@jaywoo0830a/logos';
import { pair, plot, trace, compare, dot, guide, label, ink, contrast } from '../_calculus-panel.js';

// All state-plane panels use equal scales. Place a triangle along the actual
// forward velocity to preserve its direction in both SVG and raster exports.
function direction([x, y], [vx, vy], size, color = ink) {
  const length = Math.hypot(vx, vy);
  const a = size*vx/length, b = size*vy/length;
  return triangle(
    point(x + a, y + b),
    point(x - a/2 - b/2, y - b/2 + a/2),
    point(x - a/2 + b/2, y - b/2 - a/2),
  ).color(color).fill(color);
}

function exchange() {
  const time = [0, 5];
  const d = t => 3*Math.exp(-t);
  const mark = Math.log(3);
  return pair(
    plot(time, [0, 10], { xTick: 1, yTick: 2 })
      .title('Two concentrations approach 5').xlabel('Time (min)').ylabel('Concentration (mg/m³)')
      .add(
        guide([mark, 0], [mark, 6]), trace(t => 5 + d(t), time), compare(t => 5 - d(t), time),
        dot(mark, 6), dot(mark, 4, contrast), label(2, 7.12, 'Room 1'), label(2, 2.9, 'Room 2', contrast),
      ),
    plot([0, 10], [0, 10], { xTick: 2, yTick: 2 }).equal()
      .title('One state moves towards the diagonal').xlabel('Room 1 (mg/m³)').ylabel('Room 2 (mg/m³)')
      .add(
        compare(x => x, [0, 10]), guide([0, 10], [10, 0]), trace(x => 10 - x, [5, 8]),
        dot(8, 2), dot(6, 4), dot(5, 5), direction([7, 3], [-1, 1], 0.38),
        label(8.8, 3.4, '(8, 2)'), guide([6, 4], [7.28, 4.65]), label(8.25, 4.92, '(6, 4)'), label(3, 4.95, '(5, 5)'),
        label(5.46, 9, 'x = y', contrast),
      ),
  );
}

function spring() {
  const plane = title => plot([-1.3, 1.3], [-2, 2], { xTick: 1.25, yTick: 1.5 })
    .equal().title(title).xlabel('Position (m)').ylabel('Velocity (m/s)');
  const orbit = r => t => [r*Math.cos(2*t), -2*r*Math.sin(2*t)];
  const w = Math.sqrt(3);
  const spiral = t => [
    Math.exp(-t)*(Math.cos(w*t) + Math.sin(w*t)/w),
    -4*Math.exp(-t)*Math.sin(w*t)/w,
  ];
  return pair(
    plane('No damping preserves each orbit').add(
      ...[0.5, 1].flatMap(r => [
        curve.parametric(orbit(r)).on([0, Math.PI]).n(321).color(ink).stroke(2.4),
        direction([r, 0], [0, -1], 0.15), direction([-r, 0], [0, 1], 0.15),
      ]),
    ),
    plane('Damping draws the path inward').add(
      curve.parametric(spiral).on([0, 6]).n(601).color(ink).stroke(2.6), dot(1, 0),
      ...[0.34, 1.16].map(t => {
        const [x, v] = spiral(t);
        return direction([x, v], [v, -4*x - 2*v], 0.14);
      }),
      label(0.7, 0.65, 'Start (1, 0)'),
    ),
  );
}

function portraits() {
  const plane = title => plot([-3, 3], [-3, 3], { xTick: 3, yTick: 3 })
    .equal().title(title).xlabel('State x').ylabel('State y');
  const signs = [-1, 1];
  const paths = (unstable, startX) => signs.flatMap(a => signs.flatMap(b => {
    // Follow each shared start forward until it approaches zero or leaves the window.
    const path = t => [a*startX*Math.exp(-t), b*Math.exp((unstable ? 2 : -2)*t)];
    const [x, y] = path(0.29);
    const color = unstable ? contrast : ink;
    return [
      curve.parametric(path).on([0, unstable ? Math.log(3)/2 : 5]).n(241).color(color).stroke(2.5),
      dot(a*startX, b, color), direction([x, y], [-x, (unstable ? 2 : -2)*y], 0.2, color),
    ];
  }));
  return pair(
    plane('Stable node').add(...paths(false, 3), ...paths(false, 1.2), dot(0, 0)),
    plane('Saddle').add(
      ...paths(true, 3), ...paths(true, 1.2), dot(0, 0),
      ...signs.flatMap(s => [direction([1.5*s, 0], [-s, 0], 0.2), direction([0, 1.5*s], [0, s], 0.2, contrast)]),
    ),
  );
}

export const figures = { '19e-exchange': exchange, '19e-spring': spring, '19e-portraits': portraits };
