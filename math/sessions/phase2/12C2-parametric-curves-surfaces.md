# Session 12C2 — Drawing paths and surfaces

**Phase 2 · Angles, maps and sequences · 90 min**

[← 12C1](12C1-geometric-transformations.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12C3 →](12C3-coordinate-systems-optimization.md)

Two cameras record the same circular track. One vehicle completes a lap in 6 seconds and the other in 3. A drawing of the track alone loses the distinction. What must an equation include to recover the schedule?

*Before you start* · Use vectors from [12A2](12A2-matrices-vectors.md) and transformations from [12C1](12C1-geometric-transformations.md). Calculus appears only in the final extension.

## 1. Put a clock on a segment

A carriage moves from $A=(1,2)$ to $B=(7,5)$ in 3 s. If it moves at constant velocity then at second $s$ the completed fraction is $t=s/3$. Its point is

$$
P(t)=(1-t)A+tB=A+t(B-A)=(1+6t,2+3t),\qquad0\le t\le1.
$$

The endpoints have weights $(1,0)$ and $(0,1)$. At $t=1/2$ we get $(4,3.5)$. Allow every real $t$ to extend the path to a line. Use $t\ge0$ for a ray.

Replace $t$ by $t^2$ on the unit interval. Every original point is still reached, in the same order. At half the scheduled time only a quarter of the segment has been covered. The set of points, their order and the pace are three distinct features of a parametrization.

## 2. Close a path, stretch it, then lift it

A radius-2 circle with centre $(1,-1)$ can be traced by

$$
P(s)=(1+2\cos(\omega s),-1+2\sin(\omega s)).
$$

Use $\omega=\pi/3$ for a 6 s lap and $2\pi/3$ for a 3 s lap. Changing its sign reverses direction. Replacing the second amplitude by 1 gives an ellipse satisfying $(x-1)^2/4+(y+1)^2=1$. The parameter is the angle on the original circle and usually differs from the direction angle on the ellipse.

Lift a circle by adding height proportional to its parameter. The helix $(2\cos t,2\sin t,t/\pi)$ gains 2 units per revolution. The conical spiral $(t\cos t,t\sin t,t)$ for $t\ge0$ satisfies $x^2+y^2=z^2$. In one case the radius stays fixed. In the other it grows with height.

![A constant-radius helix and a conical spiral seen in the same kind of oblique projection]({{graph:12c2-spirals}})

*Check from above.* Dropping $z$ yields a circle and an expanding planar spiral. A top view of the helix hides the gap between successive turns.

## 3. Design a bend using three control points

Route a cable guide from $A=(0,0)$ to $C=(4,0)$ with control point $B=(2,4)$. Interpolate along both control edges at the same fraction $t$. Interpolate once more between the resulting points.

$$
L=(1-t)A+tB,\quad R=(1-t)B+tC,\quad
P=(1-t)L+tR.
$$

Expanding gives the quadratic Bézier curve $P=(1-t)^2A+2t(1-t)B+t^2C=(4t,8t(1-t))$. At $t=1/2$ the points $L=(1,2)$ and $R=(3,2)$ give $P=(2,2)$. The guide is pulled towards $B$ but never reaches it. Its three weights stay nonnegative and sum to 1.

![Two stages of interpolation and the arch traced by a point on a rolling wheel]({{graph:12c2-paths}})

*Left panel.* For four control points $A,B,C,D$, one extra interpolation stage gives $(1-t)^3A+3t(1-t)^2B+3t^2(1-t)C+t^3D$. Moving the two interior handles controls how the curve leaves and approaches its endpoints.

## 4. Combine translation with a turn

A radius-$a$ wheel rolls right without slipping. A mark starts at the road contact. After a clockwise turn through $t$ radians the centre has moved to $(at,a)$. Relative to that centre, the rotated mark has offset $(-a\sin t,-a\cos t)$. Adding the two gives the cycloid

$$
x=a(t-\sin t),\qquad y=a(1-\cos t).
$$

*Right panel.* At $t=\pi$ the mark is at $(a\pi,2a)$. At $2\pi$ it touches the road again at $(2\pi a,0)$. The two motions cancel at each contact and produce a cusp. The curve is a world-coordinate record of a local point on a moving object.

## 5. Two coordinates on a surface

A path needs one independent setting. To describe an entire cylinder we can adjust the angle $u$ and the height $v$ independently. Holding one fixed traces a grid line.

| Surface | Point $P(u,v)$ | Useful domain |
|---|---|---|
| Plane | $O+ua+vb$ for independent directions $a,b$ | All real $u,v$ |
| Cylinder | $(R\cos u,R\sin u,v)$ | $0\le u<2\pi$, height in the desired interval |
| Sphere | $(R\sin v\cos u,R\sin v\sin u,R\cos v)$ | $0\le u<2\pi$, $0\le v\le\pi$ |
| Graph of a function | $(u,v,f(u,v))$ | Allowed inputs of $f$ |

