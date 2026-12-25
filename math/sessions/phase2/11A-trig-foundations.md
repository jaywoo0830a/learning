# Session 11A — Reading angles as coordinates

**Phase 2 · Angles, maps and sequences · 75 min**

Start here · [Unit map](12D-sampling-and-rotation.md#unit-map) · [11B →](11B-trig-advanced.md)

A camera sees a mark on a turning wheel. Its height is 1 m above the axle. Can one reading tell us where the mark is? Keep this question in mind through [12D](12D-sampling-and-rotation.md), where the camera takes repeated pictures.

*Start here* · Use similar triangles, the Pythagorean theorem and the idea of an inverse function from [9A1](9A1-function-fundamentals.md). Measure angles counterclockwise from the positive horizontal axis unless a problem says otherwise.

## 1. What does the wheel measure?

Roll a radius-2 m wheel through a quarter turn without slipping. Its rim travels one quarter of $2\pi(2)$, or $\pi$ metres. A radius-5 m wheel travels $5\pi/2$ metres for the same turn. Divide the arc length by the radius. Both give $\pi/2$.

This ratio is the angle in **radians**. For a circle of radius $r>0$, a signed turn $\theta$ produces signed arc displacement $s=r\theta$. A clockwise turn has negative sign. The length of the traced arc is $r|\theta|$ for motion in one direction.

One revolution is $2\pi$ radians or $360^\circ$. Thus $150^\circ=150\pi/180=5\pi/6$ and $-3\pi/4$ radians is $-135^\circ$. A sector of angle $0\le\theta\le2\pi$ occupies fraction $\theta/(2\pi)$ of the disk. Its area is $r^2\theta/2$.

**Check the unit.** Inserting 90 directly in $r\theta$ for a quarter turn predicts more than fourteen revolutions. Convert to $\pi/2$ first.

## 2. Replace a turn by a point

Fix the centre at the origin. A point on a radius-2 circle at $30^\circ$ has coordinates $(\sqrt3,1)$. Reflect across the vertical axis to obtain $(-\sqrt3,1)$ at $150^\circ$. Both fit the camera reading.

Divide both coordinates by 2. On the unit circle the horizontal coordinate is called $\cos\theta$ and the vertical one $\sin\theta$. At radius $r$ the point is $(r\cos\theta,r\sin\theta)$. Squared distance from the centre gives

$$
\cos^2\theta+\sin^2\theta=1.
$$

![Two unit-circle points at the same height and the matching sine readings during one revolution]({{graph:11a-two-angles}})

*Read the left panel first.* The vertical coordinate repeats before the wheel has made a full turn. On the right the horizontal axis now records the angle, measured in multiples of $\pi$. The two points on the circle become two times the graph meets the same horizontal line.

### Build the exact values

Bisect an equilateral triangle of side 2. Its half has hypotenuse 2 and legs 1 and $\sqrt3$, so division by 2 gives the coordinates at $\pi/6$ and $\pi/3$. The diagonal of a unit square gives equal legs and hypotenuse $\sqrt2$ for $\pi/4$.

| Angle | 0 | $\pi/6$ | $\pi/4$ | $\pi/3$ | $\pi/2$ |
|---|---|---|---|---|---|
| Horizontal coordinate | 1 | $\sqrt3/2$ | $\sqrt2/2$ | $1/2$ | 0 |
| Vertical coordinate | 0 | $1/2$ | $\sqrt2/2$ | $\sqrt3/2$ | 1 |

For $7\pi/6$, take the acute reference angle $\pi/6$ and reverse both signs. The point is $(-\sqrt3/2,-1/2)$. A full turn leaves either coordinate unchanged. Reflection in the horizontal axis gives $\cos(-t)=\cos t$ and $\sin(-t)=-\sin t$.

## 3. Four more readings from the same point

Write $(x,y)=(\cos t,\sin t)$. The line through the centre and the point has slope $y/x$. Extending it to the vertical line at horizontal coordinate 1 gives the intersection $(1,y/x)$. That is why the slope and the tangent construction give the same number.

| Reading | Formula | Unavailable when | Smallest positive period |
|---|---|---|---|
| $\tan t$ | $y/x$ | $x=0$ | $\pi$ |
| $\cot t$ | $x/y$ | $y=0$ | $\pi$ |
| $\sec t$ | $1/x$ | $x=0$ | $2\pi$ |
| $\csc t$ | $1/y$ | $y=0$ | $2\pi$ |

At $5\pi/6$ the four values are $-1/\sqrt3,-\sqrt3,-2/\sqrt3,2$. At $\pi/2$ the tangent and secant are undefined. The cotangent is zero there even though the expression $1/\tan t$ cannot be used at that angle.

Dividing the circle identity by $x^2$ yields $1+\tan^2t=\sec^2t$. Dividing by $y^2$ gives $1+\cot^2t=\csc^2t$. Respect the excluded points in each division.

![Tangent breaks at vertical rays and secant has separate branches outside the band from minus one to one]({{graph:11a-branches}})

*Follow the dashed guides.* The tangent changes without bound as a ray approaches vertical. Secant cannot lie strictly between $-1$ and 1 because the magnitude of the horizontal coordinate never exceeds 1. Shifting cosine by a quarter cycle gives sine, so the reciprocal graphs shift as well.

## 4. Turn a rotating point into a time record

The axle is 3 m above the floor. The mark starts on the right, moves upward and completes a turn every 8 s. Its angle advances at $2\pi/8=\pi/4$ radians per second, giving

$$
H(t)=3+2\sin(\pi t/4).
$$

At $t=0,2,4,6,8$ the heights are $3,5,3,1,3$ metres. At $t=2$ the mark is at the top. A cosine clock started at that moment gives the same record, $3+2\cos(\pi(t-2)/4)$.

For $d+A\sin(\omega(t-t_0))$ with nonzero $A,\omega$, the middle height is $d$, amplitude $|A|$ and period $2\pi/|\omega|$. At $t_0$ the graph meets the middle height. The signs of $A$ and $\omega$ tell which way it crosses.

## 5. Recover an angle and state what remains unknown

The camera reports $H=4$. Subtraction and division give $\sin(\pi t/4)=1/2$. A calculator returns $\arcsin(1/2)=\pi/6$, so $t=2/3$ s is one answer. Reflection gives $t=10/3$ s as well. Add multiples of 8 s for later revolutions.

| Inverse | Input | Chosen output interval |
|---|---|---|
| $\arcsin$ | $[-1,1]$ | $[-\pi/2,\pi/2]$ |
| $\arccos$ | $[-1,1]$ | $[0,\pi]$ |
| $\arctan$ | All real numbers | $(-\pi/2,\pi/2)$ |

The chosen interval makes each inverse single-valued. For instance $\arcsin(\sin(5\pi/6))=\pi/6$. By contrast $\sin(\arcsin u)=u$ throughout $[-1,1]$. For a slope of 1 the principal angle is $\pi/4$, but the ray to $(-2,-2)$ points at $5\pi/4$. Keep both coordinates when direction matters.

## What we just did

Choose the origin and positive direction. Convert the clock to an angle. Project onto the required axis, then restore the radius and the centre. When working backwards, undo the shifts and scales before applying an inverse. Recover the other branches using geometry and restrict the times to the observation window.

## Basic drills

**B1.** A radius-3 m wheel turns through $120^\circ$. Find the angle in radians and the arc length.

<details>
<summary>Hint</summary>

A full turn is $2\pi$.

</details>

[Worked solution](solutions/11A-solutions.md#b1)

**B2.** A sector of radius 4 has angle $3\pi/4$. Find its area.

<details>
<summary>Hint</summary>

Use the fraction of the whole disk.

</details>

[Worked solution](solutions/11A-solutions.md#b2)

**B3.** Find the unit-circle point at $11\pi/6$.

<details>
<summary>Hint</summary>

Reflect the point at $\pi/6$ across the horizontal axis.

</details>

[Worked solution](solutions/11A-solutions.md#b3)

**B4.** Which of the six readings are undefined at $\pi$?

<details>
<summary>Hint</summary>

Locate the zero coordinate.

</details>

[Worked solution](solutions/11A-solutions.md#b4)

## Intermediate drills

**I1.** Given $\cos t=-3/5$ in quadrant III, find $\sin t,\tan t,\sec t$.

<details>
<summary>Hint</summary>

Both coordinates are negative.

</details>

[Worked solution](solutions/11A-solutions.md#i1)

**I2.** Find the range and period of $7-3\cos(2t)$. When is its first maximum for $t\ge0$?

<details>
<summary>Hint</summary>

A negative coefficient reverses high and low.

</details>

[Worked solution](solutions/11A-solutions.md#i2)

**I3.** Evaluate $\arccos(\cos(7\pi/4))$ and $\arctan(\tan(3\pi/4))$.

<details>
<summary>Hint</summary>

Use each principal interval separately.

</details>

[Worked solution](solutions/11A-solutions.md#i3)

**I4.** Find $\cos(\arcsin u)$ for $-1\le u\le1$.

<details>
<summary>Hint</summary>

Which sign can cosine take on the arcsine interval?

</details>

[Worked solution](solutions/11A-solutions.md#i4)

## Advanced drills

**A1.** For the wheel in Example 4 find all times in $[0,8)$ when $H=2$. Which reading is on the way up?

<details>
<summary>Hint</summary>

Find both angles with sine $-1/2$.

</details>

[Worked solution](solutions/11A-solutions.md#a1)

**A2.** A beacon has lowest height 2 m, highest 8 m and period 12 s. It starts at the top. Give its height law and the first time it reaches 3.5 m.

<details>
<summary>Hint</summary>

Centre and radius come from the extremes.

</details>

[Worked solution](solutions/11A-solutions.md#a2)

**A3.** Solve $\sec t=-2$ over $0\le t<2\pi$. Explain why squaring alone gives extra answers.

<details>
<summary>Hint</summary>

First recover the horizontal coordinate.

</details>

[Worked solution](solutions/11A-solutions.md#a3)

**A4.** A camera sees only the horizontal coordinate $2\cos(3t)$. Can it distinguish constant rotation at 3 rad/s from rotation at $-3$ rad/s starting at the same rightmost point? Suggest another reading.

<details>
<summary>Hint</summary>

Compare the two projections at $t=\pi/6$.

</details>

[Worked solution](solutions/11A-solutions.md#a4)

## Vocabulary

- **Radian** · the angle subtending an arc equal in length to the radius.
- **Phase** · the angular position within a cycle, measured from a specified reference.
- **Principal value** · the single output selected by an inverse function's range convention.

Start here · [Unit map](12D-sampling-and-rotation.md#unit-map) · [11B →](11B-trig-advanced.md)
