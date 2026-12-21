# Session 19A — Building a rate model

**Phase 2 · Differential equations · 75 min**

**19A** · [19B](19B-first-order-solution.md) · [19C](19C-advanced-first-order.md) · [19D](19D-higher-order-numerical.md) · [19E](19E-linear-systems-phase-portraits.md)

A power meter reads 6 W for three seconds. A perfect store would gain 18 J. The device in [16C2](16C2-advanced-integral-interpretation.md) retains only about 5.70 J. What could a meter measure **right now** to predict what happens next?

*Before you start* · Recall how [14D](14D-relation-lens.md) compares models by changing scales, and how [16C1](16C1-integral-interpretation.md) recovers a level from a known rate. Here the current level helps determine the rate itself.

## 1. A store that loses energy as it fills

Let $S(t)$ be the stored energy in joules at time $t$ seconds. A test shows that at 2 J the device leaks 2 W. At 5 J it leaks 5 W. Adopt a proportional loss model with power $kS$ with $k=1$ per second. The source supplies $P=6$ W.

During a short interval of length $h$, the input adds $Ph$ joules and the loss removes approximately $kS(t)h$ joules. Divide the change by $h$ and let $h$ shrink.

$$
\frac{S(t+h)-S(t)}{h}\approx P-kS(t)
\quad\Longrightarrow\quad S'=P-kS.
$$

The derivative has units J/s, as do both terms on the right. From now on, equations with numerical coefficients use the stated units. Starting empty gives $S'=6-S$ and $S(0)=0$.

| Energy now (J) | Input (W) | Loss (W) | Net rate (J/s) |
|---|---|---|---|
| 0 | 6 | 0 | 6 |
| 4 | 6 | 4 | 2 |
| 6 | 6 | 6 | 0 |
| 8 | 6 | 8 | −2 |

![Short slope segments above and below 6 J and three possible energy histories]({{graph:19a-balance}})

*Read a row of the left panel.* At 4 J every short segment slopes up at 2 J/s, regardless of the time. A solution curve must follow those slopes. On the right, changing the initial energy chooses a different curve through the same field.

We can check the curve from 16C2 without knowing how to find it. For $S=6(1-e^{-t})$, the derivative is $6e^{-t}$ and the balance gives $6-S=6e^{-t}$. The initial reading is zero. At $t=3$ this gives $S(3)\approx5.70$ J, agreeing with the weighted integral in 16C2.

**What the check establishes.** The formula solves the proposed equation. To test the equation itself, take new measurements. A loss of 15 W at 8 J would contradict the assumed proportionality even if our algebra were perfect.

## 2. The same feedback in a cup, a tank and a coil

Coffee starts at 80 °C in a room at 20 °C. It initially cools at 6 °C/min. Suppose the cooling rate is proportional to the temperature gap. The initial gap is 60 °C, so the coefficient is $6/60=0.1$ per minute. At 50 °C the model predicts $T'=-3$ °C/min.

Now consider a well-mixed 100 L tank. Brine enters at 5 L/min with concentration 2 g/L. An equal flow leaves. The inlet brings 10 g/min. If the tank holds $M$ grams, each outgoing litre carries $M/100$ grams. Therefore

$$
M'=10-\frac{5M}{100}=0.05(200-M).
$$

A third system is a series circuit. The supply voltage equals the sum of a resistive drop $RI$ and an inductive drop $LI'$. With 12 V, resistance 3 ohms and inductance 6 H, $6I'+3I=12$. Current changes at $I'=0.5(4-I)$ amperes per second.

| Quantity $y$ | Long-run level $y_*$ | Time scale $\tau$ | Rate law |
|---|---|---|---|
| Stored energy | 6 J | 1 s | $S'=6-S$ |
| Coffee temperature | 20 °C | 10 min | $T'=(20-T)/10$ |
| Salt mass | 200 g | 20 min | $M'=(200-M)/20$ |
| Current | 4 A | 2 s | $I'=(4-I)/2$ |

For every row, the signed gap $g=y-y_*$ obeys $g'=-g/\tau$. Differentiating $g(0)e^{-t/\tau}$ confirms that it fits. One time scale leaves $1/e$ of the initial gap. This is the cooling comparison in 14D read in reverse. Here the balance predicts the shape of the graph.

