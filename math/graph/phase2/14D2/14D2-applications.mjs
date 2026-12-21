// Paired views for Session 14D2. The first series is solid and the second dashed.
import { kit } from '@jaywoo0830a/logos';
import { panel } from '../_calculus-panel.js';

export const figures = {
  '14d2-tank': () => kit.subplots([
    panel("Volume at each depth", "Depth (m)", "Volume (m³)", [0,5], [0,30], h=>h*h+h, [2,4.5], null, [], null),
    panel("Fixed inflow of 2 m³/min", "Depth (m)", "Rise (m/min)", [0,5], [0,2], h=>2/(2*h+1), [2,4.5], null, [], null),
  ], { cols: 2, tight: true }),
  '14d2-price': () => kit.subplots([
    panel("Revenue per show", "Price (dollars)", "Dollars", [0,60], [0,1800], x=>x*(120-2*x), [20,30,40], null, [], null),
    panel("Price and sales (dashed)", "Price (dollars)", "Slope", [0,60], [-120,120], x=>120-2*x, [30], x=>-2*x, [], null),
  ], { cols: 2, tight: true }),
  '14d2-brine': () => kit.subplots([
    panel("Salt in the tank", "Time (min)", "Mass (g)", [0,20], [0,80], t=>30+2*t, [0,10], null, [], null),
    panel("Tangent (dashed)", "Time (min)", "Salt (g/L)", [0,20], [1,3], t=>2+10/(10+t), [0,10], t=>3-.1*t, [], null),
  ], { cols: 2, tight: true }),
  '14d2-route': () => kit.subplots([
    panel("Two routes from the origin", "East (m)", "North (m)", [0,4], [0,8], x=>2*x, [4], x=>x, [], null),
    panel("Temperature on each route", "Time (s)", "Reading (°C)", [0,4], [17,22], t=>18, [4], t=>18+t, [], null),
  ], { cols: 2, tight: true }),
};
