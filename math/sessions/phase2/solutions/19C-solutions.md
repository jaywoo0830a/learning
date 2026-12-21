# Solutions — 19C — Changing variables and finding invariants

[Return to the chapter](../19C-advanced-first-order.md)

## Basic drills

### B1

> Solve $y'=3+y/x$ for $x>0$ with $y(1)=2$.

$u+xu'=3+u$ gives $u=3\ln x+C$. At 1, $u=2$, so $y=x(2+3\ln x)$.

### B2

> For $y'+y=y^3$ on a positive branch, write the transformed linear equation. Is zero also a solution?

$z'=-2y^{-3}(y^3-y)=-2+2z$. Thus $z'-2z=-2$. Substitution into the original equation confirms $y=0$ separately.

### B3

> Check whether $(2x+y)\,dx+(x+4y)\,dy=0$ is exact. Find a potential.

Both equal 1. Integrating the first coefficient gives $x^2+xy+g(y)$. Matching the second gives $g'=4y$, so take $H=x^2+xy+2y^2$.

### B4

> A contour has tangent slope $-3/4$. Find a perpendicular slope and verify with vectors.

The vector $(4,-3)$ is perpendicular to $(3,4)$ because $12-12=0$. The required slope is $4/3$.

## Intermediate drills

### I1

> Solve $y'=y/x+(y/x)^2$ through $(1,1)$ on its maximal positive interval. Recover any constant-ratio solution lost by division.

$-1/u=\ln x-1$ gives $y=x/(1-\ln x)$ on $(0,e)$. The divided factor vanishes when $u=0$, giving the additional solution $y=0$.

### I2

> Solve $y'+y=e^t y^2$, $y(0)=1$, and find the first positive singularity.

Multiplication by $e^{-t}$ gives $(e^{-t}z)'=-1$. Hence $z=e^t(1-t)$ and $y=e^{-t}/(1-t)$ for $t<1$. The first pole is at 1.

### I3

> Find the contour through $(1,2)$ for $(3x^2+2y)\,dx+(2x+2y)\,dy=0$. Find its slope there.

The potential is $H=x^3+2xy+y^2$. At $(1,2)$ it equals 9. The slope there is $-H_x/H_y=-7/6$.

### I4

> Find the orthogonal trajectories of $y=Cx^2$ on $x>0$.

A perpendicular path satisfies $2y\,dy=-x\,dx$, giving $x^2+2y^2=K$. The implicit curves have vertical tangents where $y=0$, consistent with the horizontal family member there.

## Advanced drills

### A1

> For $3y\,dx+x\,dy=0$ on $x>0$, find an integrating factor depending on $x$ and the solution through $(2,1)$.

The quotient is $2/x$, so $\mu=x^2$. The result is $d(x^3y)=0$. The initial point gives $x^3y=8$, or $y=8/x^3$.

### A2

> For $y'=1+(y-t)^2$, verify $y_p=t$ and use it to solve $y(0)=1$. When does the solution fail?

The path $t$ has derivative 1, matching the right side. The other branch gives $1-u'/u^2=1+1/u^2$, so $u'=-1$. With $u(0)=1$, $y=t+1/(1-t)$ on $(-\infty,1)$.

### A3

> Find the line family and envelope of $y=xp-2p^2$, $p=y'$. Which line touches it at $x=4$?

$(x-4p)p'=0$. Constant slopes give $y=cx-2c^2$. With $p=x/4$ the envelope is $y=x^2/8$. At 4 the slope is 1, so $y=x-2$ touches at $(4,2)$.

### A4

> Find two different differentiable solutions of $y=xp-p^2$ with $y(2)=1$ and $y'(2)=1$. Join them to obtain a third solution.

The line $y=x-1$ and the parabola $y=x^2/4$ have the given value and slope. Use the line for $x\le2$ and the parabola for $x>2$. The pieces and derivatives agree at 2. The joined curve satisfies the original first-order relation there, though its second derivative jumps.
