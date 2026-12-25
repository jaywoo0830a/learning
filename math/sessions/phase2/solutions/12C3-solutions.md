# Solutions — 12C3 — Choosing coordinates and finding nearest points

[Return to the chapter](../12C3-coordinate-systems-optimization.md)

## Basic drills

### B1

> Find polar coordinates of $(-3,3)$ using $r\ge0$ and $0\le\theta<2\pi$.

The radius is $3\sqrt2$ and the angle is $3\pi/4$.

### B2

> Convert $(r,\theta,z)=(4,\pi/6,-2)$ to Cartesian coordinates.

The result is $(2\sqrt3,2,-2)$.

### B3

> Find the distance between $(1,-2,3)$ and $(3,1,-3)$.

The difference is $(2,3,-6)$ and the distance is $\sqrt{4+9+36}=7$.

### B4

> For $x^2+y^2+z^2=25$ find $\rho$ and describe the range of $\phi$.

The radius is 5. The polar angle ranges from 0 to $\pi$ inclusive.

## Intermediate drills

### I1

> A ray starts at $(0,0,1)$ in direction $(1,2,1)$. Does it hit $z=0$? Where does its line meet that plane?

$1+t=0$ gives $t=-1$. The line meets $(-1,-2,0)$ behind the start, so the ray misses.

### I2

> Project $(1,4)$ onto the line through $(0,0)$ and $(2,1)$. Is the foot on the segment?

$t=(2+4)/5=6/5$. The foot $(12/5,6/5)$ lies beyond the segment. Its nearest allowed point is $(2,1)$.

### I3

> For the triangle of Example 5 classify $(3,3/2)$ by its weights.

The weights are $(0,1/2,1/2)$. The point is the midpoint of the side joining $B,C$.

### I4

> A point has spherical coordinates $(10,\pi/2,\pi/3)$ in this chapter's order. Find its Cartesian coordinates and elevation.

$z=5$ and $r=5\sqrt3$, so the point is $(0,5\sqrt3,5)$. Elevation is $\pi/6$.

## Advanced drills

### A1

> Find the distance between $(s,s,0)$ and $(1+t,-t,4)$ as infinite lines.

$(1,1,0)\times(1,-1,0)=(0,0,-2)$. The absolute dot product with $(1,0,4)$ is 8. Dividing by 2 gives 4.

### A2

> Find the maximum of $2x+4y$ on the triangle in Example 5 and all points attaining it.

Scores at $A,B,C$ are $0,12,12$. The maximum 12 occurs on the whole edge joining $B$ and $C$, exactly where the weight on $A$ is zero.

### A3

> Find the nearest point of $2x-y+2z=9$ to the origin.

Write $P=t(2,-1,2)$. Then $9t=9$ gives $P=(2,-1,2)$ at distance 3.

### A4

> In the road problem restrict the stop to $4\le x\le6$. Find the minimizing stop and length.

The sum $\sqrt{(x-1)^2+4}+\sqrt{(x-7)^2+16}$ is convex by the triangle inequality applied to weighted averages of displacement vectors. It increases to the right of its unique minimum at 3. The allowed minimum is at $(4,0)$ with length $\sqrt{13}+5$.
