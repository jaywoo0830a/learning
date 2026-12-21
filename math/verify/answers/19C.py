"""Check substitutions in the original variables, including exceptional branches."""
import sympy as sp


def run(ctx):
    x = sp.Symbol('x', positive=True)
    y, c = sp.symbols('y c', real=True)
    check = ctx.check
    ctx.begin_section('Transformations')
    u = x*(2+sp.log(x))
    check('ray', u.diff(x), 1+u/x)
    u = 2/(1+sp.exp(-2*x))
    check('crowding', u.diff(x), 2*u-u**2)
    H = x*x*y + 3*x + y*y
    check('potential', [H.diff(x), H.diff(y)], [2*x*y+3, x**2+2*y])
    check('integrating factor', [(x*x*y).diff(x), (x*x*y).diff(y)], [x*2*y, x*x])
    u = (sp.exp(-2*x)-1)/(sp.exp(-2*x)+1)
    check('Riccati', u.diff(x), u**2-1)
    for f in [c*x-c**2, x*x/4]:
        check('Clairaut '+str(f), f, x*f.diff(x)-f.diff(x)**2)
    ctx.begin_section('Drills')
    u = x*(2+3*sp.log(x))
    check('B1 ratio', u.diff(x), 3+u/x)
    check('B2 reciprocal square', (y**-2).diff(y)*(y**3-y), 2*y**-2-2)
    H = x**2+x*y+2*y*y
    check('B3 gradient', [H.diff(x), H.diff(y)], [2*x+y, x+4*y])
    check('B4 perpendicular', 4*3-3*4, 0)
    u = x/(1-sp.log(x))
    check('I1 ratio', u.diff(x), u/x+(u/x)**2)
    u = sp.exp(-x)/(1-x)
    check('I2 Bernoulli', u.diff(x)+u, sp.exp(x)*u**2)
    H = x**3+2*x*y+y*y
    check('I3 contour', H.subs({x: 1, y: 2}), 9)
    check('I3 slope', (-H.diff(x)/H.diff(y)).subs({x: 1, y: 2}), -sp.Rational(7, 6))
    check('I4 tangents', (2*y/x)*(-x/(2*y)), -1)
    u = 8/x**3
    check('A1 integrating factor', 3*u+x*u.diff(x), 0)
    u = x+1/(1-x)
    check('A2 known solution', u.diff(x), 1+(u-x)**2)
    u = x**2/8
    check('A3 envelope', u, x*u.diff(x)-2*u.diff(x)**2)
    delta = x**2/4-(x-1)
    check('A4 joined slopes', [delta.subs(x, 2), delta.diff(x).subs(x, 2)], [0, 0])
