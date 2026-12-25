import { kit, point, polygon, segment, annotate, curve } from '@jaywoo0830a/logos';

export const blue = kit.palette.tab.blue;
export const red = kit.palette.tab.red;
export const gray = '#53657b';
export const range = n => Array.from({length:n}, (_,i) => i);
export const pair = (a,b) => kit.subplots([a,b], {cols:2,tight:true});
export const panel = (name,...items) => kit.plot2d([0,12],[0,8],{
  size:[510,340], axes:false, grid:false,
}).title(name).add(...items.flat(Infinity));
export const line = (a,b,c=gray) => segment(a,b).color(c).stroke(2);
export const dot = (x,y,c=blue) => point(x,y).dot().color(c).size(5);
export const txt = (x,y,t,c=gray,s=18) =>
  annotate.text(point(x,y)).label(String(t)).anchor('middle').color(c).font(s).bold();
export const box = (x,y,w,h,c=blue,alpha=0.14) => polygon(
  point(x-w/2,y-h/2),point(x+w/2,y-h/2),point(x+w/2,y+h/2),point(x-w/2,y+h/2),
).fill(c).opacity(alpha);

export function matrix(name,rows,cols,cell,note){
  const dx=Math.min(2.6,8/cols.length),dy=Math.min(1.8,5/rows.length);
  const x=i=>6.8+(i-(cols.length-1)/2)*dx;
  const y=j=>4-(j-(rows.length-1)/2)*dy;
  return panel(name,cols.map((v,i)=>txt(x(i),y(0)+dy*0.86,v)),
    rows.map((r,j)=>[txt(x(0)-dx/2-1,y(j),r),cols.map((_,i)=>{
      const [t,c]=cell(j,i);
      return [box(x(i),y(j),dx*.94,dy*.92,c,c===gray?.06:.18),txt(x(i),y(j),t,c)];
    })]),txt(6,.45,note,gray,16));
}

export const truth = (name,fn,note) => matrix(name,['P true','P false'],['Q true','Q false'],
  (j,i)=>fn(!j,!i)?['T',blue]:['F',red],note);

export function map(name,src,dst,to,note){
  const y=(a,i)=>4.3+2.32*(1-2*i/Math.max(a.length-1,1));
  const side=(a,x)=>a.map((s,i)=>[box(x,y(a,i),2.6,1,gray),txt(x,y(a,i),s)]);
  return panel(name,side(src,2),side(dst,10),to.map((k,i)=>{
    const c=to.indexOf(k)===i?blue:red;
    return [line([3.4,y(src,i)],[8.55,y(dst,k)],c),dot(8.55,y(dst,k),c)];
  }),txt(6,.52,note));
}

export function chain(name,steps,note,stop=-1){
  const dx=11/steps.length;
  return panel(name,steps.map((s,i)=>{
    const x=.5+dx*(i+.5), c=i===stop?red:blue;
    return [box(x,4.5,dx*.82,1.6,c),txt(x,4.5,s,c,17),
      i===steps.length-1?[]:txt(x+dx/2,4.5,i+1===stop?'×':'→',i+1===stop?red:gray,22)];
  }),txt(6,1.55,note,gray,17));
}

export function tree(name,root,a,b,note){
  return panel(name,line([6,5.6],[3,3.45]),line([6,5.6],[9,3.45]),
    box(6,6.3,5,1.4),txt(6,6.3,root,blue),[a,b].map((s,i)=>[
      box(3+6*i,2.8,4.85,1.3,gray),txt(3+6*i,2.8,s)]),txt(6,.6,note,blue,16));
}

export function axis(name,lo,hi,fn,note){
  const x=i=>1+10*(i-lo)/(hi-lo);
  return panel(name,line([.65,4],[11.35,4]),range(hi-lo+1).map(j=>{
    const i=lo+j, [s,c]=fn(i);
    return [dot(x(i),4,c),txt(x(i),3.1,i),txt(x(i),5,s,c,16)];
  }),txt(6,1,note,gray,16));
}

export function plot(name,xs,ys,f,tick=1){
  return kit.plot2d(xs,ys,{size:[510,340],grid:false,axes:{x:{tick},y:{tick}}})
    .title(name).add(curve.fn(f).on(xs).color(blue).stroke(2.6));
}

export function interval(closed){
  return panel(closed?'Minimum attained':'Lower bound only',
    line([1,4],[11,4]),line([2,4],[10,4],blue).stroke(5),
    [2,10].map((x,i)=>[dot(x,4),i||!closed?dot(x,4,'#ffffff').size(3.3):[],txt(x,3,i)]),
    txt(6,5.4,closed?'[0, 1)':'(0, 1)',blue),txt(6,1,closed?'Zero is a member':'No first member'));
}

export function tiles(name,w,h,fill,note){
  const size=Math.min(9/w,6/h);
  return panel(name,range(w).map(i=>range(h).map(j=>{
    const c=fill(i,j);
    return c?box(6+size*(i-(w-1)/2),4.4+size*(j-(h-1)/2),.94*size,.94*size,c,.72):[];
  })),txt(6,.54,note,gray,16));
}
