import { pair, plot, guide, label, contrast } from '../_calculus-panel.js';
import { samples, stems } from '../_foundations.js';

function telescope() {
  const term = n => 1/(n*(n+1));
  const sum = n => n/(n+1);
  const axes = () => plot([0,8],[0,1],{xTick:1,yTick:0.2}).xlabel('Index n');
  return pair(
    axes().title('Difference of consecutive reciprocals').ylabel('Term').add(
      ...stems(1,8,term), ...samples(1,8,term), label(4,0.6,'1/n − 1/(n + 1)')),
    axes().title('Cancellation leaves one gap').ylabel('Partial sum').add(
      guide([0,1],[8,1]), ...samples(1,8,sum), ...samples(1,8,n => 1-sum(n),contrast),
      label(2.8,0.92,'Sum'), label(5,0.36,'Remaining gap',contrast)),
  );
}

function blocks() {
  const axes = () => plot([0,20],[0,6],{xTick:4,yTick:1}).xlabel('Index n').ylabel('Value');
  return pair(
    axes().title('Block lengths 1, 2, 3, ...').add(...samples(1,20,n => Math.ceil((Math.sqrt(1+8*n)-1)/2))),
    axes().title('Floor of the square root').add(...samples(1,20,n => Math.floor(Math.sqrt(n)),contrast)),
  );
}
export const figures = { '12b2-telescope': telescope, '12b2-blocks': blocks };
