# Session 16C1 — What can a rate recover?

**Phase 2 · Calculus in context · 60 min**

[14D1 — What does a slope measure?](14D1-derivative-interpretation.md) · [14D2 — Which changes reach the output?](14D2-advanced-derivative-interpretation.md) · **16C1** · [16C2 — What belongs in each slice?](16C2-advanced-integral-interpretation.md)

The depth gauge from 14D1 has failed. The flow meter still works. Can you tell when the tank is fullest? Can you tell whether it overflows? The two questions need different evidence.

*Before you start* · Use definite integrals from [16A](16A-integration-fundamentals.md) and substitution from [16B](16B-advanced-integration.md). For each reconstruction, list the interval and any starting value you need.

## 1. Recover a water level from a flow record

The meter reports $Q(t)=6-t$ cubic metres per minute from minute 0 to minute 8. One short interval of length $\Delta t$ contributes about $Q(t)\Delta t$ cubic metres. Above zero, these contributions fill the tank. Below zero, they drain it.

![Net flow has positive and negative triangles while volume peaks at minute six]({{graph:16c1-flow}})

*Count the triangles first.* The first six minutes add $6(6)/2=18$ cubic metres. The last two remove $2(2)/2=2$. The tank ends 16 cubic metres above its starting volume. The maximum occurs at minute 6 regardless of the starting amount, assuming the flow record includes all gains and losses.

An inspection log gives $V(0)=10$ cubic metres. Now we can reconstruct the whole record.

$$
V(t)=10+\int_0^t(6-u)\,du=10+6t-\frac{t^2}{2}.
$$

Peak volume is 28 cubic metres. A 27-cubic-metre tank would reach capacity before minute 6. If the meter excludes overflow, the model must change once the rim is reached.

Divide by the 10-square-metre base to recover $h(t)=1+0.6t-0.05t^2$. Differentiate that depth and multiply by 10. We are back at the original flow meter reading.

**Why does this work?** Increasing the upper limit from $t$ to $t+s$ adds a thin strip of signed area. Its area divided by $s$ is the average flow on that strip. As $s$ shrinks, continuity makes that average approach $Q(t)$. A starting constant contributes no slope.

## 2. Did a cart that came back travel zero metres?

The rail cart in 14D1 has $v(t)=4-2t$ m/s on $[0,4]$. A position tracker adds signed steps. An odometer counts the length of every step.

$$
\int_0^4 v(t)\,dt=4-4=0\ \mathrm{m},
\qquad
\int_0^4 |v(t)|\,dt=4+4=8\ \mathrm{m}.
$$

![Velocity cancels across the turn and speed counts both triangles]({{graph:16c1-trip}})

*Look for the turn before integrating.* Split at $t=2$. Taking the absolute value after integration gives zero and erases the trip. Starting at 8 m the cart reaches 12 m and returns to 8 m. Starting at 50 m it would travel the same distance.

A related distinction matters for the tank. Integrating $|Q|$ gives 20 cubic metres of absolute net change. If inlet and outlet run together, the total water passing through both pipes can be much larger.

## 3. Weigh a piece of cable between two marks

A spool has marks along its length. Density at mark $x$ is $\lambda(x)=2+0.2x$ kg/m. A customer wants the section between the 2 m and 5 m marks. The scale is broken.

A strip of width $dx$ contributes $\lambda(x)\,dx$ kg. A three-metre piece whose density rises linearly from 2.4 to 3 kg/m has mass equal to a trapezoid.

$$
\int_2^5 (2+0.2x)\,dx
=\left[2x+0.1x^2\right]_2^5=12.5-4.4=8.1\ \mathrm{kg}.
$$

![The area from two to five equals the rise in cumulative mass]({{graph:16c1-mass}})

*Check the scale.* Three metres at the endpoint densities would give 7.2 and 9 kg. The answer lies between them. The exact mean density is $8.1/3=2.7$ kg/m. Averaging endpoint heights works here because the density is linear.

A scale with a fixed offset would shift the entire cumulative curve vertically. Subtracting the two readings still gives 8.1 kg.

## 4. Count deliveries within a window

The delivery model from 14D1 gives density $f(t)=e^{-t/4}/4$ per hour for $t\ge0$. The dispatcher asks how many of 1,000 parcels arrive between hours 4 and 8.

$$
\int_4^8 \frac14 e^{-t/4}\,dt
=\left[-e^{-t/4}\right]_4^8=e^{-1}-e^{-2}\approx0.2325.
$$

![An area under the delivery density matches a vertical difference in delivered fraction]({{graph:16c1-parcels}})

*Use the other panel to check.* $F(8)-F(4)$ gives the same fraction. Expect about 233 deliveries. Among the parcels still waiting at hour 4, the corresponding fraction is $(e^{-1}-e^{-2})/e^{-1}=1-e^{-1}\approx63.2\%$.

The density has units of inverse hours. Multiplication by a time width makes a probability. A single height does not tell us how many parcels arrive in a window.

## 5. What if we only have samples?

A battery monitor records charging power at uneven times. Positive values mean energy enters storage. Assume no losses.

| Time (h) | 0 | 1 | 3 | 4 |
|---|---|---|---|---|
| Power (kW) | 0 | 4 | 2 | 0 |

