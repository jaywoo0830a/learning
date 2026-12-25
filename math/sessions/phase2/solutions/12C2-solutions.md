# Solutions — 12C2 — Drawing paths and surfaces

[Return to the chapter](../12C2-parametric-curves-surfaces.md)

## Basic drills

### B1

> Find the midpoint between $(2,-1)$ and $(6,5)$.

The two averages give $(4,2)$.

### B2

> For $P(t)=(2+3t,1-t)$ on $0\le t\le2$, find both endpoints.

$P(0)=(2,1)$ and $P(2)=(8,-1)$.

### B3

> Find the lap time and direction of $(\cos(4s),-\sin(4s))$.

The point initially moves down, hence clockwise. The period is $2\pi/4=\pi/2$.

### B4

> Find the pitch of $(\cos t,\sin t,3t)$, meaning the height gained per turn.

The height gain is $3(2\pi)=6\pi$.

## Intermediate drills

### I1

> Eliminate $t$ from $(3\cos t,2\sin t)$ for $0\le t\le\pi$. What restriction must be retained?

The equation is $x^2/9+y^2/4=1$ with $y\ge0$. Only the upper half is traced, from right to left.

### I2

> Find the halfway point of the quadratic Bézier curve with $A=(0,0),B=(2,6),C=(8,0)$.

The sum is $(0,0)+(1,3)+(2,0)=(3,3)$.

### I3

> For a wheel of radius 2 find the cycloid point at $t=\pi/2$ and the next road contact after the start.

The point is $(\pi-2,2)$. At $2\pi$ the next contact is $(4\pi,0)$.

### I4

> On a sphere of radius 4 set $v=\pi/3$. What curve remains as $u$ varies?

The height is $4\cos(\pi/3)=2$ and the radius is $4\sin(\pi/3)=2\sqrt3$. This is a horizontal circle.

## Advanced drills

### A1

> A segment uses $P=A+t^3(B-A)$ on $[0,1]$. When has half the distance been covered, assuming $A\ne B$?

Solve $t^3=1/2$, giving $t=2^{-1/3}$. At half the time only one eighth of the distance has been covered.

### A2

> Prove that an affine map commutes with the quadratic Bézier construction.

For weights $w_j$ summing to 1, $\sum w_j(AP_j+b)=A\sum w_jP_j+b$. The quadratic weights sum to $(1-t+t)^2=1$, so mapping the control points gives the mapped curve.

### A3

> Find the length of one turn of $(3\cos t,3\sin t,2t)$ without calculus.

The circumference is $6\pi$ and the gain in height is $4\pi$. The straight diagonal has length $\sqrt{36\pi^2+16\pi^2}=2\pi\sqrt{13}$.

### A4

> Find a normal to $P(u,v)=(u+v,2u,v)$ without differentiation. What happens if the two direction vectors are exchanged?

$(1,2,0)\times(1,0,1)=(2,-1,-2)$. Both dot products vanish. Reversal gives the negative normal to the same plane.
