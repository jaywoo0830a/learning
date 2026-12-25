# Session 12A1 — Calculating with turns and scales

**Phase 2 · Angles, maps and sequences · 75 min**

[← 11C](11C-hyperbolic-functions.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12A2 →](12A2-matrices-vectors.md)

How could a single multiplication represent a quarter turn? A point at $(2,1)$ should move to $(-1,2)$. Repeating the operation should give $(-2,-1)$. Two quarter turns act like multiplication by $-1$.

*Before you start* · Recall angle addition from [11B](11B-trig-advanced.md). We will build the arithmetic using points. Matrices enter in the next chapter.

## 1. Give a quarter turn a name

Write the point $(a,b)$ as $z=a+bi$ with $i^2=-1$. Multiplication by $i$ produces $ai+bi^2=-b+ai$. The coordinate pair becomes $(-b,a)$, exactly the counterclockwise turn we wanted.

![Four quarter turns of the same point and the effect of conjugation]({{graph:12a1-turn}})

*Trace the orbit.* Starting at $2+i$, successive turns give $-1+2i,-2-i,1-2i,2+i$. Thus the powers of $i$ repeat every four steps. For $i^{2026}$ only the remainder 2 matters.

Addition combines displacements component by component. Multiplication uses distribution and $i^2=-1$.

$$
(a+bi)(c+di)=(ac-bd)+(ad+bc)i.
$$

For instance $(2+i)(1+2i)=5i$. A zero real component means that the final point lies on the vertical axis. We will explain the length 5 geometrically.

## 2. Reflection gives a way to divide

The conjugate $\bar z=a-bi$ reflects across the real axis. Its product with $z$ is $a^2+b^2$, the squared distance from the origin. Define $|z|=\sqrt{z\bar z}$. Multiply a fraction by the conjugate of its denominator above and below.

$$
\frac{3+i}{1-2i}=\frac{(3+i)(1+2i)}5=\frac{1+7i}{5}.
$$

For $z\ne0$, $1/z=\bar z/|z|^2$. The radius becomes $1/|z|$ and the angle changes sign. Geometric inversion in the unit circle alone keeps the angle and is $1/\bar z$. Test with $z=2i$ to see the difference.

## 3. A multiplier has a length and an angle

Any nonzero point can be written $z=r(\cos\theta+i\sin\theta)$ with $r=|z|$. The direction $\theta$ is determined up to full turns. For $-1+i\sqrt3$, the length is 2 and an angle is $2\pi/3$. An arctangent of the slope alone would choose the opposite ray.

Use $E(\theta)=\cos\theta+i\sin\theta$. Multiplying two copies and applying the addition formulas gives

$$
E(a)E(b)=E(a+b),\qquad (rE(a))(sE(b))=rsE(a+b).
$$

Both $2+i$ and $1+2i$ have length $\sqrt5$. Their angles are complementary because their positive coordinates are swapped. Multiplication gives radius 5 and angle $\pi/2$, confirming $5i$.

Euler's formula writes $E(t)=e^{it}$. The multiplication law explains why the notation works. In [18C](18C-taylor-series.md), the even and odd powers of the exponential series supply an independent derivation. For integer $n$, repeated multiplication and reciprocal give $(rE(t))^n=r^nE(nt)$ for $r>0$.

## 4. Undo a power without losing directions

Find every solution of $z^3=8i$. The radius satisfies $r^3=8$, so $r=2$. The angle must satisfy $3\theta=\pi/2+2k\pi$. Dividing the whole expression by 3 gives angles $\pi/6,5\pi/6,3\pi/2$ before the list repeats.

![Three roots of eight i and their common image after cubing]({{graph:12a1-roots}})

The roots are $\sqrt3+i,-\sqrt3+i,-2i$. Each lies on the same circle. The angular spacing is $2\pi/3$. For $z^n=RE(\alpha)$ with $R>0$ and positive integer $n$, take all $n$ angles $(\alpha+2k\pi)/n$ for $k=0,\ldots,n-1$ and radius $R^{1/n}$. For zero on the right, the only root is zero.

### Why the roots of unity cancel

