"""First-order residuals and initial values in 19B."""
import sympy as sp


def run(ctx):
    t = sp.Symbol('t', real=True)
    check = ctx.check
    ctx.begin_section('Differential equations')
    logistic = 100/(1+9*sp.exp(-2*t/5))
    check('limited growth', logistic.diff(t), 2*logistic*(1-logistic/100)/5)
    check('halfway', logistic.subs(t, 5*sp.log(9)/2), 50)
    ramp = 2*t-2+2*sp.exp(-t)
    check('ramp', ramp.diff(t)+ramp, 2*t)
    v = 100+2*t
    c = 2*(1-(100/v)**sp.Rational(5, 2))
    check('growing tank', (v*c).diff(t), 10-3*c)
    check('tank start', c.subs(t, 0), 0)
    check('rim mass in tenths', sp.floor((v*c).subs(t, 20)*10+sp.Rational(1, 2)), 1593)
    y = 2/(1-2*t)
    check('pole model', y.diff(t), y**2)
    ctx.begin_section('Drills')
    check('B1 half', 5*sp.exp(-sp.log(2)), sp.Rational(5, 2))
    check('B2 roots', sp.solve(t*(4-t), t), [0, 4])
    check('B3 product', (t**2).diff(t)/t**2, 2/t)
    check('B4 target', 6+3*sp.exp(-sp.log(3)), 7)
    y = sp.tan(t**2+sp.pi/4)
    check('I1 tangent', y.diff(t), 2*t*(1+y**2))
    y = 2*t-1+4*sp.exp(-2*t)
    check('I2 residual', y.diff(t)+2*y, 4*t)
    check('I3 count', 200/(1+4*sp.exp(-2*sp.log(4))), 160)
    check('I4 switch', 4*(1-sp.exp(-2))*sp.exp(-1), 4*(sp.exp(-1)-sp.exp(-3)))
    m = 30*((60-2*t)/60)**2
    check('A1 draining', m.diff(t), -4*m/(60-2*t))
    y = t**2/4+3/(4*t**2)
    check('A2 singular coefficient', t*y.diff(t)+2*y, t**2)
    y = -2/(1+2*t)
    check('A3 negative branch', y.diff(t), y**2)
    check('A4 deposit ratio', sp.integrate(sp.exp(t-2), (t, 1, 2))/sp.integrate(sp.exp(t-2), (t, 0, 1)), sp.E)
