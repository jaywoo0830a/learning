import {pair,panel,txt,line,blue,gray,red,axis,matrix,plot,map,dot} from './_logic.js';

function subsets(){
  const A=[6,1.7],B=[3,4.2],C=[9,4.2],D=[6,6.7];
  const edges=([x,y],[u,v])=>line([x+(u-x)*.23,y+.56],[u-(u-x)*.23,v-.56],blue);
  return panel('Inclusion of subsets',edges(A,B),edges(A,C),edges(B,D),edges(C,D),
    txt(...A,'Empty'),txt(...B,'{a}'),txt(...C,'{b}'),txt(...D,'{a, b}'),txt(6,.48,'Two incomparable singletons',blue,16));
}

function remainders(){
  const order=[0,3,1,4,2,5];
  return pair(axis('Remainder classes',0,8,i=>['R'+i%3,[blue,gray,red][i%3]],'Every third point belongs to the same class'),
    matrix('Group related inputs together',order,order,(i,j)=>order[i]%3===order[j]%3?['1',blue]:['0',gray],'1 means same remainder'));
}

export const figures={
 'p1-05a-1':()=>pair(...[true,false].map(union=>axis(union?'Union':'Intersection',1,6,n=>{
   const a=n%2===0,b=n>=4;
   return (union?a||b:a&&b)?['in',blue]:['out',gray];
 },'A = {2, 4, 6}      B = {4, 5, 6}'))),
 'p1-05a-2':()=>pair(subsets(),matrix('Size and color',['S','L'],['Red','Blue','Gold'],(i,j)=>[['S','L'][i]+(j+1),blue],'2 × 3 = 6 choices')),
 'p1-05b-1':remainders,
 'p1-05b-2':()=>pair(subsets(),panel('One chain of subsets',line([6,2.4],[6,3.6]),line([6,4.6],[6,6]),
   txt(6,2,'Empty'),txt(6,4.1,'{a}'),txt(6,6.55,'{a, b}'),txt(6,.5,'Every pair is comparable',blue,16))),
 'p1-05c-1':()=>pair(map('Injective only',[1,2],['a','b','c'],[0,1],'c is unused'),
   map('Surjective only',[1,2,3],['a','b'],[0,0,1],'Both 1 and 2 reach a')),
 'p1-05c-2':()=>pair(...[false,true].map(pos=>plot(pos?'Nonnegative inputs':'All real inputs',
   [pos?0:-3.2,3.2],[-1,10],x=>x*x,2).add(line([pos?0:-3,4],[3,4],red),dot(2,4,red),...(pos?[]:[dot(-2,4,red)])))),
 'p1-05d-1':()=>pair(map('Nonnegative even numbers',[0,1,2,3],[0,2,4,6],[0,1,2,3],'Double each index'),
   axis('Listing all integers',0,6,i=>[i%2?(i+1)/2:-i/2,i%2?blue:gray],'Output above, index below')),
 'p1-05d-2':()=>pair(matrix('Group fractions by p + q',[1,2,3,4],[1,2,3,4],(i,j)=>[(i+1)+'/'+(j+1),i+j===3?red:gray],'Highlighted layer has sum 5'),
   matrix('Escape the list',[0,1,2],[0,1,2],(i,j)=>['100011110'[3*i+j],i===j?red:gray],'Flip 110 to obtain 001')),
};
