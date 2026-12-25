# Session 12D — What can a rotating sensor recover?

**Phase 2 · Angles, maps and sequences · 85 min**

[← 12C3](12C3-coordinate-systems-optimization.md) · [Unit map](#unit-map) · [13A →](13A-algebraic-limits.md)

A camera takes eight equally spaced pictures during a one-second observation window. A disk seems to turn once counterclockwise. Could it actually have turned seven times clockwise? We will use the same observations to answer three questions. Which motion is visible? Which information was lost? What additional measurement would distinguish the possibilities?

## Unit map

| Route | Chapters in order | What you can do at the end |
|---|---|---|
| Angles and signals | [11A](11A-trig-foundations.md) → [11B](11B-trig-advanced.md) | Convert a turn into sensor readings and recover candidate angles |
| A contrasting geometry | [11C](11C-hyperbolic-functions.md) | Describe exponential pairs that preserve a difference of squares |
| Numbers and maps | [12A1](12A1-complex-numbers.md) → [12A2](12A2-matrices-vectors.md) | Represent multiplication and rotation in two coordinate systems |
| Discrete change | [12B1](12B1-sequences-series-foundations.md) → [12B2](12B2-sequences-series-advanced.md) → [12B3](12B3-recurrences.md) | Recover totals, justify cancellation and predict repeated updates |
| Geometry and design | [12C1](12C1-geometric-transformations.md) → [12C2](12C2-parametric-curves-surfaces.md) → [12C3](12C3-coordinate-systems-optimization.md) | Choose a frame, trace a path and enforce physical constraints |

For a direct route to the experiment, review 11A–11B, 12A1–12A2 and the geometric sum in 12B1. The full route adds the recurrence, projection and coordinate interpretations.

## 1. Three descriptions of the same update

Put a mark on a unit disk at $(1,0)$. Measure time in seconds. For a constant rate $f$ in turns per second its position is

$$
P(t)=(\cos(2\pi ft),\sin(2\pi ft)).
$$

Take samples at $t_k=k/8$ for $k=0,\ldots,7$. The endpoint at one second belongs to the next window. Under the hypothesis $f=1$, each step turns by $\pi/4$. Write $w=e^{i\pi/4}$. The complex samples are $z_k=w^k$.

| Index | Complex point | Coordinate pair |
|---|---|---|
| 0 | $1$ | $(1,0)$ |
| 1 | $(1+i)/\sqrt2$ | $(1/\sqrt2,1/\sqrt2)$ |
| 2 | $i$ | $(0,1)$ |
| 4 | $-1$ | $(-1,0)$ |
| 6 | $-i$ | $(0,-1)$ |

The recurrence is $z_{k+1}=wz_k$. For a camera storing two real coordinates the same update is

$$
P_{k+1}=\frac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}P_k.
$$

The columns are perpendicular unit vectors, so lengths stay fixed. Eight updates give the identity. The average of the eight complex positions is zero because multiplying their sum by $w$ permutes the vertices.

## 2. A perfect fit can give the wrong speed

For seven clockwise turns per second the multiplier is $e^{-7i\pi/4}=e^{i\pi/4}$. Even the full pair of coordinates agrees at every sample. The difference in speed is eight turns per second, exactly one extra turn per gap.

![A slow and a fast counter-rotating signal pass through the same recorded dots while an extra observation separates them]({{graph:12d-alias}})

*Inspect the halfway time between frames 0 and 1.* At $t=1/16$ the two angles are $\pi/8$ and $-7\pi/8$. The points are diametrically opposite. One well-timed extra picture distinguishes these two hypotheses. It still leaves other possible rates unless we have a speed bound.

More generally $f$ and $f+8m$ for any integer $m$ produce identical complex samples at the scheduled times. If the speed is known to satisfy $-4<f<4$, at most one representative fits. At $f=\pm4$ both directions move half a turn between frames. With horizontal readings alone even $f$ and $-f$ coincide at all times.

## 3. Remove a moving arm's offset and recover the first wave

