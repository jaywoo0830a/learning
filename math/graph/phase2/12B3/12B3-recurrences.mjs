import { pair, plot, guide, label, trace, dot, ink, contrast } from '../_calculus-panel.js';
import { plane, edge, samples } from '../_foundations.js';

function cobweb() {
  const update = x => 0.8*x+6;
  const steps = [];
  let x = 10;
  for (let n=0; n<15; n++) {
    const y = update(x);
    steps.push(edge([x,x],[x,y],contrast),edge([x,y],[y,y],contrast));
    x = y;
  }
  return pair(
    plot([0,15],[0,32],{xTick:3,yTick:5}).title('Reservoir after each refill').xlabel('Step').ylabel('Volume (L)')
      .add(guide([0,30],[15,30]), ...samples(0,15,n => 30-20*0.8**n),label(9,20,'Fixed point 30 L')),
    plane([8,32],[8,32],5).title('Read up, then across to the diagonal').xlabel('Current volume').ylabel('Next volume')
      .add(guide([8,8],[32,32]), trace(update,[8,32]), ...steps, dot(30,30),label(15,23,'0.8x + 6')),
  );
}

function feedback(gain, color) {
  const level = n => 10-2*(1-gain)**n;
  return plot([0,8],[0,20],{xTick:1,yTick:5}).title('Correction gain '+gain).xlabel('Step').ylabel('Reading')
    .add(guide([0,10],[8,10]), ...samples(0,8,level,color), label(2,16,'Start at 8',color));
}

export const figures = {
  '12b3-cobweb': cobweb,
  '12b3-feedback': () => pair(feedback(1.5,ink),feedback(2.2,contrast)),
};
