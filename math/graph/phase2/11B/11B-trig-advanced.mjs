import { region } from '@jaywoo0830a/logos';
import { pair, plot, trace, compare, guide, label, dot, contrast, ink } from '../_calculus-panel.js';

const turn = [0, 2];
const axes = (title, height) => plot(turn, [-height, height], { xTick: 0.5, yTick: height/2 })
  .title(title).xlabel('Angle / π').ylabel('Signal');

function signal() {
  const c = u => 3*Math.cos(Math.PI*u);
  const s = u => 4*Math.sin(Math.PI*u);
  const sum = u => c(u) + s(u);
  const peak = Math.atan2(4, 3)/Math.PI;
  const span = Math.acos(0.8)/Math.PI;
  return pair(
    axes('The peaks occur a quarter turn apart', 4).add(
      trace(c, turn), compare(s, turn), dot(0, 3), dot(0.5, 4, contrast),
      label(0.98, 2.75, '4 sin t', contrast), label(1.7, 2.98, '3 cos t'),
    ),
    axes('Only the shaded cap exceeds 4', 6).add(
      region.between(4, sum).on([peak-span, peak+span]).fill(ink).opacity(0.34),
      guide([0, 4], [2, 4]), trace(sum, turn), dot(peak, 5),
      label(0.33, 6.12, 'Peak 5'), label(1.23, 4.96, 'Threshold 4', contrast),
    ),
  );
}

function beats() {
  const slow = u => 2*Math.cos(Math.PI*u);
  const carrier = u => Math.cos(10*Math.PI*u);
  return pair(
    axes('Two nearby frequencies', 1.25)
      .add(trace(u => Math.cos(9*Math.PI*u), turn).n(601), compare(u => Math.cos(11*Math.PI*u), turn).n(601)),
    axes('The sum and its changing bounds', 2)
      .add(trace(u => slow(u)*carrier(u), turn).n(801),
        ...[-1, 1].map(sign => compare(u => sign*Math.abs(slow(u)), turn)),
        dot(0.5, 0), dot(1.5, 0)),
  );
}
export const figures = { '11b-signal': signal, '11b-beats': beats };