![Temperature falls and salt mass rises while both signed gaps shrink by the same fraction]({{graph:19a-clocks}})

*Predict before calculating.* With fresh water initially, the tank reaches $200(1-e^{-1})\approx126.4$ g after 20 minutes. The cup reaches $20+60/e\approx42.1$ °C after 10 minutes. Neither has reached its target.

## 3. Two growth laws that nearly agree at first

A service launches with 10 active users. In a continuous approximation, each active user attracts 0.4 new users per week on average, with no departures. That gives $P'=0.4P$. The curve $10e^{0.4t}$ doubles in $\ln 2/0.4\approx1.73$ weeks.

If the service counts referrals only once each week, the alternative rule is $P_{n+1}=1.4P_n$. The continuous model predicts $10e^{0.4}\approx14.92$ at week 1, while the weekly rule predicts 14. To match that weekly factor exactly, use a continuous coefficient $\ln(1.4)$ per week.

Now suppose only 100 people can join, and invitations reach a random member of that group. The eligible fraction is $1-P/100$. Multiplying by that fraction gives

$$
P'=0.4P(1-P/100).
$$

At 10 users this gives 3.6 new users per week instead of 4. At 90 users it also gives 3.6. The largest absolute gain occurs at 50 users because the rate equals $10-0.004(P-50)^2$. The gain **per user**, $P'/P$, decreases throughout the positive range.

![Exponential and limited growth separate over time and the limited growth rate peaks at 50 users]({{graph:19a-growth}})

*Read the horizontal axes.* The left panel advances time. The right panel asks for the slope at a given population. The highest point on the right corresponds to the steepest part of the blue curve on the left.

## 4. Can the system recover after a disturbance?

Imagine a resource that replenishes according to the same limited-growth law, measured in tonnes and weeks. A team removes 6.4 tonnes per week whenever the resource is available. Its new rate is

$$
F(P)=0.4P(1-P/100)-6.4=-0.004(P-20)(P-80).
$$

At 20 and 80 tonnes the gains balance the removals. Test a point in each interval.

| Current stock | Sign of $F$ | Direction over time |
|---|---|---|
| Between 0 and 20 | Negative | Towards depletion |
| Between 20 and 80 | Positive | Towards 80 |
| Above 80 | Negative | Towards 80 |

A stock of 21 recovers, but a stock of 19 declines. Both rates vanish exactly at 20 and 80, yet only 80 attracts nearby stocks from both sides. This sign chart is a **phase line**. It describes motion along the stock axis.

If removal reaches 10 tonnes per week, the two roots meet at 50. The rate becomes $-0.004(P-50)^2$. A stock just above 50 approaches it, while a stock just below falls further. A zero derivative of the rate at a balance point calls for a sign check.

At zero stock the constant-removal rule must stop. Negative tonnes would describe a failure of the model.

## 5. Which model can actually reach zero?

Two vessels start at a depth of 4 m. Their initial depth rates are both $-2$ m/min. One pump removes water at a rate proportional to depth. The other vessel drains by gravity through a small opening, with constant horizontal area and a rate proportional to the square root of depth.

| Model | Proposed depth while positive | Time to empty |
|---|---|---|
| $h'=-h/2$ | $4e^{-t/2}$ | No finite time |
| $h'=-\sqrt h$ | $(2-t/2)^2$ | 4 min |

For the second vessel, the derivative is $-(2-t/2)$ and the right side is $-|2-t/2|$. These agree only up to minute 4. Continuing the parabola past that point would make water return. Use $h=0$ afterwards for an empty vessel with no inflow.

A second measurement can distinguish the models. At depth 1 m the pump predicts $-0.5$ m/min and gravity predicts $-1$ m/min. This is the same experimental question as the two demand curves in 14D.

## What we just did

Choose the quantity whose current value you need. Draw its gains and losses, convert every term to the same units per time, and write one starting value. Before solving, inspect zero rates, signs and physical boundaries. After solving, test the derivative and the starting value separately. A new measurement tests the model.

The equation $y'=F(t,y)$ assigns a slope at each allowed pair $(t,y)$. The integral statement $y(t)=y(0)+\int_0^t F(s,y(s))\,ds$ expresses the same balance for a continuous rate. The unknown history appears inside the integral. [19B](19B-first-order-solution.md) shows how to recover it in several important cases.

