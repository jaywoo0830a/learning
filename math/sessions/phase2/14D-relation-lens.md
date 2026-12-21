# Session 14D — The Relation Lens

**Phase 2 · Classical techniques · 75 min**

*How far can a prediction travel from one field to another?*

A driver and a network engineer each say, “If we go 20% faster, we will finish 20% sooner.” One moves a vehicle. The other moves data. Can a single calculation settle both claims?

Start with the derivative rules in [14B](14B-advanced-differentiation.md) and the second derivative in [14C](14C-higher-derivatives.md). For each pair below, write down **what changes, what stays fixed and what prediction the two systems share**.

## 1. A highway and a data cable

A driver has 120 km left. A server has 600 MB left to send. Assume constant speed on the road, constant throughput on the link and no fixed delays.

| | Highway | Data cable |
|---|---|---|
| Fixed amount | 120 km | 600 MB |
| Adjustable rate | $v$ km/h | $b$ MB/s |
| Time required | $T(v)=120/v$ hours | $D(b)=600/b$ seconds |
| Starting point | 60 km/h gives 2 h | 30 MB/s gives 20 s |
| After a 20% increase | 72 km/h gives $5/3$ h | 36 MB/s gives $50/3$ s |

The driver saves 20 minutes out of 120. The server saves $10/3$ seconds out of 20. Both save **one sixth** of the original time. Why did a 20% increase in rate save only about 16.7% in time?

The slopes at the two starting points look quite different.

$$
T'(60)=-\frac{120}{60^2}=-\frac1{30}
\quad\text{and}\quad
D'(30)=-\frac{600}{30^2}=-\frac23.
$$

The first is in hours per km/h. The second is in seconds per MB/s. Even converting the driver's output to minutes changes the first number from $-1/30$ to $-2$. Comparing their magnitudes would tell us little.

Instead, mark each starting rate as 1 and each starting time as 1. On the road let $u=v/60$. On the link let $u=b/30$. At the same multiplier $u>0$ the two predictions coincide.

$$
\frac{T(60u)}{T(60)}=\frac{120/(60u)}{120/60}
=\frac1u
=\frac{D(30u)}{D(30)}.
$$

![Road and transfer times on their own scales, with both starting points marked]({{graph:14d-fixed-work}})

*Read the marked points from left to right.* In both panels the rate doubles and time halves. The graphs use different units. Dividing by the starting values puts the two marked pairs at $(1,1)$ and $(2,1/2)$.

The slope of $1/u$ at 1 is $-1$. That gives the driver's reasoning a limited use. A **small** 1% rate increase saves approximately 1% of the time. For a 20% step, the tangent predicts a remaining fraction of $0.8$, while the curve gives $1/1.2=5/6$. Each extra unit of speed saves less time than the one before.

**Where the analogy breaks.** Add a fixed 10 s handshake to the transfer. Doubling throughput now changes total time from 30 s to 20 s. Only the part spent sending bytes gets cut in half. A traffic light has the same effect on a trip.

## 2. A circular floor and a moving cart

A builder increases a circular floor's radius from 3 m to 3.3 m. A lab cart of mass 4 kg speeds up from 5 m/s to 5.5 m/s. Before calculating, predict which output grows by the larger percentage, floor area or kinetic energy.

| | Floor | Cart |
|---|---|---|
| Formula | $A=\pi r^2$ | $K=\frac12 mv^2$ |
| Local slope | $dA/dr=2\pi r$ | $dK/dv=mv$ at fixed mass |
| At the starting point | $6\pi$ square metres per metre | $20$ joules per m/s |
| What the slope measures | Circumference | Magnitude of momentum |

The floor gains a thin ring. Its area is nearly the circumference times the added width. The cart gains energy as its speed changes. In this one-dimensional motion, the slope with respect to speed equals the magnitude of momentum.

For the floor, multiply the starting slope by the step. The estimate is $6\pi(0.3)=1.8\pi$ square metres, or 20% of the initial $9\pi$. The cart estimate is $20(0.5)=10$ J, also 20% of the initial 50 J.

![The shared square law and its tangent, followed by the error as a function of the fractional step]({{graph:14d-square}})

*Why does the tangent miss by the same fraction?* Give either input a fractional increase $s$. Its new value is $1+s$ times the old one. Both output ratios are

$$
(1+s)^2=1+2s+s^2.
$$

At $s=0.1$, the linear term contributes 20% and the remainder adds one percentage point. Both outputs grow by **21%**. The exact gains are $1.89\pi$ square metres and 10.5 J.

