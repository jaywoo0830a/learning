import {pair,panel,box,txt,dot,line,range,tiles,tree,chain,axis,interval,blue,red,gray} from './_logic.js';

function boards(){
  const board=opposite=>panel(opposite?'Opposite corners removed':'Adjacent squares removed',
    range(8).map(j=>range(8).map(i=>{
      const missing=(!i&&!j)||(opposite?i===7&&j===7:i===1&&!j);
      const x=3.2+.8*i,y=7.1-.8*j;
      if(missing)return txt(x,y,'×',red);
      return [box(x,y,.78,.78,blue,(i+j)%2?.75:.14),
        !opposite&&i%2===0?line([x-.1,y],[x+.9,y],red).stroke(3):[]];
    })),txt(6,.42,opposite?'30 light and 32 dark':'31 dominoes cover the board'));
  return pair(board(true),board(false));
}

function inversions(){
  const list=a=>panel(a.join('    '),a.map((n,i)=>{
    const x=2.5+i*3.5;
    return [line([x,2],[x,2+1.35*n],blue).stroke(15),txt(x,2.6+1.35*n,n,blue)];
  }),txt(6,.8,a[0]===3?'3 exceeds both later entries':'Only 3 before 2 remains'));
  return pair(list([3,1,2]),list([1,3,2]));
}

export const figures={
 'p1-04a-1':()=>pair(chain('Base and propagation',['P(0)','P(1)','P(2)','P(3)'],'Every link is justified'),
   chain('A broken step',['P(0)','P(1)','P(2)','P(3)'],'The argument cannot reach P(2)',2)),
 'p1-04a-2':()=>pair(tiles('Add the fifth row',5,5,(i,j)=>i+j<5?(j?blue:red):null,'10 + 5 = 15'),
   tiles('Grow a square',5,5,(i,j)=>i===4||j===4?red:blue,'16 + 9 = 25')),
 'p1-04b-1':()=>pair(tree('Two earlier indices','F(6) = 8','F(5) = 5','F(4) = 3','Add the two child values'),
   tree('Two proper factors','84','7','12','Both factors are below 84')),
 'p1-04b-2':()=>pair(axis('Suppose 5 fails first',1,6,n=>n<5?['pass',blue]:n===5?['fail',red]:['?',gray],'The link from 4 to 5 forbids this'),interval(false)),
 'p1-04c-1':()=>pair(tree('Left grouping','(2 + 3) + 4','2 + 3','4','5 + 4 = 9'),
   tree('Right grouping','2 + (3 + 4)','2','3 + 4','2 + 7 = 9')),
 'p1-04c-2':()=>pair(tree('One binary join','1 join','Leaf A','Leaf B','2 leaves = 1 join + 1'),
   tree('Combine two trees','3 joins','2 leaves, 1 join','2 leaves, 1 join','4 leaves = 3 joins + 1')),
 'p1-04d-1':boards,
 'p1-04d-2':inversions,
};