At a sphere's north pole $v=0$, every $u$ describes the same point. A redundant coordinate can occur on a perfectly smooth surface. On the cylinder, the helix from Example 2 is obtained by setting $R=2,u=t,v=t/\pi$.

### Extension after 14A and 16A

For a smooth curve, a small displacement is approximately $P'(t)\Delta t$. Adding its lengths gives $L=\int_a^b\|P'(t)\|\,dt$. For the helix the speed with respect to $t$ is $\sqrt{4+1/\pi^2}$, so one turn has length $\sqrt{16\pi^2+4}$. Unrolling the cylinder gives the same hypotenuse from width $4\pi$ and height 2.

For a surface, differentiating one parameter at a time gives tangent vectors $P_u,P_v$. Their cross product, when nonzero, is a normal. For the cylinder it is $(R\cos u,R\sin u,0)$, pointing outward for $R>0$. Reversing the order gives the opposite direction. [17B](17B-arc-length-improper.md) and [25C](25C-vector-calculus-theorems.md) develop these measurements.

## What we just did

Choose the independent controls, write each coordinate in terms of them and limit the domain. Test endpoints, a middle point and a full cycle when present. Elimination can identify the shape, but often erases direction, timing and repeated visits.

## Basic drills

**B1.** Find the midpoint between $(2,-1)$ and $(6,5)$.

<details>
<summary>Hint</summary>

Give both points equal weights.

</details>

[Worked solution](solutions/12C2-solutions.md#b1)

**B2.** For $P(t)=(2+3t,1-t)$ on $0\le t\le2$, find both endpoints.

<details>
<summary>Hint</summary>

Use the stated interval.

</details>

[Worked solution](solutions/12C2-solutions.md#b2)

**B3.** Find the lap time and direction of $(\cos(4s),-\sin(4s))$.

<details>
<summary>Hint</summary>

Inspect the motion just after the rightmost point.

</details>

[Worked solution](solutions/12C2-solutions.md#b3)

**B4.** Find the pitch of $(\cos t,\sin t,3t)$, meaning the height gained per turn.

<details>
<summary>Hint</summary>

Advance the parameter by $2\pi$.

</details>

[Worked solution](solutions/12C2-solutions.md#b4)

## Intermediate drills

**I1.** Eliminate $t$ from $(3\cos t,2\sin t)$ for $0\le t\le\pi$. What restriction must be retained?

<details>
<summary>Hint</summary>

Determine the sign of the second coordinate.

</details>

[Worked solution](solutions/12C2-solutions.md#i1)

**I2.** Find the halfway point of the quadratic Bézier curve with $A=(0,0),B=(2,6),C=(8,0)$.

<details>
<summary>Hint</summary>

Use weights $1/4,1/2,1/4$.

</details>

[Worked solution](solutions/12C2-solutions.md#i2)

**I3.** For a wheel of radius 2 find the cycloid point at $t=\pi/2$ and the next road contact after the start.

<details>
<summary>Hint</summary>

Use the translated centre and rotated offset.

</details>

[Worked solution](solutions/12C2-solutions.md#i3)

**I4.** On a sphere of radius 4 set $v=\pi/3$. What curve remains as $u$ varies?

<details>
<summary>Hint</summary>

Compute its constant height and horizontal radius.

</details>

[Worked solution](solutions/12C2-solutions.md#i4)

## Advanced drills

**A1.** A segment uses $P=A+t^3(B-A)$ on $[0,1]$. When has half the distance been covered, assuming $A\ne B$?

<details>
<summary>Hint</summary>

The completed fraction is $t^3$.

</details>

[Worked solution](solutions/12C2-solutions.md#a1)

**A2.** Prove that an affine map commutes with the quadratic Bézier construction.

<details>
<summary>Hint</summary>

Check how many copies of the translation appear.

</details>

[Worked solution](solutions/12C2-solutions.md#a2)

**A3.** Find the length of one turn of $(3\cos t,3\sin t,2t)$ without calculus.

<details>
<summary>Hint</summary>

Unroll its cylinder into a rectangle.

</details>

[Worked solution](solutions/12C2-solutions.md#a3)

**A4.** Find a normal to $P(u,v)=(u+v,2u,v)$ without differentiation. What happens if the two direction vectors are exchanged?

<details>
<summary>Hint</summary>

Read the coefficients of $u$ and $v$ as vectors.

</details>

[Worked solution](solutions/12C2-solutions.md#a4)

## Vocabulary

- **Parametrization** · a rule assigning a point to each allowed setting of one or more parameters.
- **Pitch** · axial advance per complete turn.
- **Control polygon** · the joined control points used to construct a curve.
- **Surface normal** · a nonzero vector perpendicular to the surface's tangent plane.

[← 12C1](12C1-geometric-transformations.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12C3 →](12C3-coordinate-systems-optimization.md)