**Change the question.** If the builder instead buys 10% more floor area, the radius multiplier is $\sqrt{1.1}\approx1.0488$. The same reasoning gives the speed a cart can reach with 10% more kinetic energy at fixed mass. The direction of the question matters.

## 3. An enzyme and a light sensor

An enzyme processes a substrate at rate $R(c)=80c/(4+c)$ micromoles per minute. Concentration $c$ is measured in millimoles per litre. A light sensor produces $U(I)=6I/(2+I)$ volts at calibrated intensity $I$. Use nonnegative inputs and keep the enzyme amount and sensor settings fixed.

At $c=4$ the enzyme achieves 40 of its limiting 80. At $I=2$ the sensor delivers 3 of its limiting 6. These halfway points give us useful scales even though neither device ever reaches its ceiling at a finite input.

Let $u$ count multiples of the halfway input. Divide each output by its ceiling.

$$
\frac{R(4u)}{80}=\frac{u}{1+u}=\frac{U(2u)}6.
$$

At twice the halfway input both outputs reach two thirds of the ceiling. To get to 90%, solve $u/(1+u)=0.9$. It takes **nine** times the halfway input, so $c=36$ or $I=18$.

![The fraction of capacity rises while the gain from an extra unit falls]({{graph:14d-capacity}})

*Look at the slope on the left and the height on the right.* For $z=u/(1+u)$ we get $z'=1/(1+u)^2$. At $u=1$ the slope is $1/4$. At $u=3$ it is $1/16$. An equal small step in $u$ now buys only a quarter of the response.

Here the vertical scale is the ceiling, unlike the starting value in the highway example. A slope of $1/4$ at the halfway point means a step of $0.01$ in $u$ adds about $0.0025$ of capacity. Relative to the **current** output of $0.5$, that is about 0.5%.

**What can we infer?** This model lets us transfer a calibration calculation to an enzyme experiment. The agreement of the curves alone cannot establish how the sensor is built or which molecular steps occur.

### A different connection when one output becomes the next input

Suppose the sensor feeds a data logger. The logger assigns 200 counts per volt and rounds to the nearest whole count. Trace the signal from optics through electronics to the stored number.

$$
I \longrightarrow U(I) \longrightarrow N=200U(I) \longrightarrow \text{rounded count}.
$$

At $I=2$, the sensor gives 3 V, so the logger stores 600. Before rounding, the two conversions multiply.

$$
\frac{dN}{dI}
=\underbrace{200}_{\text{counts per volt}}
\underbrace{\frac{12}{(2+I)^2}}_{\text{volts per light unit}}
=150\ \text{counts per light unit at } I=2.
$$

The volt units cancel. A small increase of 0.01 light unit predicts about 1.5 extra counts before rounding. The formula gives $N(2.01)\approx601.496$, so the logger actually stores 601. The rounded record is a staircase. Its slope is zero between jumps and undefined at the jumps.

The enzyme and sensor share a shape. The sensor and logger share a physical signal. In the first comparison we rescale axes to transfer a prediction. In the second we multiply slopes to follow a change through connected devices.

## 4. Cooling coffee and a discharging capacitor

A cup starts at 80 °C in a 20 °C room. Its temperature after $t$ minutes is $T(t)=20+60e^{-t/10}$. A capacitor starts at 12 V and discharges as $V(s)=12e^{-s/2}$ after $s$ seconds. Assume constant room temperature and fixed circuit components.

After 10 minutes the coffee is about 42.1 °C. After 2 seconds the capacitor is about 4.41 V. Dividing the coffee temperature by 80 gives about 0.526. Dividing voltage by 12 gives about 0.368. Did the analogy fail?

The coffee approaches 20 °C. Measure the **gap** above that level. Differentiating both records reveals what controls the rate.

$$
T'(t)=-\frac{T(t)-20}{10},
\qquad
V'(s)=-\frac{V(s)}2.
$$

At 80 °C the cup cools at 6 °C/min. At 50 °C the gap is half as large and the cooling rate is 3 °C/min. The capacitor follows the same rule for its voltage above zero.

![Cooling towards room temperature and discharge towards zero, each marked after one time constant]({{graph:14d-gap}})

*Compare one clock step in each system.* Let $u=t/10$ for the cup and $u=s/2$ for the capacitor. Then

$$
\frac{T(10u)-20}{80-20}=e^{-u}=\frac{V(2u)}{12}.
$$

