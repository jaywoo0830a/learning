# Session 12C3 — Choosing coordinates and finding nearest points

**Phase 2 · Angles, maps and sequences · 90 min**

[← 12C2](12C2-parametric-curves-surfaces.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12D →](12D-sampling-and-rotation.md)

A tracking station reports an object at $(3,4,12)$ m. A map operator wants its bearing, a radar operator wants its range, and a planner wants the shortest route to a permitted corridor. All three begin with the same point. Each task suggests a different representation.

*Before you start* · Use projections from [12A2](12A2-matrices-vectors.md) and the line and surface descriptions in [12C2](12C2-parametric-curves-surfaces.md).

## 1. Which distance is the instrument measuring?

The horizontal distance is $\sqrt{3^2+4^2}=5$ m. The straight distance to the station is $\sqrt{5^2+12^2}=13$ m. A general distance between points $A,B$ is $\|B-A\|$. In two dimensions this gives the square root of two squared differences and in three dimensions it uses three.

Use azimuth $\theta$ measured counterclockwise from the positive $x$-axis in the horizontal plane, and polar angle $\phi$ measured **down from the positive vertical axis**. Write $r$ for horizontal distance and $\rho$ for spatial distance.

| Coordinates | Values for the tracker | Reconstruction |
|---|---|---|
| Horizontal polar $(r,\theta)$ | $(5,\arctan(4/3))$ | $x=r\cos\theta$, $y=r\sin\theta$ |
| Cylindrical $(r,\theta,z)$ | $(5,\arctan(4/3),12)$ | Keep the same horizontal pair and append $z$ |
| Spherical $(\rho,\theta,\phi)$ | $(13,\arctan(4/3),\arccos(12/13))$ | $r=\rho\sin\phi$, $z=\rho\cos\phi$, then use polar coordinates |

![Horizontal bearing and the vertical section showing range and height]({{graph:12c3-range}})

*Use one shared length.* The hypotenuse of the left triangle is the base of the right triangle. If the instrument uses elevation above the horizon, its angle is $\pi/2-\phi$. For any quadrant use the signs of both $x,y$ to choose $\theta$, as in the two-argument function $\operatorname{atan2}(y,x)$. On the vertical axis azimuth is undetermined.

For a cylindrical shaft $x^2+y^2\le9$ the wall condition is simply $r\le3$ for the interior including the wall. For a spherical detection volume $x^2+y^2+z^2\le169$ the condition is $\rho\le13$. Pick the system that makes the relevant boundary constant.

## 2. A sight line meets a wall

A ray starts at $A=(1,0,2)$ in direction $d=(2,1,-1)$. The wall lies in $2x+y+z=12$. Along the ray the left side is $2(1+2t)+t+2-t=4+4t$. The intersection occurs at $t=2$, hence $(5,2,0)$.

For $n\cdot X=c$ and $X=A+td$, solve

$$
t=\frac{c-n\cdot A}{n\cdot d}.
$$

If the denominator vanishes, the direction is parallel to the plane. Test the starting point to distinguish an entire line in the plane from a miss. If the answer is negative, the infinite line hits behind the ray's origin. A finite wall also needs a check against its edges.

The perpendicular distance to the plane is $|n\cdot A-c|/\|n\|$. Here it is $8/\sqrt6$ m, shorter than the distance $2\sqrt6$ m travelled along the chosen ray.

## 3. The nearest point may be forbidden

A straight corridor runs from $A=(1,1)$ to $B=(5,3)$. For a target $P=(6,6)$ let $d=B-A=(4,2)$. The foot on the infinite line occurs when $P-(A+td)$ is perpendicular to $d$.

$$
t_*=\frac{(P-A)\cdot d}{d\cdot d}=\frac{30}{20}=1.5.
$$

The foot $(7,4)$ lies beyond $B$. For the segment the permitted range is $[0,1]$. The nearest point is $B$, at distance $\sqrt{10}$. The line distance $\sqrt5$ is unattainable on the corridor.

![The free perpendicular foot falls beyond the segment and the squared distance is minimized at the permitted endpoint]({{graph:12c3-nearest}})

*Read the right panel.* Expanding the squared distance gives $D^2=20(t-1.5)^2+5$. Moving away from 1.5 in either direction increases the cost. Restricting the interval therefore amounts to replacing the free parameter by the closest allowed value. If $A=B$, the segment is a single point and the formula would divide by zero.

For a full line in space with nonzero direction $d$ the distance is also $\|(P-A)\times d\|/\|d\|$. The numerator is the parallelogram area and the denominator its base.

## 4. Two routes in space that never meet

A pipe follows $(s,0,0)$ and another follows $(0,t,3)$. Their projections cross in the floor plan, but the actual routes remain at least 3 units apart. Their directions have cross product $(0,0,1)$, a common normal.

For lines through $A,B$ with nonparallel directions $u,v$, every connector has form $B-A+tv-su$. Its component along $u\times v$ is independent of $s,t$. Choosing the connector perpendicular to both directions leaves exactly that component. The distance is

$$
\frac{|(B-A)\cdot(u\times v)|}{\|u\times v\|}.
$$

For parallel directions use the point-to-line distance instead. For finite pipes check that the feet lie on the segments. A zero line distance does not force finite pipes to meet.

