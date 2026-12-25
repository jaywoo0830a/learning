import {pair,axis,blue,red,gray,chain,matrix,plot,line,dot,tiles} from './_logic.js';

function parity(){
  const grid=(name,f)=>matrix(name,['Even','Odd'],['Even','Odd'],(i,j)=>f(i,j)%2?['Odd',red]:['Even',blue],'Row and column give input parity');
  return pair(grid('Product',(a,b)=>a*b),grid('Sum',(a,b)=>a+b));
}

function successor(){
  const step=n=>axis('Candidate M = '+n,n-2,n+2,x=>x===n?['M',blue]:x===n+1?['M + 1',red]:['',gray],'The next integer is always larger');
  return pair(step(3),step(100));
}

const square = name=>plot(name,[-3.6,3.6],[-1,10],x=>x*x,2);
function compare(){
  const show=(name,a,b)=>square(name).add(...[a,b].flatMap(x=>[line([x,0],[x,x*x],red),dot(x,x*x,red)]));
  return pair(show('From −3 to 1: the square falls',-3,1),show('From −1 to 3: the square rises',-1,3));
}

export const figures={
 'p1-03a-1':()=>pair(...[0,1].map(r=>axis(r?'Odd inputs':'Even inputs',0,7,n=>n%2===r?[n*n,blue]:['',gray],'Squares above, inputs below'))),
 'p1-03a-2':parity,
 'p1-03b-1':successor,
 'p1-03b-2':()=>pair(chain('First force p even',['p² = 2q²','p even','p = 2k'],'An even square requires an even root'),
   chain('Then force q even',['4k² = 2q²','q² = 2k²','q even'],'A shared factor contradicts lowest terms')),
 'p1-03c-1':()=>pair(plot('Absolute value dominates the input',[-4.5,4.5],[-4.5,4.5],Math.abs,2)
   .add(line([-4,-4],[4,4],red).dash([5,5])),plot('Distance 3 from 2',[-2,6],[-1,5],x=>Math.abs(x-2))
   .add(line([-2,3],[6,3],red),dot(-1,3,red),dot(5,3,red))),
 'p1-03c-2':compare,
 'p1-03d-1':()=>pair(square('Gap as a function of a − b').add(dot(0,0,red)),
   matrix('Gap by values of a and b',[1,2,3],[1,2,3],(i,j)=>[(i-j)**2,i===j?blue:gray],'Only the diagonal reaches zero')),
 'p1-03d-2':()=>pair(tiles('One staircase',6,5,(i,j)=>i+j<5?blue:null,'1 + 2 + 3 + 4 + 5 = 15'),
   tiles('Two copies',6,5,(i,j)=>i+j<5?blue:red,'5 × 6 = 30')),
};
