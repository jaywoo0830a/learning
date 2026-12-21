import { pair, plot, trace, dot, guide, label, area, warm, contrast } from '../_calculus-panel.js';

function flow() {
  const net = t => 6 - t;
  const volume = t => 10 + 6*t - t*t/2;
  const time = [0, 8];
  return pair(
    plot(time, [-2, 6], { xTick: 2, yTick: 2 })
      .title('Signed change of 16 m³').xlabel('Time (min)').ylabel('Net flow (m³/min)')
      .add(
        area(net, 0, 6), area(net, 6, 8, warm), trace(net, time), dot(6, 0),
        label(1.85, 1.66, '+18 m³'), label(6.6, -1.8, '−2 m³', contrast),
      ),
    plot(time, [0, 28], { xTick: 2, yTick: 5 })
      .title('Add the initial 10 m³').xlabel('Time (min)').ylabel('Volume (m³)')
      .add(
        guide([6, 0], [6, volume(6)]), trace(volume, time),
        ...[0, 6, 8].map(t => dot(t, volume(t))),
        label(1, 8, '10 m³'), label(6, 30.3, 'Peak 28 m³'), label(7.8, 22.5, '26 m³'),
      ),
  );
}

function trip() {
  const time = [0, 4];
  const velocity = t => 4 - 2*t;
  const speed = t => Math.abs(velocity(t));
  return pair(
    plot(time, [-4, 4], { xTick: 1, yTick: 2 })
      .title('Displacement cancels to 0 m').xlabel('Time (s)').ylabel('Velocity (m/s)')
      .add(
        area(velocity, 0, 2), area(velocity, 2, 4, warm), trace(velocity, time),
        dot(2, 0), label(0.58, 1.3, '+4 m'), label(3.42, -1.3, '−4 m', contrast),
      ),
    plot(time, [0, 4], { xTick: 1, yTick: 1 })
      .title('Both legs count towards 8 m').xlabel('Time (s)').ylabel('Speed (m/s)')
      .add(
        area(speed, 0, 2), area(speed, 2, 4), trace(speed, time),
        dot(2, 0), label(0.58, 1.3, '4 m'), label(3.42, 1.3, '4 m'),
      ),
  );
}

function mass() {
  const density = x => 2 + 0.2*x;
  const total = x => 2*x + 0.1*x*x;
  const length = [0, 6];
  return pair(
    plot(length, [0, 4], { xTick: 1, yTick: 1 })
      .title('Mass between two marks').xlabel('Cable mark (m)').ylabel('Density (kg/m)')
      .add(
        area(density, 2, 5), trace(density, length), dot(2, density(2)), dot(5, density(5)),
        label(3.5, 1.3, '8.1 kg'), label(2, 2.75, '2.4'), label(5, 3.35, '3.0'),
      ),
    plot(length, [0, 16], { xTick: 1, yTick: 4 })
      .title('The same mass by subtraction').xlabel('Cable mark (m)').ylabel('Cumulative mass (kg)')
      .add(
        guide([2, total(2)], [5, total(2)]), guide([5, total(2)], [5, total(5)]),
        trace(total, length), dot(2, total(2)), dot(5, total(5)),
        label(1.6, 6.2, '4.4 kg'), label(4.6, 14.4, '12.5 kg'), label(5.65, 8.4, '8.1 kg'),
      ),
  );
}

function parcels() {
  const density = t => Math.exp(-t/4) / 4;
  const delivered = t => 1 - Math.exp(-t/4);
  const time = [0, 16];
  return pair(
    plot(time, [0, 0.25], { xTick: 4, yTick: 0.05 })
      .title('Deliveries from hour 4 to hour 8').xlabel('Time (h)').ylabel('Probability density (1/h)')
      .add(
        area(density, 4, 8), trace(density, time), dot(4, density(4)), dot(8, density(8)),
        guide([6, density(6)], [6, 0.115]), label(6.8, 0.133, '23.25%'),
      ),
    plot(time, [0, 1], { xTick: 4, yTick: 0.25 })
      .title('Subtract the cumulative fractions').xlabel('Time (h)').ylabel('Fraction delivered')
      .add(
        guide([4, delivered(4)], [8, delivered(4)]), guide([8, delivered(4)], [8, delivered(8)]),
        trace(delivered, time), dot(4, delivered(4)), dot(8, delivered(8)),
        label(3.3, 0.77, '0.6321'), label(7.6, 0.99, '0.8647'), label(10.3, 0.74, '23.25%'),
      ),
  );
}

export const figures = {
  '16c1-flow': flow,
  '16c1-trip': trip,
  '16c1-mass': mass,
  '16c1-parcels': parcels,
};
