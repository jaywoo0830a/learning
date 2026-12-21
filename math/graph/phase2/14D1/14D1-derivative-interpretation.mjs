import { pair, plot, trace, compare, dot, guide, label, contrast } from '../_calculus-panel.js';

function depth() {
  const height = t => 1 + 0.6*t - 0.05*t*t;
  const rate = t => 0.6 - 0.1*t;
  const time = [0, 8];
  return pair(
    plot(time, [0, 3], { xTick: 2, yTick: 0.5 })
      .title('The tank is still filling at minute 4').xlabel('Time (min)').ylabel('Depth (m)')
      .add(
        guide([4, 0], [4, height(4)]), guide([6, 0], [6, height(6)]),
        trace(height, time), dot(4, height(4)), dot(6, height(6)),
        label(3.5, 2.94, '2.6 m'), label(6.35, 3.12, 'Peak 2.8 m'),
      ),
    plot(time, [-0.2, 0.6], { xTick: 2, yTick: 0.2 })
      .title('The rise stops at minute 6').xlabel('Time (min)').ylabel('Change in depth (m/min)')
      .add(
        guide([4, 0], [4, rate(4)]), trace(rate, time),
        dot(4, rate(4)), dot(6, 0), label(4.85, 0.27, '+0.2 m/min'), label(6.75, 0.1, 'Balance'),
      ),
  );
}

function cart() {
  const v = t => 4 - 2*t;
  const speed = t => Math.abs(v(t));
  const time = [0, 4];
  return pair(
    plot(time, [-4, 4], { xTick: 1, yTick: 2 })
      .title('Velocity changes sign').xlabel('Time (s)').ylabel('Velocity (m/s)')
      .add(
        trace(v, time), ...[1, 2, 3].map(t => dot(t, v(t))),
        label(1.42, 2.7, 'Right'), label(2.47, -2.72, 'Left'),
      ),
    plot(time, [0, 4], { xTick: 1, yTick: 1 })
      .title('Speed falls, then rises').xlabel('Time (s)').ylabel('Speed (m/s)')
      .add(
        guide([1, 2], [3, 2]), trace(speed, time), ...[1, 2, 3].map(t => dot(t, speed(t))),
        label(2, 2.33, 'Same speed'), label(2, 0.72, 'Stop'),
      ),
  );
}

function sensor() {
  const voltage = i => 6*i / (i + 2);
  const gain = i => 12 / (i + 2)**2;
  const tangent = i => voltage(2) + gain(2)*(i - 2);
  const light = [0, 10];
  return pair(
    plot(light, [0, 9], { xTick: 2, yTick: 3 })
      .title('The tangent overshoots the ceiling').xlabel('Light level (units)').ylabel('Output (V)')
      .add(
        guide([0, 6], [10, 6]), trace(voltage, light), compare(tangent, light),
        dot(2, voltage(2)), dot(10, voltage(10)), dot(10, tangent(10), contrast),
        label(8.2, 9, 'Tangent 9 V', contrast), label(8.65, 6.58, 'Ceiling 6 V'),
        label(9, 4.02, 'Actual 5 V'),
      ),
    plot(light, [0, 3], { xTick: 2, yTick: 0.75 })
      .title('Nine times the gain at the lower setting').xlabel('Light level (units)').ylabel('Gain (V per unit)')
      .add(
        guide([2, 0], [2, gain(2)]), trace(gain, light), dot(2, gain(2)), dot(10, gain(10)),
        label(3, 1.03, '3/4'), label(9.85, 0.45, '1/12'),
      ),
  );
}

function cable() {
  const mass = x => 2*x + 0.1*x*x;
  const average = x => mass(5)*x / 5;
  const tangent = x => mass(5) + 3*(x - 5);
  const length = [0, 6];
  return pair(
    plot(length, [0, 16], { xTick: 1, yTick: 4 })
      .title('Average over the first 5 m').xlabel('Cable mark (m)').ylabel('Mass (kg)')
      .add(
        guide([5, 0], [5, mass(5)]), guide([0, mass(5)], [5, mass(5)]),
        trace(mass, length), compare(average, length), dot(0, 0), dot(5, mass(5)),
        label(2.2, 13.8, '12.5 kg over 5 m'), label(1.85, 8.5, '2.5 kg/m', contrast),
      ),
    plot(length, [-4, 16], { xTick: 1, yTick: 4 })
      .title('Local density at the cut').xlabel('Cable mark (m)').ylabel('Mass (kg)')
      .add(
        guide([5, 0], [5, mass(5)]), trace(mass, length), compare(tangent, length),
        dot(5, mass(5)), label(4.5, 15.4, 'Cut at 5 m'), label(2, 11, 'Tangent 3 kg/m', contrast),
      ),
  );
}

export const figures = {
  '14d1-depth': depth,
  '14d1-cart': cart,
  '14d1-sensor': sensor,
  '14d1-cable': cable,
};
