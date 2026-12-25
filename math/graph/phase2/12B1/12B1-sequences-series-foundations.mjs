import { pair, plot, guide, label, contrast, ink } from '../_calculus-panel.js';
import { samples, stems } from '../_foundations.js';

function totals(r, end, title) {
  const limit = 8/(1-r);
  const color = r < 0 ? contrast : ink;
  return plot([0,end],[0,18],{xTick:1,yTick:4}).title(title).xlabel('Pulse count').ylabel('Total')
    .add(guide([0,limit],[end,limit]), ...samples(0,end,n => limit*(1-r**n),color),
      label(end/2,limit+2,r < 0 ? 'Limit 16/3' : 'Limit 16',color));
}

function pulses() {
  const pulse = n => 8*0.5**(n-1);
  return pair(
    plot([0,6],[0,9],{xTick:1,yTick:2}).title('One pulse at a time').xlabel('Pulse number').ylabel('Energy (J)')
      .add(...stems(1,6,pulse), ...samples(1,6,pulse), label(3.7,5,'Half as much each time')),
    totals(0.5,6,'Energy stored (J)'),
  );
}

export const figures = {
  '12b1-pulses': pulses,
  '12b1-alternating': () => pair(totals(0.5,8,'Always adding'),totals(-0.5,8,'Alternating signs')),
};
