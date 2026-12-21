// Paired views for Session 16C2. The first series is solid and the second dashed.
import { kit } from '@jaywoo0830a/logos';
import { panel } from '../_calculus-panel.js';

export const figures = {
  '16c2-pipe': () => kit.subplots([
    panel("Flow (dashed)", "Time (min)", "g/L and L/min", [0,2], [0,3], t=>1+t, [1], t=>3-t, [], null),
    panel("Salt carried per minute", "Time (min)", "Salt (g/min)", [0,2], [0,4], t=>3+2*t-t*t, [1], null, [[0,2]], null),
  ], { cols: 2, tight: true }),
  '16c2-layer': () => kit.subplots([
    panel("Salt density", "Height (m)", "kg/m³", [0,2], [0,4], h=>4-h, [], null, [], null),
    panel("Density times cross section", "Height (m)", "kg/m", [0,2], [0,12], h=>4+7*h-2*h*h, [], null, [[0,1],[1,2,1]], null),
  ], { cols: 2, tight: true }),
  '16c2-work': () => kit.subplots([
    panel("Work by position   16 J", "Position (m)", "Force (N)", [0,4], [0,6], x=>6-x, [], null, [[0,4]], null),
    panel("Work by time   16 J", "Time (s)", "Power (W)", [0,2], [0,12], t=>(6-t*t)*2*t, [], null, [[0,2]], null),
  ], { cols: 2, tight: true }),
  '16c2-path': () => kit.subplots([
    panel("East first   0 J", "East (m)", "North (m)", [0,2], [0,2], x=>x, [], null, [], [[0,0],[2,0],[2,2]]),
    panel("North first   4 J", "East (m)", "North (m)", [0,2], [0,2], x=>x, [], null, [], [[0,0],[0,2],[2,2]]),
  ], { cols: 2, tight: true }),
  '16c2-memory': () => kit.subplots([
    panel("All input   18 J", "Time (s)", "Power (W)", [0,3], [0,6], t=>6, [], null, [[0,3]], null),
    panel("At 3 s   5.70 J", "Deposit time (s)", "Retained J/s", [0,3], [0,6], t=>6*Math.exp(t-3), [], null, [[0,2],[2,3,1]], null),
  ], { cols: 2, tight: true }),
};
