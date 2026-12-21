import { pair, plot, trace, compare, dot, guide, label, contrast } from '../_calculus-panel.js';

function tank() {
  const volume = h => h*h + h;
  const rise = h => 2 / (2*h + 1);
  const depth = [0, 5];
  return pair(
    plot(depth, [0, 30], { xTick: 1, yTick: 5 })
      .title('Each metre holds more water').xlabel('Depth (m)').ylabel('Volume (m³)')
      .add(
        guide([2, 0], [2, volume(2)]), guide([4.5, 0], [4.5, volume(4.5)]),
        trace(volume, depth), dot(2, volume(2)), dot(4.5, volume(4.5)),
        label(1.5, 9, '6 m³'), label(3.5, 26, '24.75 m³'),
      ),
    plot(depth, [0, 2], { xTick: 1, yTick: 0.4 })
      .title('The same inflow raises the level less').xlabel('Depth (m)').ylabel('Rise (m/min)')
      .add(
        guide([2, 0], [2, rise(2)]), guide([4.5, 0], [4.5, rise(4.5)]),
        trace(rise, depth), dot(2, rise(2)), dot(4.5, rise(4.5)),
        label(2, 0.65, '0.4 m/min'), label(4.5, 0.44, '0.2 m/min'),
      ),
  );
}

function price() {
  const sales = p => 120 - 2*p;
  const lostSales = p => -2*p;
  const revenue = p => p * sales(p);
  const prices = [0, 60];
  return pair(
    plot(prices, [0, 1800], { xTick: 10, yTick: 400 })
      .title('Revenue peaks at 30 dollars').xlabel('Ticket price (USD)').ylabel('Revenue per show (USD)')
      .add(
        guide([30, 0], [30, revenue(30)]), guide([20, revenue(20)], [40, revenue(40)]),
        trace(revenue, prices), ...[20, 30, 40].map(p => dot(p, revenue(p))),
        label(30, 1960, '1,800'), label(13, 1700, '1,600'), label(47, 1700, '1,600'),
      ),
    plot(prices, [-120, 120], { xTick: 10, yTick: 60 })
      .title('The two effects cancel at the peak').xlabel('Ticket price (USD)').ylabel('Revenue slope (USD per USD)')
      .add(
        guide([30, -60], [30, -20]), guide([30, 0], [30, 60]), trace(sales, prices), compare(lostSales, prices),
        dot(30, sales(30)), dot(30, lostSales(30), contrast),
        label(45, 94, 'Price effect'), label(34, 73, '+60'),
        label(17, -86, 'Sales effect', contrast), label(34, -46, '−60', contrast),
      ),
  );
}

function brine() {
  const mass = t => 30 + 2*t;
  const concentration = t => mass(t) / (10 + t);
  const initialTrend = t => 3 - 0.1*t;
  const time = [0, 20];
  return pair(
    plot(time, [0, 80], { xTick: 5, yTick: 20 })
      .title('The total salt increases').xlabel('Time (min)').ylabel('Salt mass (g)')
      .add(
        guide([10, 0], [10, mass(10)]), trace(mass, time),
        dot(0, mass(0)), dot(10, mass(10)), label(1.25, 42, '30 g'), label(9, 58, '50 g'),
      ),
    plot(time, [1, 3], { xTick: 5, yTick: 0.5 })
      .title('Dilution slows as the volume grows').xlabel('Time (min)').ylabel('Concentration (g/L)')
      .add(
        guide([10, 2], [10, 2.5]), trace(concentration, time), compare(initialTrend, time),
        dot(0, 3), dot(10, 2.5), dot(10, 2, contrast),
        label(11, 2.72, 'Actual 2.5'), label(7.1, 1.77, 'Tangent 2.0', contrast),
      ),
  );
}

function routes() {
  const time = [0, 4];
  const northA = t => 2*t;
  const northB = t => t;
  const temperature = (x, y) => 18 + 2*x - y;
  return pair(
    plot([0, 4], [0, 8], { xTick: 1, yTick: 2 })
      .title('Two paths across the warehouse').xlabel('East (m)').ylabel('North (m)')
      .add(
        trace(northA, time), compare(northB, time), dot(4, 8), dot(4, 4, contrast),
        label(2.25, 6.64, 'A   y = 2x'), label(3, 1.72, 'B   y = x', contrast),
      ),
    plot(time, [17, 22], { xTick: 1, yTick: 1 })
      .title('Only one thermometer warms up').xlabel('Time (s)').ylabel('Temperature (°C)')
      .add(
        trace(t => temperature(t, northA(t)), time), compare(t => temperature(t, northB(t)), time),
        dot(4, 18), dot(4, 22, contrast), label(3, 18.45, 'A   18 °C'), label(2.88, 21.98, 'B   22 °C', contrast),
      ),
  );
}

export const figures = {
  '14d2-tank': tank,
  '14d2-price': price,
  '14d2-brine': brine,
  '14d2-route': routes,
};
