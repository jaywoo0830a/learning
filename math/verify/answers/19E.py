"""Conservation, modes, phase portraits and nonlinear stability."""
import sympy as sp


def run(ctx):
    t, h, x, y, a = sp.symbols('t h x y a', real=True)
    M = sp.Matrix
    check = ctx.check
    ctx.begin_section('Models')
    def system(name, matrix, state, initial):
        check(name+' rates', list(state.diff(t)-matrix*state), [0, 0])
        check(name+' start', list(state.subs(t, 0)), initial)
    system('exchange', M([[-1, 1], [1, -1]])/2, M([5+3*sp.exp(-t), 5-3*sp.exp(-t)]), [8, 2])
    system('modes', M([[-2, 1], [2, -3]]), 2*sp.exp(-t)*M([1, 1])+sp.exp(-4*t)*M([1, -2]), [3, 0])
    step = M([[1-4*h*h, h], [-4*h, 1]])
    check('discrete invariants', [step.det(), step.trace()], [1, 2-4*h*h])
    X = M([sp.cos(t)+sp.cos(sp.sqrt(3)*t), sp.cos(t)-sp.cos(sp.sqrt(3)*t)])/2
    check('coupled acceleration', list(X.diff(t, 2)-M([[-2, 1], [1, -2]])*X), [0, 0])
    H = x-sp.log(x)+y-sp.log(y)
    check('predator and prey', H.diff(x)*x*(1-y)+H.diff(y)*y*(x-1), 0)
    check('data gap in hundredths', sp.floor(100*6*sp.Rational(22, 60)**2+sp.Rational(1, 2)), 81)
    ctx.begin_section('Drills')
    check('B1 velocity', list(M([[0, 1], [-9, -2]])*M([1, -1])), [-1, -7])
    check('B2 exchange', list(M([[-1, 1], [1, -1]])*M([12, 4])/2), [-4, 4])
    check('B3 saddle determinant', sp.diag(-3, 2).det(), -6)
    check('B4 last rate', (M([[0, 1, 0], [0, 0, 1], [-3, 1, -2]])*M([x, y, a]))[2], -3*x+y-2*a)
    system('I1', M([[-3, 1], [1, -3]]), M([sp.exp(-2*t)+sp.exp(-4*t), sp.exp(-2*t)-sp.exp(-4*t)]), [2, 0])
    system('I2', M([[1, -3], [3, 1]]), sp.exp(t)*M([sp.cos(3*t), sp.sin(3*t)]), [1, 0])
    system('I3', M([[-2, 1], [0, -2]]), sp.exp(-2*t)*M([3*t, 3]), [0, 3])
    check('I4 opposite mode', list(M([[-2, 1], [1, -2]])*M([2, -2])), [-6, 6])
    check('A1 gap scale', 1/(sp.Rational(10, 100)+sp.Rational(10, 200)), sp.Rational(20, 3))
    A = M([[0, 1], [-4, -a]])
    check('A2 boundaries', sp.solve(A.trace()**2-4*A.det(), a), [-4, 4])
    R = x*x+y*y
    check('A3 squared radius', 2*x*(-y-x*R)+2*y*(x-y*R), -2*R**2)
    system('A4', M([[-2, 1], [2, -1]]), M([2+4*sp.exp(-3*t), 4-4*sp.exp(-3*t)]), [6, 0])