A sensor records the scalar signal $h_k=2+3\cos\theta_k+4\sin\theta_k$ with $\theta_k=2\pi k/8$. Imagine the coefficients are unknown. The constant 2 represents an offset like the displaced axle in 11A.

Pair opposite samples. The sine and cosine change signs, so $(h_k+h_{k+4})/2=2$ for $k=0,1,2,3$. For instance $h_0=5$ and $h_4=-1$. The four cardinal readings give the coefficients directly.

$$
a=\frac{h_0-h_4}{2}=3,\qquad b=\frac{h_2-h_6}{2}=4.
$$

The amplitude is 5. The peak angle is $\arctan(4/3)$, between the sample angles $\pi/4$ and $\pi/2$. The largest recorded value is $2+7/\sqrt2\approx6.950$. The actual continuous peak is 7.

![The true peak falls between sample times and a cosine-weighted projection cancels the other components]({{graph:12d-recover}})

*Check a reading we did not use.* The formula predicts $h_3=2+1/\sqrt2$. A discrepancy at that frame could indicate noise, another frequency or uneven sampling. Fitting three constants does not prove our assumed signal model.

## 4. Why using every reading works

Treat eight readings as a vector. Let $C_k=\cos\theta_k$ and $S_k=\sin\theta_k$. Opposite samples give $\sum C_k=\sum S_k=0$. The double-angle identities in 11B and the cancellation of the fourth roots of unity give

$$
\sum C_k S_k=0,\qquad \sum C_k^2=\sum S_k^2=4,
$$

where every sum runs from 0 through 7. For instance $2C_k^2=1+\cos(2\theta_k)$ and the doubled-angle cosines sum to zero. Thus the constant vector, $C$ and $S$ are perpendicular in eight dimensions.

For any record $h$, project onto each direction as in 12A2. The fitted coefficients are

$$
d=\frac18\sum h_k,\qquad a=\frac14\sum h_k C_k,\qquad b=\frac14\sum h_k S_k.
$$

For our signal the three numerators are 16, 12 and 16. In the right panel the signed products add to 12. Divide by the squared length 4 to recover 3. These factors depend on the number and spacing of samples.

If only $h_0$ is increased by 0.8, the estimates shift by $0.1,0.2,0$ respectively. The extra error contributes to the cosine projection because $C_0=1$ and misses the sine projection because $S_0=0$. The residual is perpendicular to all three fitted directions. For any other fit, the squared error increases by the squared distance between fits, by Pythagoras.

### A first look at Fourier analysis

The same calculation with $e^{-2\pi i jk/8}$ tests a different frequency index $j$. For $j=1$ the normalized complex coefficient is $(a-ib)/2=(3-4i)/2$. The negative sign comes from the conjugate direction. For $j=0$ the coefficient is just the average. The normalization at $j=4$ is special because every corresponding sine is zero. [25E](25E-fourier-series-transform.md) extends the idea to continuous waves.

## 5. Repeated turns also produce useful algebra

Write $x=\cos t$. Adding the two cosine formulas for $(n+1)t$ and $(n-1)t$ gives a two-step recurrence.

$$
T_0(x)=1,\quad T_1(x)=x,\qquad
T_{n+1}(x)=2xT_n(x)-T_{n-1}(x).
$$

It follows by induction that $T_n(\cos t)=\cos(nt)$. The first new polynomials are $T_2=2x^2-1$ and $T_3=4x^3-3x$. The latter explains the cubic in 11B. A single horizontal sensor can predict its next reading using two previous ones when the angular step is known and constant.

### Optional limit after 13A

Apply $\sin t=2\sin(t/2)\cos(t/2)$ repeatedly at $t=\pi/2$. After $n$ steps,

$$
1=2^n\sin\left(\frac{\pi}{2^{n+1}}\right)
\prod_{j=1}^{n}\cos\left(\frac{\pi}{2^{j+1}}\right).
$$

Using $\sin u/u\to1$ as $u\to0$, the factor before the product approaches $\pi/2$. The product therefore approaches $2/\pi$. Successive half-angle formulas turn its factors into $\sqrt2/2,\sqrt{2+\sqrt2}/2,\ldots$, giving Viète's product. The finite identity is algebraic. Passing to the infinite product requires a limit.

