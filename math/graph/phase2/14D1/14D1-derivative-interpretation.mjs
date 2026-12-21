// Paired views for Session 14D1. The first series is solid and the second dashed.
import { kit } from '@jaywoo0830a/logos';
import { panel } from '../_calculus-panel.js';

export const figures = {
  '14d1-depth': () => kit.subplots([
    panel("Water level", "Time (min)", "Depth (m)", [0,8], [0,3], t=>1+.6*t-.05*t*t, [4,6], null, [], null),
    panel("Rate of rise", "Time (min)", "m/min", [0,8], [-0.2,0.6], t=>.6-.1*t, [4,6], null, [], null),
  ], { cols: 2, tight: true }),
  '14d1-cart': () => kit.subplots([
    panel("Direction matters", "Time (s)", "Velocity (m/s)", [0,4], [-4,4], t=>4-2*t, [1,2,3], null, [], null),
    panel("Magnitude only", "Time (s)", "Speed (m/s)", [0,4], [0,4], t=>Math.abs(4-2*t), [1,2,3], null, [], null),
  ], { cols: 2, tight: true }),
  '14d1-sensor': () => kit.subplots([
    panel("Signal and tangent (dashed)", "Light level", "Output (V)", [0,10], [0,9], x=>6*x/(x+2), [2,10], x=>1.5+.75*x, [], null),
    panel("Local gain", "Light level", "V per unit", [0,10], [0,3], x=>12/(x+2)**2, [2,10], null, [], null),
  ], { cols: 2, tight: true }),
  '14d1-cable': () => kit.subplots([
    panel("Average from origin (dashed)", "Mark (m)", "Mass (kg)", [0,6], [0,16], x=>2*x+.1*x*x, [0,5], x=>2.5*x, [], null),
    panel("Local tangent (dashed)", "Mark (m)", "Mass (kg)", [0,6], [-4,16], x=>2*x+.1*x*x, [5], x=>3*x-2.5, [], null),
  ], { cols: 2, tight: true }),
};