Between readings assume power changes linearly. The three trapezoids contribute $1(0+4)/2=2$, $2(4+2)/2=6$ and $1(2+0)/2=1$ kWh. Total input is 9 kWh and the time average is 2.25 kW.

The arithmetic mean of the four readings is 1.5 kW. It gives the same weight to every sample even though the clock spent two hours on the middle interval. A brief unrecorded spike would also change the true energy. State the interpolation assumption alongside the estimate.

## What we just did

For continuous $r$ and a quantity $S$ with $S'=r$, the two directions of the fundamental theorem answer different questions.

$$
\frac{d}{dx}\int_a^x r(u)\,du=r(x),
\qquad
\int_a^b S'(x)\,dx=S(b)-S(a).
$$

| Request | Operation | Extra information |
|---|---|---|
| Final level | Add signed change to initial level | One known level |
| Distance travelled | Integrate speed | Direction changes if starting from signed velocity |
| Mean rate | Divide signed change by interval length | A nonzero interval |
| Total inflow | Integrate the inlet rate | Separate meter if outlets run simultaneously |

**Checkpoint.** With only $S'(t)$, can you decide when $S$ is largest on a closed interval? Yes, compare accumulated changes from the same starting point, including the endpoints. To report the maximum value itself, recover one level.

## Basic drills

**B1.** A store begins with 80 units and net sales remove 3 units per hour for 5 hours. Find the signed inventory change and closing stock.

<details>
<summary>Hint</summary>

Write the inventory rate with a sign.

</details>

[Worked solution](solutions/16C1-solutions.md#b1)

**B2.** Use $Q=6-t$ from Example 1. What is the change from minute 5 to minute 7?

<details>
<summary>Hint</summary>

Compare the two small triangles.

</details>

[Worked solution](solutions/16C1-solutions.md#b2)

**B3.** A uniform wire has density 0.8 kg/m. What mass lies between marks 3 and 8 m?

<details>
<summary>Hint</summary>

Use the width of the requested interval.

</details>

[Worked solution](solutions/16C1-solutions.md#b3)

**B4.** A parcel delivery curve reads 0.25 at noon and 0.85 at 6 pm. How many deliveries are expected between these times out of 500 original parcels?

<details>
<summary>Hint</summary>

Subtract cumulative fractions.

</details>

[Worked solution](solutions/16C1-solutions.md#b4)

## Intermediate drills

**I1.** For the rail cart on $[1,4]$, find displacement, distance and average speed.

<details>
<summary>Hint</summary>

Split at the sign change.

</details>

[Worked solution](solutions/16C1-solutions.md#i1)

**I2.** The cable in Example 3 is cut from mark 5 to mark 7. Find its mass and average density.

<details>
<summary>Hint</summary>

Integrate before dividing by length.

</details>

[Worked solution](solutions/16C1-solutions.md#i2)

**I3.** A meter gives $S'=2t-6$ litres per hour and $S(4)=12$ L. Recover $S(0)$ and find the minimum on $[0,5]$.

<details>
<summary>Hint</summary>

Work backwards from hour 4.

</details>

[Worked solution](solutions/16C1-solutions.md#i3)

**I4.** Power readings at 0, 2 and 5 h are 1, 3 and 1 kW. Estimate energy and mean power with straight segments.

<details>
<summary>Hint</summary>

Account for the unequal interval lengths.

</details>

[Worked solution](solutions/16C1-solutions.md#i4)

## Advanced drills

**A1.** Two pipes have nonnegative rates with difference $Q=6-t$ on $[0,8]$. Give two possible inlet and outlet pairs and their total inflows.

<details>
<summary>Hint</summary>

Add the same constant to both rates.

</details>

[Worked solution](solutions/16C1-solutions.md#a1)

**A2.** Use the ticket slope $R'=120-4p$ to compare revenue at prices 20 and 40. Find the gain from 20 to 30. Can the slope alone give $R(30)$?

<details>
<summary>Hint</summary>

Draw triangles on either side of 30.

</details>

[Worked solution](solutions/16C1-solutions.md#a2)

**A3.** A probability density is $ct$ on $[0,2]$ hours and zero elsewhere. Find $c$, the probability in the last hour and the median time.

<details>
<summary>Hint</summary>

The total area is one and half of it lies before the median.

</details>

[Worked solution](solutions/16C1-solutions.md#a3)

**A4.** Only the power readings at 0 and 2 h are known, both 1 kW. Construct a constant and a curved nonnegative record with different energies.

<details>
<summary>Hint</summary>

Add a term vanishing at both endpoints.

</details>

[Worked solution](solutions/16C1-solutions.md#a4)

## Vocabulary

- **Signed accumulation** · the sum of contributions with their directions preserved.
- **Baseline** · one known value used to locate the whole cumulative curve.
- **Time average** · $\int_a^b r(t)\,dt/(b-a)$ for $a<b$.
- **Trapezoidal rule** · integrate straight segments between consecutive samples.

[14D1 — What does a slope measure?](14D1-derivative-interpretation.md) · [14D2 — Which changes reach the output?](14D2-advanced-derivative-interpretation.md) · **16C1** · [16C2 — What belongs in each slice?](16C2-advanced-integral-interpretation.md)
