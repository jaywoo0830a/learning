import {pair,truth,axis,blue,red,gray,chain,tree} from './_logic.js';

function thresholds(){
  const test=(name,ok)=>axis(name,17,23,x=>ok(x)?['pass',blue]:['fail',red],'Reading in degrees');
  return pair(test('Below 20',x=>x<20),test('At most 20',x=>x<=20));
}

function multiples(){
  const check=(name,n)=>axis(name,3,12,x=>x%n===0?['yes',blue]:['',gray],'Each multiple of 6 passes the test for 3');
  return pair(check('Divisible by six',6),check('Divisible by three',3));
}

export const figures={
 'p1-01a-1':thresholds,
 'p1-01a-2':()=>pair(truth('P and Q',(p,q)=>p&&q,'Both must pass'),truth('P or Q',(p,q)=>p||q,'One success suffices')),
 'p1-01b-1':()=>pair(truth('P implies Q',(p,q)=>!p||q,'Only true, false breaks the promise'),
   truth('Q implies P',(p,q)=>!q||p,'Only false, true breaks the converse')),
 'p1-01b-2':multiples,
 'p1-01c-1':()=>pair(truth('Reject the rule P and Q',(p,q)=>!(p&&q),'At least one failure'),
   truth('Reject the rule P or Q',(p,q)=>!(p||q),'Two failures required')),
 'p1-01c-2':()=>pair(tree('Before factoring','OR','A and B','A and C','Both branches test A'),
   tree('After factoring','AND','A','B or C','The same test appears once')),
 'p1-01d-1':()=>pair(truth('Premises: P implies Q, and P',(p,q)=>p&&q,'The surviving row has Q true'),
   truth('Premises: P implies Q, and not Q',(p,q)=>!p&&!q,'The surviving row has P false')),
 'p1-01d-2':()=>pair(chain('A valid chain',['P','Q','R'],'Follow the arrows to R'),
   tree('A shared consequence','Q','P implies Q','R implies Q','P can hold while R fails')),
};
