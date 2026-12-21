// Each panel uses its own physical units or an explicitly scaled coordinate.
import { kit } from '@jaywoo0830a/logos';
import { panel } from '../_calculus-panel.js';

const pair = (a, b) => kit.subplots([a, b], { cols: 2, tight: true });
const view = (title, x, y, span, limits, f, marks, comparison = null) =>
  panel(title, x, y, span, limits, f, marks, comparison, [], null);

export const figures = {
  '14d-fixed-work': () => pair(
    view('Road', 'Speed (km/h)', 'Time (h)', [30, 120], [0, 4], v => 120/v, [60, 120]),
    view('File', 'Rate (MB/s)', 'Time (s)', [15, 60], [0, 40], b => 600/b, [30, 60]),
  ),
  '14d-square': () => pair(
    view('Tangent dashed', 'Input ratio', 'Output ratio', [0.5, 1.5], [0, 2.4],
      u => u*u, [1, 1.1], u => 2*u - 1),
    view('Missed fraction', 'Step s', 'Error', [-0.2, 0.2], [0, 0.04],
      s => s*s, [-0.1, 0, 0.1]),
  ),
  '14d-capacity': () => pair(
    view('Capacity', 'Input u', 'Fraction z', [0, 10], [0, 1],
      u => u/(1+u), [1, 2, 9]),
    view('Local gain', 'Input u', 'Slope', [0, 4], [0, 1],
      u => 1/(1+u)**2, [1, 3]),
  ),
  '14d-gap': () => pair(
    view('Room level dashed', 'Time (min)', 'Cup (°C)', [0, 40], [0, 80],
      t => 20 + 60*Math.exp(-t/10), [0, 10], () => 20),
    view('Capacitor', 'Time (s)', 'Voltage (V)', [0, 8], [0, 12],
      s => 12*Math.exp(-s/2), [0, 2]),
  ),
  '14d-touch': () => pair(
    view('B dashed', 'Price ratio', 'Demand ratio', [0.5, 2], [0, 2],
      u => 1/u, [1, 1.5, 2], u => 2-u),
    view('Prediction gap', 'Price ratio', 'A minus B', [0.5, 2], [0, 0.5],
      u => (u-1)**2/u, [1, 1.5, 2]),
  ),
};
