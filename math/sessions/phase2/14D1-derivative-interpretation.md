# Session 14D1 — What does a slope measure?

**Phase 2 · Calculus in context · 60 min**

**14D1** · [14D2 — Which changes reach the output?](14D2-advanced-derivative-interpretation.md) · [16C1 — What can a rate recover?](16C1-integral-interpretation.md) · [16C2 — What belongs in each slice?](16C2-advanced-integral-interpretation.md)

A technician reports that a reservoir is “filling at 4.” Before you size a pump, you need to know whether the sensor measures depth or volume, and which time unit the technician used. Start with a depth sensor.

*Before you start* · Use the power rule and tangent lines from [14A](14A-derivative-fundamentals.md). Keep a column for units beside your calculations.

## 1. Can the water rise while the pump slows down?

A vertical tank has a horizontal cross section of $10$ square metres. Its depth in metres after $t$ minutes is $h(t)=1+0.6t-0.05t^2$ for $0\le t\le 8$. There is one inlet and one outlet. A sensor reads 2.6 m at minute 4. Does that tell us which way the water is moving?

Compare the readings on either side. At minutes 3 and 5 they are 2.35 and 2.75 m. The average rise is $(2.75-2.35)/2=0.20$ m/min. To isolate minute 4, shrink a forward step $s$.

$$
\frac{h(4+s)-h(4)}{s}=0.2-0.05s \longrightarrow 0.2.
$$

The two answers agree here because the symmetric difference of a quadratic cancels its quadratic term. A one-minute **forward** step gives only 0.15 m of rise.

![Depth peaks at minute six while the depth rate crosses zero]({{graph:14d1-depth}})

*Read across at minute 4.* The depth curve still climbs. Its slope has already fallen from 0.6 to 0.2 m/min. At minute 6 the inlet and outlet balance. The water is deepest just then.

Volume is $V=10h$, so $V'(4)=10(0.2)=2$ cubic metres per minute. That is **net** inflow. An inlet of 5 and an outlet of 3 would fit. So would 12 and 10. If the outlet stays at 4 cubic metres per minute, the inlet slows from 10 to 6 over the first four minutes and the water still rises. Without a second meter, a falling net rate alone cannot tell us whether the pump slowed.

## 2. Can a cart travel faster with negative acceleration?

A cart travels along a rail. Its position in metres is $x(t)=8+4t-t^2$ for the first four seconds. Mark the positive direction to the right.

| Time (s) | Position (m) | Velocity (m/s) | Acceleration (m/s²) |
|---|---|---|---|
| 1 | 11 | 2 | −2 |
| 2 | 12 | 0 | −2 |
| 3 | 11 | −2 | −2 |

The two visits to 11 m look identical in a photograph. Differentiating gives $v=4-2t$, so the second visit is leftward. At $t=3$, another tenth of a second changes velocity from $-2$ to $-2.2$ m/s. Speed increases.

![Signed velocity descends through zero and speed turns upward]({{graph:14d1-cart}})

*Cover the right panel.* Reflect the part below zero upward to predict speed. The corner at 2 s belongs to speed. The velocity still has a well-defined slope there.

For $v\ne 0$, equal signs of $v$ and $a$ mean increasing speed. At a stop, inspect both sides. Compare this with the tank. A zero rate can occur at a large value of the original quantity.

## 3. How much does a sensor reading tell us?

A light sensor produces $U(I)=6I/(I+2)$ volts for light level $I\ge0$ measured in calibrated units. At $I=2$ the output is 3 V. At $I=10$ it is 5 V. Which setting makes a small change easier to detect?

$$
U'(I)=\frac{6(I+2)-6I}{(I+2)^2}=\frac{12}{(I+2)^2}.
$$

At 2 the gain is $0.75$ V per unit. At 10 it is $1/12$ V per unit. The same small light change gives roughly nine times as much signal at the lower setting.

![A saturating response and its tangent near light level two]({{graph:14d1-sensor}})

*Try a step of 0.2 from 2.* The tangent predicts $3+0.75(0.2)=3.15$ V. The model gives $22/7\approx3.143$ V. The slope falls throughout the step, so the initial slope overstates the gain. For a step all the way to 10 the tangent predicts 9 V, beyond the 6 V ceiling.

## 4. How heavy is the cable near the cut?

The first $x$ metres of a cable have mass $M(x)=2x+0.1x^2$ kilograms, measured from the left end. A five-metre length has mass 12.5 kg. Should a technician expect the next 10 cm to add 0.25 kg?

That estimate uses the average $M(5)/5=2.5$ kg/m. The next piece comes from the thick end. Its local mass per metre is $M'(5)=2+0.2(5)=3$ kg/m. The estimate becomes $3(0.1)=0.30$ kg. Subtraction gives $M(5.1)-M(5)=0.301$ kg.

![Slope from the origin and tangent at five metres give distinct mass densities]({{graph:14d1-cable}})

*Compare the lines at 5 m.* Both pass through the same point. The line from the origin describes all five metres. The tangent describes the cut. In 16C1 we will start with a density profile and weigh a piece anywhere along the cable.

## 5. What does a steep probability curve predict?

Let $F(t)=1-e^{-t/4}$ be the fraction of parcels delivered within $t\ge0$ hours. Around hour 4, how many of 1,000 parcels should arrive in the next six minutes?

