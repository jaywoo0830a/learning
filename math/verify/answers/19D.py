"""Oscillator residuals, energy and refinement table."""
import sympy as sp


def run(ctx):
    t, h, x, v = sp.symbols('t h x v', real=True)
    Q = sp.Rational
    check = ctx.check
    ctx.begin_section('Free and forced motion')
    w = sp.sqrt(3)
    for b, u in [
        (2, sp.exp(-t)*(sp.cos(w*t)+sp.sin(w*t)/w)),
        (4, (1+2*t)*sp.exp(-2*t)),
        (5, (4*sp.exp(-t)-sp.exp(-4*t))/3),
    ]:
        check('damping '+str(b), u.diff(t, 2)+b*u.diff(t)+4*u, 0)
        check('release '+str(b), [u.subs(t, 0), u.diff(t).subs(t, 0)], [1, 0])
    for freq, u in [(0, (1-sp.cos(2*t))/4), (1, (sp.cos(t)-sp.cos(2*t))/3), (2, t*sp.sin(2*t)/4)]:
        check('forcing '+str(freq), u.diff(t, 2)+4*u, sp.cos(freq*t))
    ctx.begin_section('Step refinement, rounded to six places')
    for n, row in [(2, [250000, 117879, 390625, 22746]),
                   (4, [316406, 51473, 372529, 4650]),
                   (8, [343609, 24271, 368933, 1054])]:
        step = Q(1, n)
        euler = (1-step)**n
        heun = (1-step+step**2/2)**n
        values = [euler, sp.exp(-1)-euler, heun, heun-sp.exp(-1)]
        check(str(n)+' steps', [sp.floor(10**6*z+Q(1, 2)) for z in values], row)
    ctx.begin_section('Drills')
    check('B1 velocity', (3*sp.cos(2*t)-2*sp.sin(2*t)).diff(t).subs(t, 0), -4)
    check('B2 roots', (x+3)**2, x*x+6*x+9)
    check('B3 frequency', sp.sqrt(Q(18, 2)), 3)
    check('B4 step', 2-2*Q(1, 10), Q(9, 5))
    for name, u, b, k, force in [
        ('I1', sp.exp(-t)-sp.exp(-4*t), 5, 4, 0),
        ('I2', sp.exp(-t)*(sp.cos(2*t)+sp.sin(2*t)/2), 2, 5, 0),
        ('I3', 2-2*sp.cos(2*t), 0, 4, 8),
        ('A1', t*sp.sin(3*t), 0, 9, 6*sp.cos(3*t)),
    ]:
        check(name+' residual', u.diff(t, 2)+b*u.diff(t)+k*u, force)
    check('I4 Heun', 2+Q(1, 20)*(-2-Q(17, 10)), Q(1815, 1000))
    check('A2 factors', [1-8*Q(i, 10) for i in range(1, 4)], [Q(1, 5), -Q(3, 5), -Q(7, 5)])
    def energy(a, b):
        return 2*a*a+b*b/2
    check('Euler drift', energy(x+h*v, v-4*h*x), (1+4*h*h)*energy(x, v))
    check('A3 Heun drift', energy((1-2*h*h)*x+h*v, (1-2*h*h)*v-4*h*x), (1+4*h**4)*energy(x, v))
    off = (1-sp.cos(2*t))/4
    check('A4 pulse', [off.subs(t, sp.pi/2), off.diff(t).subs(t, sp.pi/2)], [Q(1, 2), 0])
