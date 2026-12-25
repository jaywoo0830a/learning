import {pair,panel,box,txt,map,axis,plot,blue,red,gray,line,dot,interval} from './_logic.js';

function search(){
  const scan=all=>panel(all?'Every entry must pass':'One witness suffices',
    [2,3,5,9].map((n,i)=>{
      const active=all||i===0,c=active?(n===9?red:blue):gray,x=2.25+2.5*i;
      return [box(x,4.8,2,1.6,c),txt(x,4.8,n,c),txt(x,3.3,active?(n===9?'Fails':'Prime'):'Skip',c)];
    }),txt(6,1,all?'9 = 3 × 3':'Stop at 2'));
  return pair(scan(true),scan(false));
}

function changes(){
  const show=(name,f)=>plot(name,[-.5,4.6],[-1,17],f,2)
    .add(...[1,3].flatMap(x=>[line([x,f(x)],[x+1,f(x)]),line([x+1,f(x)],[x+1,f(x+1)],red),
      dot(x,f(x)),dot(x+1,f(x+1)),txt(x+.18,f(x+1)+1.25,'+'+(f(x+1)-f(x)),red,15)]));
  return pair(show('Line: same step, same rise',x=>2*x),show('Square: same step, larger rise',x=>x*x));
}

function targets(){
  const meet=(name,f,xs)=>plot(name,[-3.5,3.5],[-1,10],f,2)
    .add(line([-3.5,4],[3.5,4],red),...xs.map(x=>dot(x,4,red)));
  return pair(meet('One input for output 4',x=>3*x+1,[1]),meet('Two inputs for output 4',x=>x*x,[-2,2]));
}

export const figures={
 'p1-02a-1':search,
 'p1-02a-2':()=>pair(panel('A mixed batch',txt(6,5,'Pass      Fail      Pass'),txt(6,3,'Some pass',blue),txt(6,1.5,'All pass is false',red)),
   panel('An empty batch',box(6,5,7,1.6,gray),txt(6,5,'No items'),txt(6,3,'All pass vacuously',blue),txt(6,1.5,'No witness for some',red))),
 'p1-02b-1':()=>pair(map('Choose after seeing x',[1,2,3],[2,3,4],[0,1,2],'Each reply exceeds its input'),
   axis('Commit to y = 3',1,5,x=>x<3?['pass',blue]:['fail',red],'Inputs at or above 3 defeat the reply')),
 'p1-02b-2':changes,
 'p1-02c-1':()=>pair(axis('Integer k in n = 2k',0,6,n=>n%2?['none',red]:['k = '+n/2,blue],'Only even targets'),
   axis('Real k in n = 2k',0,6,n=>['k = '+n/2,blue],'Every integer target')),
 'p1-02c-2':()=>pair(interval(false),interval(true)),
 'p1-02d-1':targets,
 'p1-02d-2':()=>pair(map('Remainder after division by 3',[7,11,13,18],[0,1,2],[1,2,1,0],'7 and 13 share remainder 1'),
   axis('A difference of six',7,13,x=>[(x-7)%3?'':'1 mod 3',(x-7)%3?gray:blue],'13 − 7 = 2 × 3')),
};
