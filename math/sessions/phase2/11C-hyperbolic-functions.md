# Session 11C — From exponential growth to hyperbolas

**Phase 2 · Angles, maps and sequences · 70 min**

[← 11B](11B-trig-advanced.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12A1 →](12A1-complex-numbers.md)

A turn preserves $x^2+y^2$. Is there a motion that preserves $x^2-y^2$? Start with a pair of quantities, one growing and one shrinking, whose product stays fixed.

*Before you start* · Use the exponential and logarithm laws from [10A](10A-exponents-logarithms-core.md). The final calculus connection can wait until [14A](14A-derivative-fundamentals.md).

## 1. Two reciprocal readings produce a hyperbola

Two calibrated gains are $g=e^t$ and $h=e^{-t}$. At $t=\ln 2$ they read 2 and $1/2$. Record their mean $x=(g+h)/2$ and half-difference $y=(g-h)/2$. These give $x=5/4$ and $y=3/4$.

Multiply the reconstructed readings. Since $(x+y)(x-y)=gh=1$, the new coordinates satisfy $x^2-y^2=1$. The mean stays positive, so only the right branch is reached. These coordinates have names.

$$
\cosh t=\frac{e^t+e^{-t}}2,\qquad \sinh t=\frac{e^t-e^{-t}}2.
$$

![The unit circle and right branch of the unit hyperbola with corresponding sectors]({{graph:11c-1-analogy}})

*Compare the marked points.* Both start at $(1,0)$ at parameter zero. On the circle the parameter gives the usual angle. On the hyperbola it is the logarithm of $x+y$. It also equals twice the signed sector area on the unit hyperbola, a geometric interpretation you can check with parametric area in 17A. The path never comes back around.

## 2. Split a signal by symmetry

For a record $f(t)$ and its time reversal $f(-t)$, the mean stays fixed under reversal while the half-difference changes sign. Adding them recovers the record. Apply this to $e^t$.

![An exponential separates into an even mean and an odd difference]({{graph:11c-2-even-odd}})

The middle graph is symmetric about the vertical axis. The right graph is symmetric about the origin. The two channels retain all the information because $\cosh t+\sinh t=e^t$ and $\cosh t-\sinh t=e^{-t}$.

For successive settings $a,b$, multiply the reconstructed gains $e^ae^b$ and $e^{-a}e^{-b}$. Taking their mean and half-difference gives

$$
\begin{aligned}
\cosh(a+b)&=\cosh a\cosh b+\sinh a\sinh b,\\
\sinh(a+b)&=\sinh a\cosh b+\cosh a\sinh b.
\end{aligned}
$$

Compare the first line with cosine addition. The sign has changed. In particular $\cosh(2t)=1+2\sinh^2t$, so the first coordinate can grow beyond 1.

## 3. A bounded reading from unbounded inputs

A meter reports the fractional imbalance $(g-h)/(g+h)$. Dividing by $e^{-t}$ gives

$$
\tanh t=\frac{\sinh t}{\cosh t}=\frac{e^{2t}-1}{e^{2t}+1}.
$$

At $t=\ln 2$ it reads $3/5$. Both gains are positive, so the magnitude of their difference is always smaller than their sum. The reading approaches $1$ or $-1$ without reaching either at finite $t$.

### Graph reference

| Mean and difference | Bounded outputs | Singular reciprocals |
|---|---|---|
| ![Cosh has its minimum at one]({{graph:11c-3a-cosh}}) | ![Tanh levels off at plus and minus one]({{graph:11c-3c-tanh}}) | ![Csch diverges near zero]({{graph:11c-3e-csch}}) |
| ![Sinh passes through the origin]({{graph:11c-3b-sinh}}) | ![Sech peaks at one]({{graph:11c-3d-sech}}) | ![Coth has two branches]({{graph:11c-3f-coth}}) |

Define $\operatorname{sech}t=1/\cosh t$, $\operatorname{csch}t=1/\sinh t$ and $\coth t=\cosh t/\sinh t$. The last two exclude zero. Dividing $\cosh^2t-\sinh^2t=1$ by each square gives $1-\tanh^2t=\operatorname{sech}^2t$ and $\coth^2t-1=\operatorname{csch}^2t$ where defined.

## 4. Recover the setting from a measurement

An imbalance of $0.8$ gives $0.8(e^{2t}+1)=e^{2t}-1$. Thus $e^{2t}=9$, or $t=\ln 3$. For a general reading $u$,

$$
\operatorname{artanh}u=\tfrac12\ln\frac{1+u}{1-u},\qquad -1<u<1.
$$

To invert $y=\sinh t$, restore the positive horizontal coordinate $\sqrt{1+y^2}$. Then $e^t=x+y$. For $x=\cosh t$, the vertical coordinate has two possible signs. Choose $t\ge0$ for the principal inverse.

$$
\operatorname{arsinh}y=\ln(y+\sqrt{1+y^2}),\qquad
\operatorname{arcosh}x=\ln(x+\sqrt{x^2-1})\quad(x\ge1).
$$

![The three logarithmic inverses and their different domains]({{graph:11c-4-inverse}})