One such step leaves $1/e$ of either gap. Half the gap remains at $u=\ln 2$, so the coffee reaches 50 °C in $10\ln 2$ minutes and the capacitor reaches 6 V in $2\ln 2$ seconds.

**A unit check that catches a modelling error.** Converting Celsius to Kelvin shifts both the cup and the room by the same amount. Their difference survives the conversion. The ratio of the raw Celsius readings would change.

## 5. What if two systems agree only here?

A shop has two proposals for how weekly demand changes with price. In both, $u$ is price divided by today's price and $z$ is demand divided by today's demand. Compare them for $0.5\le u\le 2$.

$$
z_A(u)=\frac1u,\qquad z_B(u)=2-u.
$$

At today's price, both predict $z=1$ and $z'=-1$. A small experiment near that price might struggle to distinguish them. Model A has the same shape as the fixed-distance travel time in Example 1. Can the shop borrow the prediction that doubling the input halves the output?

![Two demand curves touch at today's price and separate as price moves away]({{graph:14d-touch}})

*Check a second price.* At $u=1.5$ one model predicts $2/3$ of current sales, the other $1/2$. At $u=2$ they predict half and zero. The gap is

$$
z_A-z_B=\frac{1-2u+u^2}{u}=\frac{(u-1)^2}{u}.
$$

The squared factor explains the close agreement near 1. Their second derivatives at 1 are 2 and 0. Model A flattens as price rises. Model B keeps the same slope.

A shared value and slope justify transferring a first-order estimate near the test point. A prediction about doubling requires evidence about the curve over a wider interval. To choose a model in practice, compare measurements away from the contact point while controlling other influences on sales.

## What we just did

We compared models and followed a signal through a chain of devices. For the road and the server, dividing a fixed amount by a rate gave the same equation. For the cup and the capacitor, subtracting the resting level and rescaling the clock revealed the same curve. For the two demand proposals, only the local linear predictions agreed at the test point.

| Pattern | Quantities to compare | Prediction that travels | Assumption to check |
|---|---|---|---|
| Fixed work | Time relative to its starting value | Double the rate, halve the active time | Work stays fixed and delays are separated |
| Square law | Area or energy relative to its starting value | Multiply the input by $u$, multiply the output by $u^2$ | Geometry and mass stay fixed in their respective models |
| Saturation | Output as a fraction of capacity | Nine halfway inputs give 90% of capacity | The response follows $u/(1+u)$ |
| Exponential decay | Gap relative to its initial size | Equal scaled time steps remove equal fractions of the remaining gap | Resting level and decay coefficient stay fixed |

### A common ruler for local changes

For positive reference values $x_0$ and $y_0=f(x_0)$, write $u=x/x_0$ and $z=f(x_0u)/y_0$. The chain rule gives

$$
\left.\frac{dz}{du}\right|_{u=1}=\frac{x_0 f'(x_0)}{f(x_0)}.
$$

This number is the **elasticity** at the reference point. In Example 1 it is $-1$. In Example 2 it is $2$. In Example 3 it is $1/2$ at the halfway input. For a power law $y=Cx^n$ with $x>0$ and $C>0$, the same calculation gives $n$ everywhere.

Use this comparison when ratios have meaning. At a zero output the formula is undefined. If the zero of the scale is arbitrary, first ask whether a gap is the meaningful quantity. A zero slope can also occur in a genuine relationship, as $y=x^3$ shows at $x=0$.

### Run the comparison yourself

1. Name the input, output, units and fixed conditions in each field.
2. Choose a useful zero and scale. State what a coordinate of 1 represents on each axis.
3. Compare the resulting formulas. If only slopes match, mark the point of agreement.
4. Make one prediction in the new field. Restore its units and identify one change that could invalidate it.

## Basic drills

**B1.** A pump fills a 900 L tank at 45 L/min. A printer produces 300 pages at 15 pages/min. With no delays, find both times and the new times if each rate rises by 25%. What is fixed?

<details>
<summary>Hint</summary>

Compute the time multiplier before changing the numbers.

</details>

[Worked solution](solutions/14D-solutions.md#b1)

**B2.** A disk radius and a cart speed each decrease by 10%. Give the tangent prediction and the exact percentage change in area and kinetic energy. Keep mass fixed.

<details>
<summary>Hint</summary>

Put a negative step into the square law.

</details>

[Worked solution](solutions/14D-solutions.md#b2)

**B3.** Use the enzyme and sensor from Example 3. Find both inputs required for 75% of capacity and report the actual outputs.

<details>
<summary>Hint</summary>

Solve for the common input multiplier first.

</details>

[Worked solution](solutions/14D-solutions.md#b3)

**B4.** The coffee in Example 4 reaches 35 °C. What fraction of the initial gap remains? What capacitor voltage corresponds to that stage?

<details>
<summary>Hint</summary>

Subtract the room temperature first.

</details>

[Worked solution](solutions/14D-solutions.md#b4)

## Intermediate drills

**I1.** At the starting rates in Example 1, estimate the time saved by a 1% rate increase in each field using derivatives. Check the exact fraction saved.

<details>
<summary>Hint</summary>

A 1% step means 0.6 km/h or 0.3 MB/s.

</details>

[Worked solution](solutions/14D-solutions.md#i1)

**I2.** A server takes $D(b)=10+600/b$ seconds. Compute its elasticity at 30 MB/s. A trip takes 15 minutes of waiting and 30 minutes of driving. Does it have the same local percentage response to speed?

<details>
<summary>Hint</summary>

Only the active part changes with speed.

</details>

[Worked solution](solutions/14D-solutions.md#i2)

**I3.** For the sensor in Example 3 compare $dU/dI$ and elasticity at $I=2$ and $I=6$. Which quantity predicts the response to an extra 0.1 unit? Which predicts the percentage response to a 1% increase?

<details>
<summary>Hint</summary>

Use $U'=12/(2+I)^2$ in the ratio $IU'/U$.

</details>

[Worked solution](solutions/14D-solutions.md#i3)

**I4.** A capacitor follows $V=12e^{-s/2}$. A second device follows $W=5+8e^{-t/6}$ with time in seconds and output in volts. At what time does the second device match the stage of the first after 4 s? Give both readings.

<details>
<summary>Hint</summary>

Compare remaining fractions of the initial gaps.

</details>

[Worked solution](solutions/14D-solutions.md#i4)

## Advanced drills

**A1.** A resistor dissipates $P=V^2/R$. Compare the effect of a 10% resistance increase under fixed voltage and under fixed current, using $V=IR$. Which earlier formula fits each case?

<details>
<summary>Hint</summary>

Substitute the fixed condition before choosing a curve.

</details>

[Worked solution](solutions/14D-solutions.md#a1)

**A2.** A shop wants to distinguish the two demand models of Example 5. Among $u=0.9,1.1,1.5$, which test gives the largest absolute gap? If each model allows a measurement error of at most 0.02 in $z$, which tests give disjoint prediction intervals?

<details>
<summary>Hint</summary>

Each interval has radius 0.02. Compare the gap to twice that radius.

</details>

[Worked solution](solutions/14D-solutions.md#a2)

**A3.** A device follows $Y(x)=Lx/(a+x)$ with positive constants. At input 4 the output is 30 and elasticity is $1/4$. Recover $a$ and $L$. Use the enzyme analogy to predict the input for 90% of capacity.

<details>
<summary>Hint</summary>

Find elasticity symbolically. The ceiling cancels.

</details>

[Worked solution](solutions/14D-solutions.md#a3)

**A4.** A cooling object falls from 90 °C to 60 °C in 5 min and to 45 °C in the next 5 min. Assume a constant resting level and exponential decay of the gap. Find the resting level and predict the reading after 15 min. Give a voltage model with zero resting level, initial voltage 8 V and the same fraction remaining every 5 seconds.

<details>
<summary>Hint</summary>

Successive drops have the same ratio as successive gaps.

</details>

[Worked solution](solutions/14D-solutions.md#a4)

## Vocabulary

- **Reference value** · the value represented by 1 on a scaled axis.
- **Dimensionless ratio** · a comparison in which the numerator and denominator have matching units.
- **Elasticity** · the local percentage change in output per one percent change in input.
- **Time constant** · the time for an exponentially decaying gap to reach $1/e$ of its initial size.
- **Local agreement** · two models give the same value and slope at a chosen point, leaving their behaviour elsewhere open.

## Where this leads

In [14D1](14D1-derivative-interpretation.md), return to the sensor and ask what a slope means in volts per unit. In [14D2](14D2-advanced-derivative-interpretation.md), let two inputs move together and separate their contributions to revenue.

Later, [16C1](16C1-integral-interpretation.md) asks how much of a record a rate can recover. In [16C2](16C2-advanced-integral-interpretation.md), the decaying gap from the coffee cup reappears as the fraction of an energy deposit that survives until a deadline.