## 5. Is a location inside the allowed triangle?

Three stations are at $A=(0,0), B=(6,0), C=(0,3)$. A location is represented by $P=\alpha A+\beta B+\gamma C$ with $\alpha+\beta+\gamma=1$. For $P=(2,1)$, matching coordinates gives $\beta=2/6$, $\gamma=1/3$, so $\alpha=1/3$. The point is the centroid.

For a nondegenerate triangle, all three weights nonnegative means inside or on the boundary. A zero weight places a point on the opposite side when the others are nonnegative. At $(5,2)$ the weight on $A$ is $1-5/6-2/3=-1/2$. That point is outside.

The convex hull of a finite set consists of all weighted averages with nonnegative weights summing to 1. Adding $(2,1)$ to the three stations leaves their hull unchanged. Adding $(5,2)$ expands it. Any linear score on a weighted average is the same weighted average of the vertex scores. Therefore a maximum over the hull occurs at a vertex, possibly along an entire edge as well.

### A shortest path with a required stop

Walk from $(1,2)$ to $(7,4)$, touching the horizontal road $y=0$ somewhere. Reflect the destination to $(7,-4)$. Every road point has the same distance to the two destinations. The shortest broken path becomes a straight segment to the reflected point. It meets the road one third of the way along, at $(3,0)$. The total minimum is $6\sqrt2$. If only part of the road is available, check this point against the allowed interval.

## What we just did

Choose coordinates aligned with the measurement, solve the unconstrained geometry, then impose the actual domain. A ray, a segment and an infinite line can share an equation and still give different answers. Test the degenerate case before dividing.

## Basic drills

**B1.** Find polar coordinates of $(-3,3)$ using $r\ge0$ and $0\le\theta<2\pi$.

<details>
<summary>Hint</summary>

The point is in quadrant II.

</details>

[Worked solution](solutions/12C3-solutions.md#b1)

**B2.** Convert $(r,\theta,z)=(4,\pi/6,-2)$ to Cartesian coordinates.

<details>
<summary>Hint</summary>

Keep height unchanged.

</details>

[Worked solution](solutions/12C3-solutions.md#b2)

**B3.** Find the distance between $(1,-2,3)$ and $(3,1,-3)$.

<details>
<summary>Hint</summary>

Square all three differences.

</details>

[Worked solution](solutions/12C3-solutions.md#b3)

**B4.** For $x^2+y^2+z^2=25$ find $\rho$ and describe the range of $\phi$.

<details>
<summary>Hint</summary>

The surface includes both poles.

</details>

[Worked solution](solutions/12C3-solutions.md#b4)

## Intermediate drills

**I1.** A ray starts at $(0,0,1)$ in direction $(1,2,1)$. Does it hit $z=0$? Where does its line meet that plane?

<details>
<summary>Hint</summary>

Check the sign of the parameter.

</details>

[Worked solution](solutions/12C3-solutions.md#i1)

**I2.** Project $(1,4)$ onto the line through $(0,0)$ and $(2,1)$. Is the foot on the segment?

<details>
<summary>Hint</summary>

The segment permits $0\le t\le1$.

</details>

[Worked solution](solutions/12C3-solutions.md#i2)

**I3.** For the triangle of Example 5 classify $(3,3/2)$ by its weights.

<details>
<summary>Hint</summary>

Solve the horizontal and vertical coordinates independently.

</details>

[Worked solution](solutions/12C3-solutions.md#i3)

**I4.** A point has spherical coordinates $(10,\pi/2,\pi/3)$ in this chapter's order. Find its Cartesian coordinates and elevation.

<details>
<summary>Hint</summary>

Use the vertical cosine first.

</details>

[Worked solution](solutions/12C3-solutions.md#i4)

## Advanced drills

**A1.** Find the distance between $(s,s,0)$ and $(1+t,-t,4)$ as infinite lines.

<details>
<summary>Hint</summary>

Find a common normal.

</details>

[Worked solution](solutions/12C3-solutions.md#a1)

**A2.** Find the maximum of $2x+4y$ on the triangle in Example 5 and all points attaining it.

<details>
<summary>Hint</summary>

Compare vertex scores and remember convex combinations.

</details>

[Worked solution](solutions/12C3-solutions.md#a2)

**A3.** Find the nearest point of $2x-y+2z=9$ to the origin.

<details>
<summary>Hint</summary>

The shortest displacement is parallel to the plane normal.

</details>

[Worked solution](solutions/12C3-solutions.md#a3)

**A4.** In the road problem restrict the stop to $4\le x\le6$. Find the minimizing stop and length.

<details>
<summary>Hint</summary>

The free stop lies left of the interval. Compare the two segment lengths as functions of the stop.

</details>

[Worked solution](solutions/12C3-solutions.md#a4)

## Vocabulary

- **Azimuth** · direction of the horizontal projection.
- **Polar angle** · angle measured from the positive vertical axis in this convention.
- **Barycentric coordinates** · affine weights relative to the vertices of a nondegenerate triangle.
- **Convex hull** · the smallest convex set containing the given points.

[← 12C2](12C2-parametric-curves-surfaces.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12D →](12D-sampling-and-rotation.md)
