import { pair, plot, guide, label, dot, contrast, trace } from '../_calculus-panel.js';
import { plane, path, edge, patch } from '../_foundations.js';

function range() {
  return pair(
    plane([0,5],[0,5]).title('Horizontal map').add(
      ...patch([[0,0],[3,0],[3,4]]),path(t => [Math.cos(t),Math.sin(t)],[0,Math.atan2(4,3)],contrast),
      label(1.65,0.55,'Azimuth',contrast), label(1,2.4,'5 m'), label(3.45,4.4,'(3, 4)')),
    plane([0,10],[0,13],2).title('Vertical section').xlabel('Horizontal range').ylabel('Height').add(
      ...patch([[0,0],[5,0],[5,12]]),path(t => [5*Math.sin(t),5*Math.cos(t)],[0,Math.atan2(5,12)],contrast),
      label(1.12,6,'Polar',contrast),label(2.5,9.7,'13 m'),label(6.8,12,'(5, 12)')),
  );
}

function nearest() {
  const distance = t => 20*(t-1.5)**2+5;
  return pair(
    plane([0,8],[0,7]).title('The perpendicular misses the segment').add(
      edge([1,1],[5,3]),guide([5,3],[7,4]),guide([7,4],[6,6]),edge([5,3],[6,6],contrast),
      dot(1,1),dot(5,3),dot(7,4),dot(6,6,contrast),label(1,1.6,'A'),label(5,2.45,'B'),
      label(6,6.55,'P',contrast),label(7.25,3.45,'Foot')),
    plot([0,2],[0,50],{xTick:0.5,yTick:10}).title('Stop at the last allowed point')
      .xlabel('Parameter t').ylabel('Squared distance').add(
        trace(distance,[1,2]).dash([4,4]), trace(distance,[0,1]).color(contrast),
        dot(1,10,contrast),dot(1.5,5),label(1.12,17,'Endpoint 10',contrast),label(1.69,11,'Free 5')),
  );
}
export const figures = { '12c3-range': range, '12c3-nearest': nearest };
