// Paired views for Session 16C1. The first series is solid and the second dashed.
import { kit } from '@jaywoo0830a/logos';
import { panel } from '../_calculus-panel.js';

export const figures = {
  '16c1-flow': () => kit.subplots([
    panel("Net flow through both pipes", "Time (min)", "Flow (m³/min)", [0,8], [-2,6], t=>6-t, [6], null, [[0,6],[6,8,1]], null),
    panel("Volume with 10 m³ at the start", "Time (min)", "Volume (m³)", [0,8], [0,28], t=>10+6*t-t*t/2, [0,6,8], null, [], null),
  ], { cols: 2, tight: true }),
  '16c1-trip': () => kit.subplots([
    panel("Displacement   +4 − 4 = 0 m", "Time (s)", "Velocity (m/s)", [0,4], [-4,4], t=>4-2*t, [2], null, [[0,2],[2,4,1]], null),
    panel("Distance   4 + 4 = 8 m", "Time (s)", "Speed (m/s)", [0,4], [0,4], t=>Math.abs(4-2*t), [2], null, [[0,2],[2,4]], null),
  ], { cols: 2, tight: true }),
  '16c1-mass': () => kit.subplots([
    panel("One piece of cable", "Mark (m)", "Density (kg/m)", [0,6], [0,4], x=>2+.2*x, [2,5], null, [[2,5]], null),
    panel("Cumulative mass", "Mark (m)", "Mass (kg)", [0,6], [0,16], x=>2*x+.1*x*x, [2,5], null, [], null),
  ], { cols: 2, tight: true }),
  '16c1-parcels': () => kit.subplots([
    panel("Hours 4 to 8", "Time (h)", "Density (1/h)", [0,16], [0,0.25], t=>Math.exp(-t/4)/4, [4,8], null, [[4,8]], null),
    panel("Fraction delivered", "Time (h)", "Fraction", [0,16], [0,1], t=>1-Math.exp(-t/4), [4,8], null, [], null),
  ], { cols: 2, tight: true }),
};
