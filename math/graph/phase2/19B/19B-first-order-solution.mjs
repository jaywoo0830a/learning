import { pair, plot, trace, compare, dot, guide, label, contrast } from '../_calculus-panel.js';

function odds() {
  const half = Math.log(9)/0.4;
  const time = [0, 12];
  const logRatio = t => 0.4*t - Math.log(9);
  return pair(
    plot(time, [0, 100], { xTick: 2, yTick: 25 })
      .title('Half the market').xlabel('Time (weeks)').ylabel('Users')
      .add(
        guide([0, 50], [half, 50]), guide([half, 0], [half, 50]),
        trace(t => 100/(1 + Math.exp(-logRatio(t))), time), dot(half, 50),
        label(8.25, 43, '50 users at 5.49 weeks'),
      ),
    plot(time, [-2.5, 3], { xTick: 2, yTick: 1 })
      .title('Equal numbers of users and nonusers').xlabel('Time (weeks)').ylabel('Log of the ratio')
      .add(trace(logRatio, time), dot(half, 0), label(4.2, 0.62, 'Log ratio = 0'), label(9.6, 0.69, 'Slope 0.4')),
  );
}

function ramp() {
  const time = [0, 5];
  const gap = t => 2*(1 - Math.exp(-t));
  const target = t => 2*t;
  return pair(
    plot(time, [0, 10], { xTick: 1, yTick: 2 })
      .title('A moving balance level').xlabel('Time (s)').ylabel('Energy (J)')
      .add(
        compare(target, time), trace(t => target(t) - gap(t), time),
        guide([4, 8 - gap(4)], [4, 8]), label(2.2, 6.65, 'Balance level', contrast), label(3.67, 3.42, 'Actual store'),
      ),
    plot(time, [0, 2], { xTick: 1, yTick: 0.5 })
      .title('A lag that settles').xlabel('Time (s)').ylabel('Energy gap (J)')
      .add(compare(() => 2, time), trace(gap, time), label(1, 2.16, 'Limit 2 J', contrast), label(3.4, 1.38, 'Gap = 2t − S')),
  );
}

function horizon() {
  const time = [0, 1];
  const y = t => 2/(1 - 2*t);
  return pair(
    plot(time, [-16, 16], { xTick: 0.25, yTick: 8 })
      .title('The initial branch ends at t = 0.5').xlabel('Time t').ylabel('State y')
      .add(
        guide([0.5, -16], [0.5, -3]), guide([0.5, 0], [0.5, 16]), trace(y, [0, 0.4375]), compare(y, [0.5625, 1]),
        dot(0, 2), label(0.17, 10, 'From y = 2'), label(0.81, -12, 'Separate branch', contrast),
      ),
    plot(time, [-0.5, 0.5], { xTick: 0.25, yTick: 0.25 })
      .title('Zero in the transformed equation').xlabel('Time t').ylabel('Reciprocal variable z')
      .add(
        trace(t => 0.5 - t, [0, 0.5]), compare(t => 0.5 - t, [0.5, 1]), dot(0.5, 0),
        label(0.69, 0.22, 'Cannot invert z = 0'),
      ),
  );
}

export const figures = { '19b-odds': odds, '19b-ramp': ramp, '19b-horizon': horizon };