Six minutes is 0.1 h. The slope $F'(4)=e^{-1}/4\approx0.092$ per hour gives about $1000(0.092)(0.1)=9.2$ arrivals. The exact expected count is $1000e^{-1}(1-e^{-0.025})\approx9.08$.

The slope uses the original 1,000 parcels as its reference. Among parcels still waiting at hour 4, the fraction delivered over the same interval is $1-e^{-0.025}\approx2.47\%$. Changing the reference group changes the question.

## What we just did

| What moves along the horizontal axis? | What accumulates? | What does the slope give? |
|---|---|---|
| Time | Water volume | Net flow in cubic metres per minute |
| Time | Signed position change | Velocity in metres per second |
| Cable length | Mass | Local density in kilograms per metre |
| Deadline | Delivered fraction | Probability density per hour |

The sensor adds a different use. Light is a setting we vary, and the slope measures how strongly the device responds. A clock is optional.

For a small step, write $\Delta y\approx y'(a)\Delta x$. Read the units after multiplication. Check whether the slope rises or falls over the proposed interval before trusting the estimate.

**Checkpoint.** A display shows a positive value, a negative slope and a positive second derivative. Sketch it. One possibility is $y=e^{-x}$. The display is falling more slowly as time passes.

## Basic drills

**B1.** A tank contains $V(t)=40+8t-t^2$ litres at minute $t$. Give the amount, net flow and change of flow at minute 3.

<details>
<summary>Hint</summary>

Differentiate twice and keep the time units.

</details>

[Worked solution](solutions/14D1-solutions.md#b1)

**B2.** A lift has velocity $-3$ m/s and acceleration $1$ m/s². Up is positive. Describe its motion.

<details>
<summary>Hint</summary>

What happens to the magnitude of the velocity?

</details>

[Worked solution](solutions/14D1-solutions.md#b2)

**B3.** Mass up to $x$ metres is $x+0.5x^2$ kg. Compare average and local densities at 4 m.

<details>
<summary>Hint</summary>

Divide by length once, differentiate once.

</details>

[Worked solution](solutions/14D1-solutions.md#b3)

**B4.** A sensor has gain 0.4 V per degree Celsius. Estimate the effect of a fall of 0.3 degrees.

<details>
<summary>Hint</summary>

Use a signed step.

</details>

[Worked solution](solutions/14D1-solutions.md#b4)

## Intermediate drills

**I1.** Use the tank in Example 1. Estimate the depth at 4.5 min from minute 4 and find the signed error, estimate minus actual.

<details>
<summary>Hint</summary>

Use the forward quotient with $s=0.5$.

</details>

[Worked solution](solutions/14D1-solutions.md#i1)

**I2.** For the cart, find the two times at position 8 m. Compare the velocities and speeds.

<details>
<summary>Hint</summary>

Factor $x(t)-8$.

</details>

[Worked solution](solutions/14D1-solutions.md#i2)

**I3.** For the light sensor, at which nonnegative input is the gain one quarter of its value at 2?

<details>
<summary>Hint</summary>

The denominator is squared.

</details>

[Worked solution](solutions/14D1-solutions.md#i3)

**I4.** At hour 2 a delivery curve has height 0.7 and slope 0.06 per hour. Estimate arrivals over 15 minutes among 2,000 original parcels and the fraction of waiting parcels this represents.

<details>
<summary>Hint</summary>

Count the waiting parcels first.

</details>

[Worked solution](solutions/14D1-solutions.md#i4)

## Advanced drills

**A1.** A smooth position has zero velocity at 0. Give one formula that reverses direction and one that continues forward.

<details>
<summary>Hint</summary>

Try consecutive powers of time around zero.

</details>

[Worked solution](solutions/14D1-solutions.md#a1)

**A2.** The tank in Example 1 drains at a constant 4 cubic metres per minute through its outlet. Recover inlet flow on the stated interval. Is it physically possible?

<details>
<summary>Hint</summary>

Net equals inlet minus outlet.

</details>

[Worked solution](solutions/14D1-solutions.md#a2)

**A3.** For the cable in Example 4, how long a forward cut starting at 5 m keeps the tangent estimate within 1 gram of the true mass?

<details>
<summary>Hint</summary>

Expand $M(5+s)-M(5)$ in kilograms.

</details>

[Worked solution](solutions/14D1-solutions.md#a3)

**A4.** A route tracker records only speed $2|t-1|$ for $0\le t\le2$. Construct two differentiable positions starting at 0 with different endpoints.

<details>
<summary>Hint</summary>

One traveller turns and the other keeps going.

</details>

[Worked solution](solutions/14D1-solutions.md#a4)

## Vocabulary

- **Local sensitivity** · output change per unit of input near one setting.
- **Linearization** · the tangent model $y(a)+y'(a)(x-a)$.
- **Density** · an amount per unit of a chosen variable, such as mass per metre.
- **Net flow** · inflow minus outflow in a common time unit.

**14D1** · [14D2 — Which changes reach the output?](14D2-advanced-derivative-interpretation.md) · [16C1 — What can a rate recover?](16C1-integral-interpretation.md) · [16C2 — What belongs in each slice?](16C2-advanced-integral-interpretation.md)
