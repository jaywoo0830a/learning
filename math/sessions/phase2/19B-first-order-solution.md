# Session 19B — Solving first-order equations

**Phase 2 · Differential equations · 90 min**

[19A](19A-ode-modeling.md) · **19B** · [19C](19C-advanced-first-order.md) · [19D](19D-higher-order-numerical.md) · [19E](19E-linear-systems-phase-portraits.md)

A rate meter reports $S'=6-S$ and the store starts empty. How many seconds until it holds 5 J? A slope field gives a rough answer. We want a formula, a deadline and a check on when the formula applies.

*Before you start* · Bring the balance laws from [19A](19A-ode-modeling.md), the product rule and the integration techniques from [16B](16B-advanced-integration.md).

## 1. Separate a shrinking gap

Set $G=6-S$. Then $G'=-S'=-G$ and $G(0)=6$. The constant solution $G=0$ would describe a store that starts at equilibrium. Record it before dividing by $G$.

On an interval where $G\ne0$, the chain rule gives $(\ln|G|)'=G'/G=-1$. Integrate from 0 to $t$. Using the starting value inside the ratio keeps the logarithm dimensionless.

$$
\ln\left|\frac{G(t)}{6}\right|=-t
\quad\Longrightarrow\quad G(t)=6e^{-t},
\qquad S(t)=6-6e^{-t}.
$$

The positive starting gap selects the positive sign. For 5 J the remaining gap is 1 J, so $t=\ln 6\approx1.792$ s. For 6 J the gap would have to vanish. The exponential never does so at finite time.

**Try the same steps with a different starting level.** At 9 J the initial gap is $-3$ J. It stays negative and $S=6+3e^{-t}$ approaches 6 from above. Losing that sign would put the whole trajectory on the wrong side of equilibrium.

## 2. A fraction that turns limited growth into exponential growth

For the service in 19A, $P'=0.4P(1-P/100)$ with $P(0)=10$. First set aside $P=0$ and $P=100$. We are inside $0<P<100$, so the factors are positive. Rearrange using partial fractions.

