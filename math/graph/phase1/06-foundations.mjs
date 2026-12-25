import {pair,chain,tree,matrix,red,gray,blue,axis} from './_logic.js';

export const figures={
 'p1-06a-1':()=>pair(tree('Parse the main implication','Implies','P','Not Q','The negation applies to Q'),
   tree('A nested implication','Implies','P','Q implies P','The right child is a formula')),
 'p1-06a-2':()=>pair(tree('Modus ponens','Q','P','P implies Q','The antecedent is available'),
   tree('An unsupported conclusion','Q ?','P','Q implies P','The second line would require Q first')),
 'p1-06b-1':()=>pair(axis('Three ordered elements',0,2,x=>x===2?['No reply',red]:['Use '+(x+1),blue],'The maximum defeats the claim'),
   axis('Natural numbers',0,5,x=>['Use '+(x+1),blue],'The successor rule continues')),
 'p1-06b-2':()=>pair(chain('Only Q holds',['P false','Q true','Converse F'],'The forward arrow is true'),
   chain('Both predicates hold',['P true','Q true','Converse T'],'The forward arrow is still true')),
 'p1-06c-1':()=>pair(matrix('Read the diagonal',[1,2,3],[1,2,3],(i,j)=>['100011110'[3*i+j],i===j?red:gray],'Selected positions give 110'),
   matrix('Compare rows to 001',[1,2,3],[0,0,1],(i,j)=>'100011110'[3*i+j]==='001'[j]?['same',gray]:['diff',blue],'Each diagonal position differs')),
 'p1-06c-2':()=>pair(chain('Prediction: halts',['H says yes','D loops','Mismatch'],'Apply D to its own description'),
   chain('Prediction: runs forever',['H says no','D stops','Mismatch'],'The opposite prediction fails too')),
 'p1-06d-1':()=>pair(chain('Encode a list',['1, 2, 1','2 × 9 × 5','90'],'Use successive prime bases'),
   chain('Decode the number',['90','2¹ × 3² × 5¹','1, 2, 1'],'Read off the exponents')),
 'p1-06d-2':()=>pair(chain('From a proof to its code',['Proof file','Numeral p','Check p'],'A concrete certificate can be verified'),
   chain('The unwarranted reverse step',['Existence','Witness p','Proof file'],'Consistency alone gives no extraction',1)),
};
