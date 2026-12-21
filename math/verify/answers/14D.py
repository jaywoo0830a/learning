"""Exact checks for the paired models and twelve drills in The Relation Lens."""
import sympy as sp

Q = sp.Rational
x, u, a, L, m = sp.symbols('x u a L m', positive=True)
n = sp.Symbol('n', real=True)
SECTIONS = []


def group(title, *checks):
    SECTIONS.append((title, checks))


def at(expr, value):
    return expr.subs(x, value)


def elasticity(expr):
    return sp.cancel(x * sp.diff(expr, x) / expr)


road, link = 120/x, 600/x
group("1. Fixed amounts",
      ("road reference", at(road, 60), 2),
      ("link reference", at(link, 30), 20),
      ("road slope", at(road.diff(x), 60), -Q(1, 30)),
      ("link slope", at(link.diff(x), 30), -Q(2, 3)),
      ("road time saved in minutes", 60*(at(road, 60)-at(road, 72)), 20),
      ("transfer time saved", at(link, 30)-at(link, 36), Q(10, 3)),
      ("normalized road", at(road, 60*u)/2, 1/u),
      ("normalized link", at(link, 30*u)/20, 1/u),
      ("elapsed fraction", at(link, 36)/20, Q(5, 6)),
      ("with handshake", at(link + 10, 60), 20))

area, energy = sp.pi*x**2, m*x**2/2
group("2. Square law",
      ("ring slope", at(area.diff(x), 3), 6*sp.pi),
      ("momentum", energy.diff(x), m*x),
      ("cart slope", at(energy.diff(x), 5).subs(m, 4), 20),
      ("extra area", at(area, Q(33, 10))-at(area, 3), Q(189, 100)*sp.pi),
      ("extra energy", (at(energy, Q(11, 2))-at(energy, 5)).subs(m, 4), Q(21, 2)),
      ("relative gain", Q(11, 10)**2 - 1, Q(21, 100)),
      ("tangent error", (1+u)**2-1-2*u, u**2),
      ("general elasticity", elasticity(L*x**n), n))

enzyme, sensor = 80*x/(4+x), 6*x/(2+x)
capacity = x/(1+x)
group("3. Capacity",
      ("enzyme scale", at(enzyme, 4*u)/80, u/(1+u)),
      ("sensor scale", at(sensor, 2*u)/6, u/(1+u)),
      ("double midpoint", at(capacity, 2), Q(2, 3)),
      ("90 percent enzyme", at(enzyme, 36), 72),
      ("90 percent sensor", at(sensor, 18), Q(27, 5)),
      ("gain at 1", at(capacity.diff(x), 1), Q(1, 4)),
      ("gain at 3", at(capacity.diff(x), 3), Q(1, 16)),
      ("relative sensitivity", at(elasticity(capacity), 1), Q(1, 2)))

logger = 200*sensor
group("3. Sensor to logger",
      ("starting count", at(logger, 2), 600),
      ("combined gain", at(logger.diff(x), 2), 150),
      ("rounded record", sp.floor(at(logger, Q(201, 100))+Q(1, 2)), 601))

cup, volts = 20+60*sp.exp(-x/10), 12*sp.exp(-x/2)
group("4. Decay",
      ("cup derivative", cup.diff(x), -(cup-20)/10),
      ("voltage derivative", volts.diff(x), -volts/2),
      ("cup scaled", (at(cup, 10*u)-20)/60, sp.exp(-u)),
      ("voltage scaled", at(volts, 2*u)/12, sp.exp(-u)),
      ("cup half gap", at(cup, 10*sp.log(2)), 50),
      ("capacitor half gap", at(volts, 2*sp.log(2)), 6))

A, B = 1/x, 2-x
gap = A-B
group("5. Contact",
      ("shared value", at(gap, 1), 0),
      ("shared slope", at(gap.diff(x), 1), 0),
      ("curvature gap", at(gap.diff(x, 2), 1), 2),
      ("gap formula", gap, (x-1)**2/x),
      ("doubling", at(gap, 2), Q(1, 2)))

group("B1", ("tank", Q(900, 45)/Q(5, 4), 16), ("printer", Q(300, 15)/Q(5, 4), 16))
group("B2", ("linear", 2*(-Q(1, 10)), -Q(1, 5)), ("exact", Q(9, 10)**2-1, -Q(19, 100)))
group("B3", ("enzyme", at(enzyme, 12), 60), ("sensor", at(sensor, 6), Q(9, 2)))
group("B4", ("cup", at(cup, 10*sp.log(4)), 35), ("capacitor", at(volts, 2*sp.log(4)), 3))
group("I1", ("road minutes", at(road.diff(x), 60)*Q(6, 10)*60, -Q(6, 5)),
      ("link seconds", at(link.diff(x), 30)*Q(3, 10), -Q(1, 5)),
      ("saved fraction", 1-1/Q(101, 100), Q(1, 101)))
group("I2", ("handshake", at(elasticity(link+10), 30), -Q(2, 3)),
      ("waiting", at(elasticity(15+30/x), 1), -Q(2, 3)))
group("I3", ("slope at 2", at(sensor.diff(x), 2), Q(3, 4)),
      ("slope at 6", at(sensor.diff(x), 6), Q(3, 16)),
      ("elasticity at 2", at(elasticity(sensor), 2), Q(1, 2)),
      ("elasticity at 6", at(elasticity(sensor), 6), Q(1, 4)))
group("I4", ("first gap", at(volts, 4)/12, sp.exp(-2)),
      ("second gap", at(8*sp.exp(-x/6), 12)/8, sp.exp(-2)))
group("A1", ("fixed voltage", at(1/x, Q(11, 10)), Q(10, 11)),
      ("fixed current", at((m*x)**2/x, Q(11, 10))/m**2, Q(11, 10)))
group("A2", ("low price", at(gap, Q(9, 10)), Q(1, 90)),
      ("high price", at(gap, Q(11, 10)), Q(1, 110)),
      ("largest gap", at(gap, Q(3, 2)), Q(1, 6)))
Y = L*x/(a+x)
group("A3", ("sensitivity", elasticity(Y), a/(a+x)),
      ("scale", sp.solve(at(elasticity(Y), 4)-Q(1, 4), a)[0], Q(4, 3)),
      ("ceiling", sp.solve(at(Y, 4).subs(a, Q(4, 3))-30, L)[0], 40),
      ("90 percent", at(Y, 12).subs({L: 40, a: Q(4, 3)}), 36))
cool = 30 + 60*2**(-x/5)
group("A4", ("5 min", at(cool, 5), 60), ("10 min", at(cool, 10), 45),
      ("15 min", at(cool, 15), Q(75, 2)), ("volts after 5 s", at(8*2**(-x/5), 5), 4))


def run(ctx):
    for title, checks in SECTIONS:
        ctx.begin_section(title)
        for label, got, want in checks:
            ctx.check(label, got, want)
