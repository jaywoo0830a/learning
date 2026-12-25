# Session 11B — Combining waves and solving for angles

**Phase 2 · Angles, maps and sequences · 90 min**

[← 11A](11A-trig-foundations.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [11C →](11C-hyperbolic-functions.md)

Two sensors watch the same turning shaft. One records $3\cos t$, the other $4\sin t$. Their sum can never reach 7. When one reading peaks, the other is zero. What is the true maximum, and for how long does the sum exceed 4?

*Before you start* · Use the coordinates and inverse intervals in [11A](11A-trig-foundations.md). Here $t$ is an angle in radians.

## 1. Turn an entire pair of axes

A unit step to the right becomes $(\cos b,\sin b)$ after rotation by $b$. A unit step up stays perpendicular and becomes $(-\sin b,\cos b)$. A point at angle $a$ uses $\cos a$ rightward steps and $\sin a$ upward steps. Add the two rotated contributions.

$$
\begin{aligned}
\cos(a+b)&=\cos a\cos b-\sin a\sin b,\\
\sin(a+b)&=\sin a\cos b+\cos a\sin b.
\end{aligned}
$$

Take $a=\pi/4$, $b=\pi/6$. Then $\sin(5\pi/12)=(\sqrt6+\sqrt2)/4$. Replacing $b$ by $-b$ reverses the signs of its sine terms and gives the subtraction formulas. Dividing the two addition formulas by $\cos a\cos b$ gives $\tan(a+b)=(\tan a+\tan b)/(1-\tan a\tan b)$ wherever every term is defined.

## 2. Combine the sensor readings

Write $3\cos t+4\sin t=R\cos(t-\phi)$ with $R>0$. Comparing coefficients requires $R\cos\phi=3$ and $R\sin\phi=4$. Squaring and adding gives $R=5$. Choose $\phi$ in the first quadrant with $\tan\phi=4/3$, so $\phi\approx0.9273$.

![Two sensor components and their combined signal with the threshold window marked]({{graph:11b-signal}})

The maximum is 5 at $t=\phi$ modulo $2\pi$. The threshold requires $\cos(t-\phi)>4/5$. Let $\alpha=\arccos(4/5)$. Over one turn starting at zero the open window is $(\phi-\alpha,\phi+\alpha)$, approximately $(0.284,1.571)$. Its length is $2\alpha$, about 20.5% of a turn.

For coefficients of either sign, locate $(a,b)$ first and take its angle for $\phi$. With both coefficients zero, every angle gives zero and there is no distinguished phase.

## 3. Double, halve and multiply a frequency

Set $a=b=t$ in the addition formulas. Then $\sin(2t)=2\sin t\cos t$ and $\cos(2t)=2\cos^2t-1=1-2\sin^2t$. Solving for the squares gives

$$
\cos^2t=\frac{1+\cos(2t)}2,\qquad
\sin^2t=\frac{1-\cos(2t)}2.
$$

A device whose output is proportional to the square of an alternating signal sees a constant part and a component at twice the frequency. At a quarter turn, $\cos^2t=0$ and the double-frequency term cancels the constant part.

To halve an angle, use $\sin(t/2)=\pm\sqrt{(1-\cos t)/2}$, choosing the sign from the quadrant of $t/2$. For $t=5\pi/2$ the half-angle is in quadrant III. Its sine is $-\sqrt2/2$.

Adding one more $t$ yields $\cos(3t)=4\cos^3t-3\cos t$ and $\sin(3t)=3\sin t-4\sin^3t$. Thus $4x^3-3x=1/2$ can be solved by setting $x=\cos t$ and solving $\cos(3t)=1/2$. On $[0,\pi]$ the three angles are $\pi/9,5\pi/9,7\pi/9$. Their cosines give three distinct roots, exhausting a cubic.

## 4. Hear a slow beat between fast tones

Add and subtract the sum and difference identities to get

$$
\begin{aligned}
2\cos a\cos b&=\cos(a-b)+\cos(a+b),\\
2\sin a\sin b&=\cos(a-b)-\cos(a+b),\\
2\sin a\cos b&=\sin(a+b)+\sin(a-b).
\end{aligned}
$$

Run the first identity backwards. Two signals $\cos(9t)+\cos(11t)$ give $2\cos t\cos(10t)$. The rapidly oscillating carrier has angular frequency 10. The size of its swings is bounded by $2|\cos t|$, which reaches zero at $\pi/2$ and $3\pi/2$ in one turn.

![Two nearby frequencies create a fast carrier bounded by a slow envelope]({{graph:11b-beats}})

The substitution $a=(u+v)/2$, $b=(u-v)/2$ converts products to sums in reverse. For instance $\sin u+\sin v=2\sin((u+v)/2)\cos((u-v)/2)$. In [16B](16B-advanced-integration.md) the same algebra turns a difficult product into two simpler integrals.

## 5. Solve without throwing away a branch

For $\sin(2t)=\sin t$, move everything to one side. The result is $\sin t(2\cos t-1)=0$. Dividing by $\sin t$ would erase $t=k\pi$. The second factor adds $t=2k\pi\pm\pi/3$ for integers $k$.

For $2\sin^2t-\sin t-1\le0$, write $s=\sin t$. Factoring gives $(2s+1)(s-1)\le0$, so $-1/2\le s\le1$. Intersect with the circle. On $[0,2\pi)$ the allowed arcs are $[0,7\pi/6]$ and $[11\pi/6,2\pi)$.

### A rational coordinate for the circle

Draw a line of slope $u$ from $(-1,0)$ to $(\cos t,\sin t)$. Its slope is $\sin t/(1+\cos t)=\tan(t/2)$. Substitute $y=u(x+1)$ into $x^2+y^2=1$ and remove the known intersection $x=-1$. The remaining point has

$$
\cos t=\frac{1-u^2}{1+u^2},\qquad \sin t=\frac{2u}{1+u^2}.
$$

For $\sin t+\cos t=-1$ this gives $u=-1$, hence $t=3\pi/2$ on one turn. The missing point $(-1,0)$ also solves the equation, so add $\pi$. Taking $u=1/2$ gives $(3/5,4/5)$, the source of a familiar right triangle.

## 6. A triangle when the right angle is missing

Two paths of lengths 5 and 7 meet at $60^\circ$. Place their endpoints at $(5,0)$ and $(7\cos60^\circ,7\sin60^\circ)$. Squared separation is $25+49-70\cos60^\circ=39$. The general result is $c^2=a^2+b^2-2ab\cos C$.

Computing twice the area from different sides gives $ab\sin C=bc\sin A=ca\sin B$. Dividing yields the sine law $a/\sin A=b/\sin B=c/\sin C$ for a nondegenerate triangle. When recovering an angle from its sine, also test the supplementary angle against the angle sum.

## What we just did

Choose a target form. A single shifted wave reveals peaks and threshold windows. A product exposes zeros. A sum separates frequencies. A polynomial permits factoring. For every conversion, record excluded angles and restore the requested interval at the end.

## Basic drills

**B1.** Find $\cos(75^\circ)$ exactly.

<details>
<summary>Hint</summary>

Add 45 and 30 degrees.

</details>

[Worked solution](solutions/11B-solutions.md#b1)

**B2.** Given $\sin t=3/5$ in quadrant II, find $\sin(2t)$ and $\cos(2t)$.

<details>
<summary>Hint</summary>

Cosine is negative.

</details>

[Worked solution](solutions/11B-solutions.md#b2)

**B3.** Rewrite $\sin^2(3t)$ using a cosine.

<details>
<summary>Hint</summary>

Double the whole input.

</details>

[Worked solution](solutions/11B-solutions.md#b3)

**B4.** Find the third side between lengths 3 and 4 meeting at $120^\circ$.

<details>
<summary>Hint</summary>

Use $\cos120^\circ=-1/2$.

</details>

[Worked solution](solutions/11B-solutions.md#b4)

## Intermediate drills

**I1.** Solve $2\cos^2t+\cos t-1=0$ on $[0,2\pi)$.

<details>
<summary>Hint</summary>

Factor in $\cos t$.

</details>

[Worked solution](solutions/11B-solutions.md#i1)

**I2.** Find the maximum and the first nonnegative maximizing angle of $-3\cos t+3\sin t$.

<details>
<summary>Hint</summary>

Locate the coefficient point in quadrant II.

</details>

[Worked solution](solutions/11B-solutions.md#i2)

**I3.** Express $\sin(7t)\cos(2t)$ as a sum.

<details>
<summary>Hint</summary>

Use sum and difference frequencies.

</details>

[Worked solution](solutions/11B-solutions.md#i3)

**I4.** When is $\cos(4t)+\cos(6t)$ first zero for positive $t$?

<details>
<summary>Hint</summary>

Check both factors.

</details>

[Worked solution](solutions/11B-solutions.md#i4)

## Advanced drills

**A1.** For $A=30^\circ$, $a=5$, $b=8$ with sides opposite like letters, how many triangles are possible?

<details>
<summary>Hint</summary>

Both angles with sine 0.8 may fit.

</details>

[Worked solution](solutions/11B-solutions.md#a1)

**A2.** Use $u=\tan(t/2)$ to solve $2\sin t-\cos t=1$ in $[0,2\pi)$.

<details>
<summary>Hint</summary>

Recheck $t=\pi$.

</details>

[Worked solution](solutions/11B-solutions.md#a2)

**A3.** For $3\cos t+4\sin t\ge 5/2$, what fraction of a full cycle qualifies?

<details>
<summary>Hint</summary>

Shift the phase before measuring the arc.

</details>

[Worked solution](solutions/11B-solutions.md#a3)

**A4.** For integers $m>n>0$, construct three integer side lengths of a right triangle from the circle slope $n/m$.

<details>
<summary>Hint</summary>

Clear the denominator in the rational coordinates.

</details>

[Worked solution](solutions/11B-solutions.md#a4)

## Vocabulary

- **Amplitude** · maximum displacement from the centre of a sinusoid.
- **Carrier** · the rapid oscillation in a modulated signal.
- **Envelope** · a boundary tracing the changing size of the oscillations.
- **Half-angle substitution** · the circle coordinate $u=\tan(t/2)$, which omits the point $(-1,0)$.

[← 11A](11A-trig-foundations.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [11C →](11C-hyperbolic-functions.md)