$$
\frac{100P'}{P(100-P)}
=\frac{P'}{P}+\frac{P'}{100-P}
=0.4.
$$

The plus sign in the middle is easy to miss. The derivative of $-\ln(100-P)$ is positive when $P$ is increasing. Integrating yields

$$
\ln\frac{P}{100-P}=0.4t+\ln\frac{10}{90}.
$$

Thus the ratio of users to nonusers grows exponentially even though the count levels off. Solving for $P$ gives

$$
\frac{P}{100-P}=\frac{e^{0.4t}}9,
\qquad P(t)=\frac{100}{1+9e^{-0.4t}}.
$$

![The population reaches 50 when the log ratio crosses zero]({{graph:19b-odds}})

*Find the halfway time on each panel.* At $P=50$ the ratio is 1 and its logarithm is zero. Both panels give $t=\ln(9)/0.4\approx5.49$ weeks. This is also the time of fastest growth, as predicted from the rate graph in 19A.

**A data test.** With a proposed ceiling of 100, plot $\ln(P/(100-P))$ against time. A persistent bend in that plot calls the constant coefficient or the proposed ceiling into question. Values exactly at either endpoint need separate treatment.

## 3. What if the source changes with time?

The input to a different store rises as $P(t)=2t$ W, with $t$ in seconds. The loss coefficient is 1 per second and $S(0)=0$. Its equation is $S'+S=2t$. The term $2t-S$ cannot be split into a product of a time factor and a state factor.

Try multiplying the equation by a function $\mu(t)$. We want the left side $\mu S'+\mu S$ to equal the product derivative $\mu S'+\mu'S$. That happens if $\mu'=\mu$. Choose $\mu=e^t$.

$$
(e^tS)'=2te^t,\qquad
e^tS(t)-S(0)=\int_0^t 2se^s\,ds=2(t-1)e^t+2.
$$

One integration by parts gives the last expression. Divide by $e^t$ to get $S=2t-2+2e^{-t}$. Its derivative is $2-2e^{-t}$. Adding $S$ recovers $2t$, and $S(0)=0$.

![The rising balance level and the actual store, followed by the gap that approaches two joules]({{graph:19b-ramp}})

*Read the gap.* Freezing the input at the current value would give a balance level $2t$ J. The actual energy trails it by $2(1-e^{-t})$ J. The gap approaches 2 J while the store keeps growing. There is no constant equilibrium for the full time-dependent equation.

### Recover the weighting rule in 16C2

For $S'+kS=P(t)$ and constant $k>0$, the same product argument gives

$$
S(t)=S(0)e^{-kt}+\int_0^t e^{-k(t-s)}P(s)\,ds.
$$

The first term is what survives from the initial store. The integral adds the surviving part of every later deposit. Setting $P=6$, $k=1$ and $S(0)=0$ reproduces Example 1. With the source switched off, the first term alone remains if we reset the clock at shutdown.

## 4. One tank, two possible unknowns

A 100 L tank starts with fresh water. Brine enters at 5 L/min with 2 g/L of salt. The well-mixed outflow is 3 L/min. The tank holds 140 L. At what concentration does it reach the rim?

The volume is $V=100+2t$, valid through minute 20. For mass $M$ in grams the balance from 19A is

$$
M'+\frac{3}{100+2t}M=10,\qquad M(0)=0.
$$

The integrating factor is $\exp(\int_0^t 3/(100+2s)\,ds)=(V/100)^{3/2}$. Multiplication would turn the left side into a product derivative. There is also a shorter route.

Let $c=M/V$ be the concentration. Differentiating $M=cV$ accounts for the growing volume.

$$
Vc'+2c=10-3c,\qquad
\frac{c'}{2-c}=\frac5{100+2t}.
$$

Integrating from the fresh start gives $-\ln((2-c)/2)=(5/2)\ln(V/100)$. Therefore

$$
c(t)=2\left[1-\left(\frac{100}{100+2t}\right)^{5/2}\right],
\qquad M(t)=V(t)c(t).
$$

At the rim, $c(20)\approx1.138$ g/L and $M(20)\approx159.3$ g. The inlet supplied 200 g. About 40.7 g left through the outlet.

**Check the exponent.** The mass equation contains the outflow rate 3. The concentration equation contains the inflow rate 5. The missing 2 is the volume change. Choosing a different unknown changes which cancellation is visible.

## 5. Where must a formula stop?

An idealized positive feedback obeys $y'=y^2$, $y(0)=2$. The equilibrium $y=0$ does not fit. Along the nonzero solution, $(1/y)'=-1$, so

$$
\frac1y=\frac12-t,\qquad y(t)=\frac2{1-2t}.
$$

![A positive solution diverges at one half while its reciprocal reaches zero]({{graph:19b-horizon}})

The formula has a negative branch for $t>1/2$. That branch also satisfies the equation, but no continuous solution through the starting point can cross the vertical asymptote. The largest mathematical interval containing zero is $(-\infty,1/2)$. A forward prediction uses $0\le t<1/2$.

Compare the tank. Its formula remains finite after 20 minutes, yet the apparatus has reached capacity. Always check both the mathematical interval and the operating conditions.

## What we just did

| After isolating the derivative | First move | Protect against |
|---|---|---|
| $y'=a(t)b(y)$ | Find roots of $b$ before integrating $y'/b(y)$ | Lost equilibria and signs |
| $y'+p(t)y=q(t)$ | Multiply by $\mu=e^{\int p(t)\,dt}$ | Omitting the final division by $\mu$ |
| A changing denominator is a physical volume | Try the amount and the concentration | Forgetting the derivative of volume |
| A formula has poles or a device has limits | Select the interval containing the initial time | Jumping to another branch |

The two method families overlap. For $y'=a-by$ with constant coefficients, either separation or a product derivative works. For a general linear equation on an interval of continuous coefficients, choosing $\mu(t)=\exp(\int_{t_0}^t p(s)\,ds)$ makes $\mu(t_0)=1$. The initial condition enters directly when integrating $(\mu y)'=\mu q$.

## Basic drills

**B1.** Solve $y'=-3y$ with $y(0)=5$. When is half the initial amount left?

<details>
<summary>Hint</summary>

Work with $y(t)/5$.

</details>

[Worked solution](solutions/19B-solutions.md#b1)

**B2.** For $y'=y(4-y)$, which solutions would division by $y(4-y)$ remove? Classify each using nearby signs.

<details>
<summary>Hint</summary>

Test a negative value, a value between the roots and one above both.

</details>

[Worked solution](solutions/19B-solutions.md#b2)

**B3.** Find an integrating factor for $ty'+2y=t^2$ on $t>0$. Show the resulting product derivative.

<details>
<summary>Hint</summary>

Divide by $t$ first.

</details>

[Worked solution](solutions/19B-solutions.md#b3)

**B4.** A store has $S'=6-S$ with $S(0)=9$. When does it first reach 7 J?

<details>
<summary>Hint</summary>

Track the excess above 6 J.

</details>

[Worked solution](solutions/19B-solutions.md#b4)

## Intermediate drills

**I1.** Solve $y'=2t(1+y^2)$ with $y(0)=1$ and give the largest open interval through zero.

<details>
<summary>Hint</summary>

Integrate to an angle and locate the nearest poles on both sides.

</details>

[Worked solution](solutions/19B-solutions.md#i1)

**I2.** Solve $y'+2y=4t$ with $y(0)=3$. Check the initial slope.

<details>
<summary>Hint</summary>

A linear particular solution can also help check the integrating factor calculation.

</details>

[Worked solution](solutions/19B-solutions.md#i2)

**I3.** A service has ceiling 200 and starts with 40 users. After 3 weeks it has 100. Assuming logistic growth, find the coefficient and the count at week 6.

<details>
<summary>Hint</summary>

Compare the ratios of users to nonusers every three weeks.

</details>

[Worked solution](solutions/19B-solutions.md#i3)

**I4.** A store starts empty and satisfies $S'+S=4$ until second 2. Then the source goes off. Find $S(3)$ and say which of $S,S'$ jumps at shutdown.

<details>
<summary>Hint</summary>

Use the level at shutdown as the next initial value.

</details>

[Worked solution](solutions/19B-solutions.md#i4)

## Advanced drills

**A1.** A 60 L tank contains 30 g of salt. Fresh water enters at 2 L/min and mixed liquid leaves at 4 L/min. Find mass and concentration before emptying.

<details>
<summary>Hint</summary>

The same volume change appears in both the coefficient and the stopping time.

</details>

[Worked solution](solutions/19B-solutions.md#a1)

**A2.** Solve $ty'+2y=t^2$ with $y(1)=1$. Which initial value at 1 would instead give a solution smooth through 0?

<details>
<summary>Hint</summary>

Inspect the coefficient of the inverse power.

</details>

[Worked solution](solutions/19B-solutions.md#a2)

**A3.** For $y'=y^2$ with $y(0)=-2$, compare the forward behaviour and maximal interval with Example 5.

<details>
<summary>Hint</summary>

Use $(1/y)'=-1$ and keep the initial sign.

</details>

[Worked solution](solutions/19B-solutions.md#a3)

**A4.** Two empty stores have $S'+S=P(t)$ and the same total input of 6 J over two seconds. A receives 6 W only in the first second. B receives 6 W only in the last. Compare the final energies and explain the ratio.

<details>
<summary>Hint</summary>

Shift the same one-second charging experiment by one second.

</details>

[Worked solution](solutions/19B-solutions.md#a4)

## Vocabulary

- **Separable equation** · the time and state factors can be placed on opposite sides before integration.
- **Integrating factor** · a multiplier that exposes a product derivative or a total differential.
- **Logistic growth** · growth proportional to both the current population and the unfilled fraction.
- **Maximal interval** · the largest connected time interval through the initial point on which that solution exists.

[19C](19C-advanced-first-order.md) develops the idea behind switching from mass to concentration. A suitable variable can reveal a much simpler equation.

[19A](19A-ode-modeling.md) · **19B** · [19C](19C-advanced-first-order.md) · [19D](19D-higher-order-numerical.md) · [19E](19E-linear-systems-phase-portraits.md)
