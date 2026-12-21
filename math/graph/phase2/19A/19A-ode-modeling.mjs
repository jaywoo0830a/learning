import { kit, segment } from '@jaywoo0830a/logos';
import { pair, plot, trace, compare, dot, guide, label, contrast } from '../_calculus-panel.js';

function balance() {
  const time = [0, 4];
  const axes = () => plot(time, [0, 10], { xTick: 1, yTick: 2 })
    .xlabel('Time (s)').ylabel('Energy (J)');
  const store = initial => t => 6 + (initial - 6)*Math.exp(-t);

  // A centred segment has slope 6 - S in data coordinates.
  const slopes = [];
  for (let t = 0.2; t < 4; t += 0.4) {
    for (let s = 0; s <= 10; s += 1) {
      const dt = 0.13 / Math.hypot(1, (6 - s)/2);
      const ds = dt*(6 - s);
      slopes.push(segment([t - dt, s - ds], [t + dt, s + ds])
        .color(s === 6 ? kit.palette.tab.blue : kit.palette.gray).stroke(1.6));
    }
  }
  return pair(
    axes().title('Read a slope at each state').add(...slopes),
    axes().title('Three starts, one balance level').add(
      trace(() => 6, time).stroke(1.5), trace(store(0), time), compare(store(10), time),
      dot(0, 0), dot(0, 6), dot(0, 10, contrast),
      label(2.65, 7.55, 'Leaking from 10 J', contrast),
      label(2.7, 4.17, 'Filling from 0 J'), label(0.47, 6.45, '6 J'),
    ),
  );
}

function clocks() {
  const cup = t => 20 + 60*Math.exp(-t/10);
  const tank = t => 200*(1 - Math.exp(-t/20));
  return pair(
    plot([0, 40], [0, 80], { xTick: 10, yTick: 20 })
      .title('One cooling time').xlabel('Time (min)').ylabel('Temperature (°C)')
      .add(
        compare(() => 20, [0, 40]), guide([10, 0], [10, cup(10)]),
        trace(cup, [0, 40]), dot(10, cup(10)),
        label(16, 49, '42.1 °C'), label(29, 12, 'Room at 20 °C', contrast),
      ),
    plot([0, 80], [0, 200], { xTick: 20, yTick: 50 })
      .title('One mixing time').xlabel('Time (min)').ylabel('Salt mass (g)')
      .add(
        compare(() => 200, [0, 80]), guide([20, 0], [20, tank(20)]),
        trace(tank, [0, 80]), dot(20, tank(20)),
        label(30, 111, '126.4 g'), label(22, 215, 'Target 200 g', contrast),
      ),
  );
}

function growth() {
  const limited = t => 100/(1 + 9*Math.exp(-0.4*t));
  const rate = p => 0.4*p*(1 - p/100);
  const halfway = Math.log(9)/0.4;
  return pair(
    plot([0, 14], [0, 120], { xTick: 2, yTick: 25 })
      .title('A ceiling changes the forecast').xlabel('Time (weeks)').ylabel('Active users')
      .add(
        guide([0, 100], [14, 100]), trace(limited, [0, 14]),
        compare(t => 10*Math.exp(0.4*t), [0, Math.log(12)/0.4]), dot(halfway, 50),
        label(3.17, 108, 'Exponential', contrast), label(10, 55, 'Limited growth'),
      ),
    plot([0, 100], [0, 10], { xTick: 10, yTick: 2 })
      .title('Where growth is fastest').xlabel('Active users').ylabel('New users per week')
      .add(
        guide([50, 0], [50, 10]), guide([10, 3.6], [90, 3.6]), trace(rate, [0, 100]),
        ...[10, 50, 90].map(p => dot(p, rate(p))),
        label(50, 10.85, '10 per week'), label(28, 2.7, '3.6 at 10 and 90'),
      ),
  );
}

export const figures = { '19a-balance': balance, '19a-clocks': clocks, '19a-growth': growth };