## What we just did

A rotation can be recorded as a parametric curve, complex multiplication, a matrix or a recurrence. Each description leaves a different calculation short. Before inferring a motion from data, specify what is measured, which frames are available and what other motions would reproduce them.

## Basic drills

**B1.** A disk turns twice per second. At eight frames per second what is the angular step?

<details>
<summary>Hint</summary>

Multiply the angular rate by one frame interval.

</details>

[Worked solution](solutions/12D-solutions.md#b1)

**B2.** With $w=e^{i\pi/4}$ find $w^3$ and $w^8$.

<details>
<summary>Hint</summary>

Multiply the angle by each exponent.

</details>

[Worked solution](solutions/12D-solutions.md#b2)

**B3.** For $h_k=2+3C_k+4S_k$ find $h_2$ and $h_6$.

<details>
<summary>Hint</summary>

The cosines vanish at these two frames.

</details>

[Worked solution](solutions/12D-solutions.md#b3)

**B4.** Give a negative frequency indistinguishable from 2 turns/s at eight frames/s.

<details>
<summary>Hint</summary>

Subtract a multiple of the sampling frequency.

</details>

[Worked solution](solutions/12D-solutions.md#b4)

## Intermediate drills

**I1.** For the unit mark at one turn/s find the displacement between successive frames as a length.

<details>
<summary>Hint</summary>

Use a chord of angle $\pi/4$.

</details>

[Worked solution](solutions/12D-solutions.md#i1)

**I2.** A signal has $h_0=8,h_2=3,h_4=0,h_6=5$. Fit $d+aC_k+bS_k$ and predict $h_1$.

<details>
<summary>Hint</summary>

Compare opposite pairs.

</details>

[Worked solution](solutions/12D-solutions.md#i2)

**I3.** For eight equally spaced frames compute $\sum_{k=0}^7e^{2\pi i(3k)/8}$.

<details>
<summary>Hint</summary>

Multiply the sum by its nontrivial step.

</details>

[Worked solution](solutions/12D-solutions.md#i3)

**I4.** Derive $T_4(x)$ from the recurrence.

<details>
<summary>Hint</summary>

Multiply $T_3$ by $2x$ and subtract $T_2$.

</details>

[Worked solution](solutions/12D-solutions.md#i4)

## Advanced drills

**A1.** A recording at eight frames/s is consistent with one counterclockwise turn/s. If $-10\le f\le10$, list all compatible rates using both coordinates. Does a frame at $1/16$ s distinguish all of them?

<details>
<summary>Hint</summary>

Check the parity of the extra number of turns per sample interval.

</details>

[Worked solution](solutions/12D-solutions.md#a1)

**A2.** An error of $+0.8$ occurs only at frame 2. Find the changes to the three all-frame estimates.

<details>
<summary>Hint</summary>

Use $C_2=0$ and $S_2=1$.

</details>

[Worked solution](solutions/12D-solutions.md#a2)

**A3.** Prove that the eight samples of $\cos(7\theta_k)$ equal those of $\cos\theta_k$ and explain the sine sign.

<details>
<summary>Hint</summary>

Use $8\theta_k=2\pi k$.

</details>

[Worked solution](solutions/12D-solutions.md#a3)

**A4.** Given the horizontal samples $1,1/2,-1/2$ of a unit disk starting at the rightmost point with a constant step, predict the next two and describe the remaining ambiguity.

<details>
<summary>Hint</summary>

The cosine of one step is $1/2$.

</details>

[Worked solution](solutions/12D-solutions.md#a4)

## Vocabulary

- **Sampling** · measuring a continuously varying quantity at selected times.
- **Aliasing** · distinct inputs producing indistinguishable sampled records.
- **Residual** · measured data minus the fitted values.
- **Chebyshev polynomial** · the polynomial $T_n$ satisfying $T_n(\cos t)=\cos(nt)$.

[13A](13A-algebraic-limits.md) takes up the limit question behind the last product.

[← 12C3](12C3-coordinate-systems-optimization.md) · [Unit map](#unit-map) · [13A →](13A-algebraic-limits.md)