## Basic drills

**B1.** A store receives 8 W and loses 0.25 W per joule stored. Write its equation, find its balance level and predict its rate at 20 J.

<details>
<summary>Hint</summary>

The loss coefficient has units of inverse seconds.

</details>

[Worked solution](solutions/19A-solutions.md#b1)

**B2.** A cup at 65 °C in a 25 °C room initially cools at 4 °C/min. Predict the rate at 35 °C under the same gap law.

<details>
<summary>Hint</summary>

Divide the initial rate magnitude by the initial gap.

</details>

[Worked solution](solutions/19A-solutions.md#b2)

**B3.** A 50 L tank receives 2 L/min at 3 g/L. It drains at the same rate. Write the salt balance and find its equilibrium mass.

<details>
<summary>Hint</summary>

The outgoing concentration changes with the contents.

</details>

[Worked solution](solutions/19A-solutions.md#b3)

**B4.** For $y'=4-y$, test $y=4+3e^{-t}$ against the equation and the condition $y(0)=1$.

<details>
<summary>Hint</summary>

Check two claims independently.

</details>

[Worked solution](solutions/19A-solutions.md#b4)

## Intermediate drills

**I1.** A circuit has $4I'+2I=10$ and $I(0)=0$ in SI units. Give its target, time scale and current after one time scale.

<details>
<summary>Hint</summary>

Isolate the derivative and compare with $(I_*-I)/\tau$.

</details>

[Worked solution](solutions/19A-solutions.md#i1)

**I2.** A population grows by 25% every two days. Find a constant continuous growth coefficient matching the observations, then its doubling time.

<details>
<summary>Hint</summary>

Set $e^{2r}=1.25$.

</details>

[Worked solution](solutions/19A-solutions.md#i2)

**I3.** For $P'=0.3P(1-P/60)$, find the maximum growth rate and the signs on both sides of 60 for positive $P$.

<details>
<summary>Hint</summary>

Complete the square in $P$.

</details>

[Worked solution](solutions/19A-solutions.md#i3)

**I4.** At $t=1$, a slope field has $y'=t-y$. Compare the slopes at heights 0, 1 and 2. Is $y=t$ a solution?

<details>
<summary>Hint</summary>

A curve passing through the zero-slope points must still have the prescribed tangent.

</details>

[Worked solution](solutions/19A-solutions.md#i4)

## Advanced drills

**A1.** A device follows $S'=P-kS$. The rate is 5 J/s at 2 J and 1 J/s at 10 J. Recover $P,k$ and predict the balance level.

<details>
<summary>Hint</summary>

Subtract the two observations.

</details>

[Worked solution](solutions/19A-solutions.md#a1)

**A2.** Replace the harvest in Example 4 by 9.6 tonnes per week. Find both balances and classify them. What happens at a harvest of 10.1?

<details>
<summary>Hint</summary>

Use the completed square in Example 3.

</details>

[Worked solution](solutions/19A-solutions.md#a2)

**A3.** A vessel obeys $h'=-2\sqrt h$ with $h(0)=9$. Verify a formula up to emptying and extend it physically.

<details>
<summary>Hint</summary>

Try the square of a decreasing line.

</details>

[Worked solution](solutions/19A-solutions.md#a3)

**A4.** A well-mixed 100 L tank initially contains fresh water. Inflow is 5 L/min at 2 g/L and outflow is 3 L/min. A student uses Example 2 unchanged. Correct the model and identify a physical stopping time if the tank holds 140 L.

<details>
<summary>Hint</summary>

Track volume before writing the concentration.

</details>

[Worked solution](solutions/19A-solutions.md#a4)

## Vocabulary

- **State** · the information needed now, together with future inputs, to predict the system under the model.
- **Ordinary differential equation (ODE)** · a relation involving an unknown function of one independent variable and its derivatives.
- **Initial value problem** · an equation together with starting data.
- **Autonomous equation** · a rate law with no explicit time dependence.
- **Equilibrium** · a constant solution. Nearby trajectories reveal whether it attracts or repels.

**19A** · [19B](19B-first-order-solution.md) · [19C](19C-advanced-first-order.md) · [19D](19D-higher-order-numerical.md) · [19E](19E-linear-systems-phase-portraits.md)
