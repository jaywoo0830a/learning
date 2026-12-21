# Solutions — 19E — Reading a system in the phase plane

[Return to the chapter](../19E-linear-systems-phase-portraits.md)

## Basic drills

### B1

> For $\dot x=y$, $\dot y=-9x-2y$, evaluate the state velocity at $(1,-1)$ and describe its direction.

The rates are $(-1,-9+2)=(-1,-7)$. The point moves left and down.

### B2

> Two equal rooms in Example 1 start at 12 and 4. Find their limiting concentrations and their initial rates.

The sum is 16 and the limiting gap is zero. Both tend to 8 mg per cubic metre. The initial rates are $-4$ and $+4$ concentration units per minute.

### B3

> Classify the origin for $\dot x=-3x$, $\dot y=2y$. Which starts approach it?

$x=x_0e^{-3t}$ and $y=y_0e^{2t}$. This is a saddle. Convergence requires $y_0=0$.

### B4

> Convert $x'''+2x''-x'+3x=0$ to a first-order system. How many initial readings are needed?

With $u=x$, $v=x'$ and $w=x''$, the rates are $u'=v$, $v'=w$, $w'=-3u+v-2w$. Three starting values are needed.

## Intermediate drills

### I1

> For $A=\begin{pmatrix}-3&1\\1&-3\end{pmatrix}$ solve $\dot X=AX$ from $(2,0)$.

The eigenvalues along these vectors are $-2$ and $-4$. The initial state is their sum, so $x=e^{-2t}+e^{-4t}$ and $y=e^{-2t}-e^{-4t}$. The slow direction is $(1,1)$.

### I2

> For $A=\begin{pmatrix}1&-3\\3&1\end{pmatrix}$ classify the origin, determine rotation and give the trajectory from $(1,0)$.

The roots are $1\pm3i$. The initial velocity $(1,3)$ points upward and right, giving a counterclockwise outward spiral. The solution is $e^t(\cos(3t),\sin(3t))$.

### I3

> Solve $\dot x=-2x+y$, $\dot y=-2y$ from $(0,3)$. When does $x$ attain its maximum for $t\ge0$?

$y=3e^{-2t}$ and $(e^{2t}x)'=3$, giving $x=3te^{-2t}$. Its derivative is $3e^{-2t}(1-2t)$, so the maximum is $3/(2e)$ at $t=1/2$.

### I4

> For the coupled masses in Example 5 start from $(x_1,x_2)=(2,-2)$ at rest. Find both positions and the period.

$s=0$ throughout, and $d=4\cos(\sqrt3 t)$. Thus $x_1=2\cos(\sqrt3 t)$ and $x_2=-x_1$. The period is $2\pi/\sqrt3$.

## Advanced drills

### A1

> Two well-mixed rooms have volumes 100 and 200 cubic metres and exchange 10 cubic metres per minute in each direction. Initial concentrations are 9 and 0 mg per cubic metre. Find the common limit and time scale of the gap.

The initial mass is 900 mg, so the common limit is $900/300=3$ mg per cubic metre. With $d=x-y$, the rates are $-0.1d$ and $0.05d$ per minute. Thus $d'=-0.15d$, with time scale $20/3$ min.

### A2

> Classify the origin as $a$ varies in $\dot x=y$, $\dot y=-4x-ay$. Include the transitions.

$T=-a$ and $T^2-4D=a^2-16$. For $a>4$ the origin is a stable node, for $0<a<4$ an inward spiral and for $a=0$ a centre. For $-4<a<0$ it is an outward spiral and for $a<-4$ an unstable node. At $a=\pm4$ a repeated root $-a/2$ has one eigenvector. The node attracts at 4 and repels at $-4$.

### A3

> Consider $\dot x=-y-x(x^2+y^2)$ and $\dot y=x-y(x^2+y^2)$. Why does the linear prediction miss the long-run motion?

The linearization at zero gives pure rotation. But $R'=2x\dot x+2y\dot y=-2R^2$, so $R(t)=R(0)/(1+2R(0)t)$ for positive initial radius squared. The origin attracts despite the purely imaginary linear eigenvalues.

### A4

> A reversible reaction converts species A to B at rate $2a$ and B to A at rate $b$, with concentrations initially $(a,b)=(6,0)$. Derive the system and solve using a conserved quantity. What would separate measurements of only $a+b$ reveal about the rates?

$a'=-2a+b$ and $b'=2a-b$, so $a+b=6$. Substitute $b=6-a$ to get $a'=6-3a$. Thus $a=2+4e^{-3t}$ and $b=4-4e^{-3t}$. The total alone is constant for every pair of conversion coefficients. It cannot identify either rate.