Let $w=e^{2\pi i/5}$. Put $S=1+w+w^2+w^3+w^4$. Multiplying by $w$ rotates the vertices by one step, permuting the terms. Thus $wS=S$. Since $w\ne1$, the sum is zero. In [12D](12D-sampling-and-rotation.md) the same cancellation separates sampled signals.

## 5. What do the new numbers buy in algebra?

The equation $x^2-2x+5=0$ becomes $(x-1)^2=-4$, giving $1\pm2i$. Multiplying the factors $(x-1-2i)(x-1+2i)$ recovers real coefficients. For any real-coefficient polynomial $p$, conjugation gives $p(\bar z)=\overline{p(z)}$. Nonreal roots therefore come in conjugate pairs.

The fundamental theorem of algebra states that a nonconstant degree-$n$ complex polynomial has $n$ complex roots counted with multiplicity. This theorem goes beyond the root construction for pure powers. For example $(z-2)^2(z^2+1)$ has three distinct roots but four when counted with multiplicity.

## What we just did

Choose rectangular coordinates to add or compare components. Use conjugation for reflection and division. Switch to radius and angle to multiply, take powers or find roots. Check the quadrant, the zero case and how many distinct directions are required.

## Basic drills

**B1.** Reduce $i^{37}$ and $i^{-1}$.

<details>
<summary>Hint</summary>

Use a four-step cycle.

</details>

[Worked solution](solutions/12A1-solutions.md#b1)

**B2.** Compute $(3-2i)+(1+5i)$ and $(3-2i)(1+5i)$.

<details>
<summary>Hint</summary>

Keep the real and imaginary components separate.

</details>

[Worked solution](solutions/12A1-solutions.md#b2)

**B3.** Find the conjugate and modulus of $-3+4i$.

<details>
<summary>Hint</summary>

Reflect vertically and use squared length.

</details>

[Worked solution](solutions/12A1-solutions.md#b3)

**B4.** Find $1/(1+i)$.

<details>
<summary>Hint</summary>

Use the conjugate.

</details>

[Worked solution](solutions/12A1-solutions.md#b4)

## Intermediate drills

**I1.** Write $-1-i$ as $rE(\theta)$ with $0\le\theta<2\pi$.

<details>
<summary>Hint</summary>

Identify the quadrant first.

</details>

[Worked solution](solutions/12A1-solutions.md#i1)

**I2.** Evaluate $(1+i)^8$ without expanding.

<details>
<summary>Hint</summary>

Raise the radius and multiply the angle.

</details>

[Worked solution](solutions/12A1-solutions.md#i2)

**I3.** Find all square roots of $-8i$.

<details>
<summary>Hint</summary>

The two angles differ by $\pi$.

</details>

[Worked solution](solutions/12A1-solutions.md#i3)

**I4.** Find the multiplier taking $1+i$ to $-2+2i$ and describe it.

<details>
<summary>Hint</summary>

Divide the image by the input.

</details>

[Worked solution](solutions/12A1-solutions.md#i4)

## Advanced drills

**A1.** Solve $z^4=-16$ and give rectangular coordinates.

<details>
<summary>Hint</summary>

Use angle $\pi$ before dividing by four.

</details>

[Worked solution](solutions/12A1-solutions.md#a1)

**A2.** Describe all $z$ satisfying $|z-1|=|z+i|$.

<details>
<summary>Hint</summary>

Square distances from $(1,0)$ and $(0,-1)$.

</details>

[Worked solution](solutions/12A1-solutions.md#a2)

**A3.** A monic real cubic has roots 2 and $1+3i$. Find it.

<details>
<summary>Hint</summary>

Include the conjugate root.

</details>

[Worked solution](solutions/12A1-solutions.md#a3)

**A4.** For $w=e^{2\pi i/6}$ compute $\sum_{k=0}^5 w^{2k}$ and $\sum_{k=0}^5 w^{6k}$. Why do they differ?

<details>
<summary>Hint</summary>

Determine whether each step rotates at all.

</details>

[Worked solution](solutions/12A1-solutions.md#a4)

## Vocabulary

- **Modulus** · distance from the origin.
- **Argument** · an angle describing the direction of a nonzero complex number.
- **Conjugate** · reflection across the real axis.
- **Roots of unity** · solutions of $z^n=1$ for a positive integer $n$.

[← 11C](11C-hyperbolic-functions.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12A2 →](12A2-matrices-vectors.md)
