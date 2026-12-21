"""Balance laws, calibration and boundaries in 19A."""
import sympy as sp


def run(ctx):
    t, p = sp.symbols('t p', real=True)
    check = ctx.check
    ctx.begin_section('Balances')
    for title, level, initial, tau in [
        ('energy', 6, 0, 1), ('cup', 20, 80, 10), ('mixing', 200, 0, 20), ('coil', 4, 0, 2),
    ]:
        y = level + (initial-level)*sp.exp(-t/tau)
        check(title + ' rate', y.diff(t), (level-y)/tau)
        check(title + ' start', y.subs(t, 0), initial)
    rate = sp.Rational(2, 5)*p*(1-p/100)
    check('maximum growth', rate.subs(p, 50), 10)
    check('harvest roots', sp.solve(rate-sp.Rational(64, 10), p), [20, 80])
    check('emptying', ((2-t/2)**2).diff(t), -(2-t/2))
    ctx.begin_section('Drills')
    check('B1 rate', 8-sp.Rational(20, 4), 3)
    check('B2 cooling', -4*sp.Rational(35-25, 65-25), -1)
    check('B3 balance', 2*3-2*sp.Rational(150, 50), 0)
    check('B4 initial reading', (4+3*sp.exp(-t)).subs(t, 0), 7)
    check('I1 coil', (5*(1-sp.exp(-t/2))).subs(t, 2), 5*(1-1/sp.E))
    check('I2 growth factor', sp.exp(2*sp.log(sp.Rational(5, 4))/2), sp.Rational(5, 4))
    check('I3 maximum', (sp.Rational(3, 10)*p*(1-p/60)).subs(p, 30), sp.Rational(9, 2))
    check('I4 field slopes', [1-y for y in range(3)], [1, 0, -1])
    check('A1 calibration', [6-sp.Rational(value, 2) for value in (2, 10, 12)], [5, 1, 0])
    check('A2 roots', sp.solve(rate-sp.Rational(96, 10), p), [40, 60])
    check('A3 before emptying', ((3-t)**2).diff(t), -2*(3-t))
    check('A4 capacity', (100+2*t).subs(t, 20), 140)
