import { pair, plot, trace, compare, dot, guide, label, contrast } from '../_calculus-panel.js';

// Doubling either rate halves the active time. The axes retain their physical units.
function fixedWork() {
  const road = v => 120 / v;
  const file = b => 600 / b;
  return pair(
    plot([30, 120], [0, 4], { xTick: 15, yTick: 1 })
      .title('Driving 120 km').xlabel('Speed (km/h)').ylabel('Travel time (h)')
      .add(
        guide([60, 0], [60, road(60)]), guide([120, 0], [120, road(120)]),
        trace(road, [30, 120]), dot(60, 2), dot(120, 1),
        label(60, 2.45, '2 h'), label(120, 1.4, '1 h'),
      ),
    plot([15, 60], [0, 40], { xTick: 10, yTick: 10 })
      .title('Sending 600 MB').xlabel('Throughput (MB/s)').ylabel('Transfer time (s)')
      .add(
        guide([30, 0], [30, file(30)]), guide([60, 0], [60, file(60)]),
        trace(file, [15, 60]), dot(30, 20), dot(60, 10),
        label(30, 24.5, '20 s'), label(60, 14, '10 s'),
      ),
  );
}

function squareLaw() {
  const square = u => u * u;
  const tangent = u => 2 * u - 1;
  const error = s => square(1 + s) - tangent(1 + s);
  return pair(
    plot([0.5, 1.5], [0, 2.4], { xTick: 0.2, yTick: 0.5 })
      .title('Area and kinetic energy').xlabel('Input ratio').ylabel('Output ratio')
      .add(
        guide([1, 0], [1, 1]), trace(square, [0.5, 1.5]), compare(tangent, [0.5, 1.5]),
        dot(1, 1), label(0.93, 1.43, 'Square law'), label(1.26, 1.06, 'Tangent', contrast),
      ),
    plot([-0.2, 0.2], [0, 0.04], { xTick: 0.1, yTick: 0.01 })
      .title('What the tangent misses').xlabel('Fractional step s').ylabel('Error as a fraction of initial output')
      .add(
        guide([-0.1, 0], [-0.1, 0.01]), guide([0.1, 0], [0.1, 0.01]), trace(error, [-0.2, 0.2]),
        dot(-0.1, error(-0.1)), dot(0.1, error(0.1)),
        label(0.086, 0.026, 'Error = s²'), label(0.057, 0.014, '1%'),
      ),
  );
}

function capacity() {
  const response = u => u / (1 + u);
  const gain = u => 1 / (1 + u) ** 2;
  return pair(
    plot([0, 10], [0, 1], { xTick: 1, yTick: 0.25 })
      .title('Enzyme and sensor response').xlabel('Input in multiples of the halfway input').ylabel('Fraction of capacity')
      .add(
        guide([1, 0], [1, 0.5]), guide([9, 0], [9, 0.9]),
        trace(response, [0, 10]), dot(1, 0.5), dot(2, response(2)), dot(9, 0.9),
        label(1, 0.68, '50%'), label(2.55, 0.55, '2/3'), label(9, 1, '90%'),
      ),
    plot([0, 4], [0, 1], { xTick: 1, yTick: 0.25 })
      .title('Diminishing gain').xlabel('Scaled input u').ylabel('Slope dz/du')
      .add(
        guide([1, 0], [1, gain(1)]), guide([3, 0], [3, gain(3)]),
        trace(gain, [0, 4]), dot(1, gain(1)), dot(3, gain(3)),
        label(1.27, 0.35, '1/4'), label(3, 0.18, '1/16'),
      ),
  );
}

function decay() {
  const cup = t => 20 + 60 * Math.exp(-t / 10);
  const voltage = t => 12 * Math.exp(-t / 2);
  return pair(
    plot([0, 40], [0, 80], { xTick: 10, yTick: 20 })
      .title('Coffee cools towards room temperature').xlabel('Time (min)').ylabel('Temperature (°C)')
      .add(
        guide([10, 0], [10, cup(10)]), compare(() => 20, [0, 40]),
        trace(cup, [0, 40]), dot(0, cup(0)), dot(10, cup(10)),
        label(15, 50, '42.1 °C'), label(30, 12, 'Room at 20 °C', contrast),
      ),
    plot([0, 8], [0, 12], { xTick: 2, yTick: 3 })
      .title('A capacitor discharges towards zero').xlabel('Time (s)').ylabel('Voltage (V)')
      .add(
        guide([2, 0], [2, voltage(2)]), trace(voltage, [0, 8]),
        dot(0, voltage(0)), dot(2, voltage(2)), label(3, 5.6, '4.41 V'),
      ),
  );
}

function contact() {
  const a = u => 1 / u;
  const b = u => 2 - u;
  const gap = u => a(u) - b(u);
  return pair(
    plot([0.5, 2], [0, 2], { xTick: 0.25, yTick: 0.5 })
      .title('Two models agree at today’s price').xlabel('Price ratio').ylabel('Demand ratio')
      .add(
        guide([1, 0], [1, 1]), trace(a, [0.5, 2]), compare(b, [0.5, 2]),
        dot(1, 1), dot(2, a(2)), dot(2, b(2), contrast),
        label(1.12, 1.2, '(1, 1)'), label(1.78, 0.8, 'A = 1/u'), label(1.44, 0.23, 'B = 2 − u', contrast),
      ),
    plot([0.5, 2], [0, 0.5], { xTick: 0.25, yTick: 0.1 })
      .title('How far apart are the predictions?').xlabel('Price ratio').ylabel('Demand gap A − B')
      .add(
        guide([1.5, 0], [1.5, gap(1.5)]), trace(gap, [0.5, 2]),
        dot(1, 0), dot(1.5, gap(1.5)), dot(2, gap(2)),
        label(1.38, 0.22, '1/6'), label(1.82, 0.48, '1/2'),
      ),
  );
}

export const figures = {
  '14d-fixed-work': fixedWork,
  '14d-square': squareLaw,
  '14d-capacity': capacity,
  '14d-gap': decay,
  '14d-touch': contact,
};