A measurement $\cosh t=5/4$ permits $t=\pm\ln 2$. The principal inverse returns only $\ln 2$. This is the same branch decision as the camera in 11A.

## 5. A hanging cable and a falling object

A uniform flexible cable hanging under its own weight can have profile $y=3\cosh(x/3)$ in metres. At the lowest point $y=3$. Supports at $x=\pm3$ sit at $3\cosh 1\approx4.629$ m. The sag is about 1.629 m.

![A catenary and a parabola almost agree near the bottom but separate towards the supports]({{graph:11c-5-catenary}})

The parabola $3+x^2/6$ gives 4.5 m at the same support. The small discrepancy near the centre grows farther out. Measuring the height at the lowest point alone would not discriminate between the models.

### Return after differentiation

Differentiating the two exponentials gives $(\sinh t)'=\cosh t$ and $(\cosh t)'=\sinh t$. The quotient rule gives $(\tanh t)'=1-\tanh^2t$. A scaled falling-speed model $v'=1-v^2$, $v(0)=0$, therefore has solution $v=\tanh t$. The increasing speed approaches a terminal value of 1 as the net acceleration fades.

| Function | Derivative on the interior of its domain |
|---|---|
| $\operatorname{sech}t$ | $-\operatorname{sech}t\tanh t$ |
| $\operatorname{csch}t$ | $-\operatorname{csch}t\coth t$ |
| $\coth t$ | $-\operatorname{csch}^2t$ |
| $\operatorname{arsinh}t$ | $1/\sqrt{1+t^2}$ |
| $\operatorname{arcosh}t$ | $1/\sqrt{t^2-1}$ for $t>1$ |
| $\operatorname{artanh}t$ | $1/(1-t^2)$ for $-1<t<1$ |

## What we just did

Choose a pair whose product is fixed. The sum and difference recover coordinates on a hyperbola. A ratio gives a bounded indicator, and a logarithm recovers the original setting. Always identify whether the measurement kept the sign.

## Basic drills

**B1.** Find $\cosh0,\sinh0,\tanh0$.

<details>
<summary>Hint</summary>

Both gains equal 1.

</details>

[Worked solution](solutions/11C-solutions.md#b1)

**B2.** Compute $\cosh(\ln 3)$ and $\sinh(\ln 3)$.

<details>
<summary>Hint</summary>

Pair 3 with its reciprocal.

</details>

[Worked solution](solutions/11C-solutions.md#b2)

**B3.** Given $\sinh t=-5/12$, find $\cosh t$.

<details>
<summary>Hint</summary>

Which branch does the exponential definition select?

</details>

[Worked solution](solutions/11C-solutions.md#b3)

**B4.** Which reciprocal has no real singularity?

<details>
<summary>Hint</summary>

Identify the denominator that cannot vanish.

</details>

[Worked solution](solutions/11C-solutions.md#b4)

## Intermediate drills

**I1.** Find $\tanh(2t)$ when $\tanh t=1/2$.

<details>
<summary>Hint</summary>

Divide the two addition formulas.

</details>

[Worked solution](solutions/11C-solutions.md#i1)

**I2.** Solve $\cosh t=17/8$ over the reals.

<details>
<summary>Hint</summary>

Recover both possible signs of the other coordinate.

</details>

[Worked solution](solutions/11C-solutions.md#i2)

**I3.** Invert an imbalance of $-3/5$.

<details>
<summary>Hint</summary>

Use the ratio of one plus to one minus the reading.

</details>

[Worked solution](solutions/11C-solutions.md#i3)

**I4.** Show that $\cosh t-1=2\sinh^2(t/2)$.

<details>
<summary>Hint</summary>

Use the addition formula at two equal inputs.

</details>

[Worked solution](solutions/11C-solutions.md#i4)

## Advanced drills

**A1.** A cable has profile $y=2\cosh(x/2)$ and equal supports at height 4. Find the horizontal span.

<details>
<summary>Hint</summary>

Use both signs after inversion.

</details>

[Worked solution](solutions/11C-solutions.md#a1)

**A2.** If $\cosh a=5/4$ and $\sinh a>0$, find $e^{3a}$ without first finding $a$.

<details>
<summary>Hint</summary>

Recover a single gain and cube it.

</details>

[Worked solution](solutions/11C-solutions.md#a2)

**A3.** A meter reads 0.9 and later 0.99. By what factor did the ratio $g/h$ change?

<details>
<summary>Hint</summary>

The ratio is $e^{2t}$.

</details>

[Worked solution](solutions/11C-solutions.md#a3)

**A4.** For $v(t)=3\tanh(2t)$ find the time at which $v=1.5$. After learning derivatives, verify $v'=6-(2/3)v^2$.

<details>
<summary>Hint</summary>

First normalize the speed.

</details>

[Worked solution](solutions/11C-solutions.md#a4)

## Vocabulary

- **Even and odd parts** · the half-sum and half-difference of a function and its reflection.
- **Hyperbolic parameter** · the real number $t$ indexing $(\cosh t,\sinh t)$.
- **Catenary** · the equilibrium shape of a uniform flexible hanging chain.

[← 11B](11B-trig-advanced.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12A1 →](12A1-complex-numbers.md)
