import { annotate, point, segment, triangle } from '@jaywoo0830a/logos';
import { pair, plot, trace, compare, dot, guide, label, area, ink, warm, contrast } from '../_calculus-panel.js';

function pipe() {
  const flow = t => 3 - t;
  const concentration = t => 1 + t;
  const delivery = t => flow(t) * concentration(t);
  const time = [0, 2];
  return pair(
    plot(time, [0, 3], { xTick: 0.5, yTick: 1 })
      .title('A stronger solution flows more slowly').xlabel('Time (min)').ylabel('Concentration and flow')
      .add(
        trace(concentration, time), compare(flow, time), dot(1, 2),
        label(0.46, 0.83, 'Salt (g/L)'), label(1.58, 0.83, 'Flow (L/min)', contrast),
      ),
    plot(time, [0, 4], { xTick: 0.5, yTick: 1 })
      .title('Multiply the readings to get a rate').xlabel('Time (min)').ylabel('Salt delivery (g/min)')
      .add(
        area(delivery, 0, 2), trace(delivery, time), dot(1, delivery(1)),
        label(1, 4.34, 'Peak 4 g/min'), label(1, 1.9, '22/3 g delivered'),
      ),
  );
}

function layers() {
  const density = h => 4 - h;
  const perMetre = h => density(h) * (2*h + 1);
  const height = [0, 2];
  return pair(
    plot(height, [0, 4], { xTick: 0.5, yTick: 1 })
      .title('The lower water is denser').xlabel('Height (m)').ylabel('Salt density (kg/m³)')
      .add(
        guide([1, 0], [1, 3]), trace(density, height), dot(1, 3),
        label(0.5, 1.45, 'Lower metre'), label(1.5, 1.45, 'Upper metre'),
      ),
    plot(height, [0, 12], { xTick: 0.5, yTick: 3 })
      .title('The wider upper layer holds more salt').xlabel('Height (m)').ylabel('Mass per metre (kg/m)')
      .add(
        area(perMetre, 0, 1), area(perMetre, 1, 2, warm), trace(perMetre, height),
        label(0.5, 3.4, '41/6 kg'), label(1.5, 4.9, '59/6 kg', contrast),
      ),
  );
}

function work() {
  const force = x => 6 - x;
  const power = t => force(t*t) * 2*t;
  return pair(
    plot([0, 4], [0, 6], { xTick: 1, yTick: 2 })
      .title('Sum force over displacement').xlabel('Position (m)').ylabel('Force (N)')
      .add(
        area(force, 0, 4), trace(force, [0, 4]), dot(0, 6),
        label(0.58, 6.14, '6 N'), label(1.75, 2, '16 J'),
      ),
    plot([0, 2], [0, 12], { xTick: 0.5, yTick: 3 })
      .title('Sum power over time').xlabel('Time (s)').ylabel('Power (W)')
      .add(
        area(power, 0, 2), trace(power, [0, 2]), dot(0, 0),
        label(0.58, 1.12, '0 W at rest'), guide([0.32, 0.83], [0, 0]), label(1.21, 4.6, '16 J'),
      ),
  );
}

// The eastward force grows with y. The horizontal leg alone contributes work.
function paths() {
  const origin = point(0, 0);
  const end = point(2, 2);
  const map = title => plot([0, 2], [0, 2], { xTick: 1, yTick: 1 })
    .equal().title(title).xlabel('East (m)').ylabel('North (m)')
    .add(
      ...[0.55, 1, 1.45].map(y =>
        annotate.arrow(point(0.45, y), point(0.45 + 0.72*y, y)).color(contrast).stroke(1.8)),
      label(1.06, 1.2, 'Force', contrast),
    );
  // Explicit arrowheads keep northbound arrows upright in PNG readers
  // that ignore SVG marker orientation. Each leg is two metres long.
  const eastward = y => [
    segment(point(0, y), point(2, y)).color(ink).stroke(3),
    triangle(point(1.3, y), point(1.16, y - 0.07), point(1.16, y + 0.07)).fill(ink).color(ink),
  ];
  const northward = x => [
    segment(point(x, 0), point(x, 2)).color(ink).stroke(3),
    triangle(point(x, 1.3), point(x - 0.07, 1.16), point(x + 0.07, 1.16)).fill(ink).color(ink),
  ];
  return pair(
    map('East first gives 0 J').add(
      ...eastward(0), ...northward(2), origin.dot().color(ink), end.dot().color(ink),
      label(1, 0.18, '1   East at y = 0'), label(1.71, 0.75, '2   North'),
    ),
    map('North first gives 4 J').add(
      ...northward(0), ...eastward(2), origin.dot().color(ink), end.dot().color(ink),
      label(0.36, 0.77, '1   North'), label(1.11, 1.77, '2   East at y = 2'),
    ),
  );
}

function storage() {
  const power = () => 6;
  const retained = t => 6 * Math.exp(t - 3);
  const time = [0, 3];
  return pair(
    plot(time, [0, 6], { xTick: 1, yTick: 2 })
      .title('Energy supplied over three seconds').xlabel('Time (s)').ylabel('Input power (W)')
      .add(
        area(power, 0, 3), trace(power, time),
        label(1.5, 6.47, 'Constant 6 W'), label(1.5, 3, '18 J supplied'),
      ),
    plot(time, [0, 6], { xTick: 1, yTick: 2 })
      .title('Energy remaining at the deadline').xlabel('Deposit time (s)').ylabel('Retained energy per second (J/s)')
      .add(
        area(retained, 0, 2), area(retained, 2, 3, warm), trace(retained, time),
        label(1.02, 5.04, '5.70 J retained'), label(1.1, 2.2, '1.91 J'), label(2.51, 1.35, '3.79 J', contrast),
        guide([1.1, 1.8], [1.1, retained(1.1)]),
      ),
  );
}

export const figures = {
  '16c2-pipe': pipe,
  '16c2-layer': layers,
  '16c2-work': work,
  '16c2-path': paths,
  '16c2-memory': storage,
};
