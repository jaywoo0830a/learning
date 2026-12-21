# Session 14D2 — Which changes reach the output?

**Phase 2 · Calculus in context · 75 min**

[14D1 — What does a slope measure?](14D1-derivative-interpretation.md) · **14D2** · [16C1 — What can a rate recover?](16C1-integral-interpretation.md) · [16C2 — What belongs in each slice?](16C2-advanced-integral-interpretation.md)

Two tanks receive the same net flow. One level rises twice as fast. Is a meter broken? The answer depends on what sits between the flow meter and the depth gauge.

*Before you start* · Recall the chain, product and quotient rules from [14B](14B-advanced-differentiation.md). In each example, draw arrows from the quantities you can change to the quantity you observe.

## 1. Follow a change through a tank

The straight tank in 14D1 gains 2 cubic metres per minute through a cross section of 10 square metres. Its level rises 0.2 m/min. A second tank widens with depth. Its volume in cubic metres is $V(h)=h^2+h$ when $h$ is measured in metres.

A rise of $s$ metres adds $(2h+1)s+s^2$ cubic metres. Divide by $s$ and shrink the step. The local cross-sectional area is $2h+1$ square metres. At 2 m it is only 5 square metres.

$$
\frac{dV}{dt}=\frac{dV}{dh}\frac{dh}{dt}
\quad\Longrightarrow\quad
\frac{dh}{dt}=\frac{2}{2h+1}.
$$

At 2 m the level rises 0.4 m/min. Both meters can be right. At 4.5 m the second tank finally matches the straight tank's rate.

![Volume steepens with depth as the rise per minute falls]({{graph:14d2-tank}})

*Read the panels in opposite directions.* A larger area means more volume for each centimetre and fewer centimetres for each incoming litre. The cancellation of units explains the conversion, $\mathrm{m^2}\cdot\mathrm{m/min}=\mathrm{m^3/min}$.

## 2. When does a higher ticket price lose money?

At price $p$ dollars per ticket a venue expects $q(p)=120-2p$ tickets sold per show, for $0\le p\le60$. Use a continuous model for expected sales. At 20 dollars, 80 tickets bring in 1,600 dollars.

Raise the price to 21. The 80 original sales would earn 80 extra dollars. Losing two sales at the new price costs 42 dollars. The exact gain is 38 dollars. For a tiny increase $s$, the same accounting gives

$$
R(p+s)-R(p)=q(p)s+p\Delta q+s\Delta q.
$$

Divide by $s$ and let it tend to zero. The last contribution becomes $\Delta q$ and vanishes. The other two survive.

$$
R'(p)=q(p)+p q'(p)=120-4p.
$$

At 20, the two contributions are $+80$ and $-40$. At 40, they are $+40$ and $-80$. They cancel at 30, where revenue peaks. The extra two dollars lost in the finite step came from $s\Delta q$.

![Revenue peaks where the two signed contributions to its slope cancel]({{graph:14d2-price}})

*Read the right panel by adding the heights.* The dashed sales contribution is negative for every positive price. At the peak the heights have equal magnitudes.

A manager asks for percentages. For $0<p<60$, divide the revenue derivative by $q$.

$$
\frac{p R'}{R}=1+\frac{p q'}{q}=1+E.
$$

At 20, $E=-0.5$. A small 1% price increase predicts about 0.5% fewer sales and 0.5% more revenue. At 40, $E=-2$, and the revenue prediction changes to a 1% loss. This conclusion assumes the demand curve stays fixed. A new advertising campaign could shift it.

## 3. How can more salt mean weaker brine?

At one instant a tank holds 30 g of salt in 10 L of well-mixed liquid. Salt increases by 2 g/min and liquid by 1 L/min. A sample currently contains $c=3$ g/L. To maintain that concentration, each extra litre would need 3 g of salt. We are short by 1 g/min.

Differentiate $M=cV$ and solve for the concentration rate.

$$
M'=c'V+cV',\qquad c'=\frac{M'-cV'}{V}=\frac{2-3(1)}{10}=-0.1\ \mathrm{g/(L\,min)}.
$$

![Salt increases while concentration approaches two grams per litre]({{graph:14d2-brine}})

*Assume both rates persist.* At minute 10 the tank holds 50 g in 20 L, or 2.5 g/L. The initial tangent would predict 2 g/L. Dilution weakens as the denominator grows. In fact $c(t)=2+10/(10+t)$.

This also describes a running average. A student with a mean of 90 who scores 80 adds points to the total and lowers the mean. With $n$ equally weighted scores so far, the exact change is $(80-90)/(n+1)$.

## 4. What must move to keep pressure fixed?

A fixed amount of ideal gas satisfies $PV=kT$, with absolute temperature $T$ in kelvin and constant $k$. At one instant $T=300$ K and $V=12$ L. Temperature rises by 6 K/min. A piston can move.

Differentiate both sides with respect to time and divide by the original equality.

$$
P'V+PV'=kT'\quad\Longrightarrow\quad
\frac{P'}P+\frac{V'}V=\frac{T'}T.
$$

Lock the piston and pressure rises at 2% per minute at that instant. Hold pressure fixed instead and volume must rise by $12(6/300)=0.24$ L/min. If volume grows at 0.36 L/min, pressure falls at 1% per minute even as the gas warms.

**Why divide?** Pressure and volume have different units. Their fractional rates both have units of inverse minutes. Absolute temperature matters because shifting the zero changes a fractional rate.

## 5. Why can a moving thermometer read a constant temperature?

A warehouse has a steady temperature map $T(x,y)=18+2x-y$ in degrees Celsius, with east and north measured in metres. A robot moves on $x=t$, $y=2t$, with time in seconds. Substitution gives $T(t,2t)=18$. It moves along a line of equal temperature.

![Two northward speeds produce a flat reading and a rising reading]({{graph:14d2-route}})

*Compare the routes.* On the dashed route $x=t$, $y=t$, the display reads $18+t$. The eastward motion contributes 2 °C/s and the northward motion contributes −1 °C/s.

For any smooth route on this map, $dT/dt=2x'-y'$. The pair $(2,-1)$ lists the two spatial slopes. Its dot product with velocity gives the rate along the route. Divide that rate by speed to get a change per metre. The second route gives $1/\sqrt{2}$ °C/m.

If the whole warehouse also warms by 0.1 °C/s, add $0.1t$ to the map. Even the first robot then observes a rise. Motion and a changing environment are separate contributions.

## What we just did

| Structure | Question to ask | Calculation |
|---|---|---|
| One change passes through another | What converts depth to volume? | Multiply successive sensitivities. |
| Two factors move | How much comes from each factor? | Hold each fixed in turn and add the effects. |
| A total is shared | What would keep the average steady? | Subtract the amount needed for new units, then divide. |
| A constraint links quantities | Which rate is fixed or unknown? | Differentiate the equality before substituting values. |
| A path crosses a map | Which direction does the observer travel? | Substitute the path, then differentiate. |

**Checkpoint.** A constant output can hide large changes. At the ticket peak, sales still fall as price rises. Along the first robot route, east and north still change. Identify the cancelling terms before concluding that an input has no effect.

## Basic drills

**B1.** For the widening tank at $h=3$ m, find the depth rate if net inflow is 7 cubic metres per minute.

<details>
<summary>Hint</summary>

Evaluate the area first.

</details>

[Worked solution](solutions/14D2-solutions.md#b1)

**B2.** For the ticket model at 25 dollars, give the two contributions to the revenue slope.

<details>
<summary>Hint</summary>

Use $q+p q'$.

</details>

[Worked solution](solutions/14D2-solutions.md#b2)

**B3.** A 4 L mixture contains 12 g of salt. Liquid increases by 2 L/min. What salt rate keeps concentration fixed?

<details>
<summary>Hint</summary>

How many grams must accompany each extra litre?

</details>

[Worked solution](solutions/14D2-solutions.md#b3)

**B4.** On the warehouse map, a robot moves due west at 3 m/s. Find its temperature rate.

<details>
<summary>Hint</summary>

West gives a negative east coordinate rate.

</details>

[Worked solution](solutions/14D2-solutions.md#b4)

## Intermediate drills

**I1.** A sphere of radius 2 cm gains volume at $8\pi$ cubic centimetres per second. Find its radius rate using $V=4\pi r^3/3$.

<details>
<summary>Hint</summary>

What area multiplies the radius rate?

</details>

[Worked solution](solutions/14D2-solutions.md#i1)

**I2.** At the ticket peak, compute the actual revenue change for a 3 dollar increase. Explain the zero derivative.

<details>
<summary>Hint</summary>

Expand $R(30+s)$.

</details>

[Worked solution](solutions/14D2-solutions.md#i2)

**I3.** A solution contains 40 g in 20 L. It loses 3 g and 2 L per minute. Find the current concentration rate.

<details>
<summary>Hint</summary>

Both net rates are negative.

</details>

[Worked solution](solutions/14D2-solutions.md#i3)

**I4.** A gas warms at 1% per minute and pressure drops at 2% per minute. Find the volume rate for 15 L.

<details>
<summary>Hint</summary>

Use fractional rates with their signs.

</details>

[Worked solution](solutions/14D2-solutions.md#i4)

## Advanced drills

**A1.** Expected sales follow $q=900/p^2$ for $p>0$. Find the percentage sensitivities of sales and revenue. Check with a 10% price rise.

<details>
<summary>Hint</summary>

Express the new quantities as multiples of the old.

</details>

[Worked solution](solutions/14D2-solutions.md#a1)

**A2.** A rectangular screen has fixed diagonal 10 cm. At width 8 cm the width grows by 0.3 cm/s. Find the height and area rates.

<details>
<summary>Hint</summary>

Differentiate $w^2+h^2=100$ before using the area formula.

</details>

[Worked solution](solutions/14D2-solutions.md#a2)

**A3.** On the steady warehouse map, find all velocities of speed 5 m/s that leave the display unchanged.

<details>
<summary>Hint</summary>

Combine $2x'-y'=0$ with speed squared.

</details>

[Worked solution](solutions/14D2-solutions.md#a3)

**A4.** A mobile sensor reads $T=20+x^2-y+0.5t$ along $x=t$, $y=t^2$. Use metres, seconds and degrees Celsius. Separate spatial and time contributions at 2 s.

<details>
<summary>Hint</summary>

Differentiate $x(t)^2$ before substituting 2.

</details>

[Worked solution](solutions/14D2-solutions.md#a4)

## Vocabulary

- **Elasticity** · signed fractional change in output per fractional change in input, in the small-step limit.
- **Relative rate** · $y'/y$ for a positive quantity, measured per unit of the independent variable.
- **Constraint** · an equality that must continue to hold during motion.
- **Gradient** · the vector of spatial slopes, here $(2,-1)$ in °C/m.

[14D1 — What does a slope measure?](14D1-derivative-interpretation.md) · **14D2** · [16C1 — What can a rate recover?](16C1-integral-interpretation.md) · [16C2 — What belongs in each slice?](16C2-advanced-integral-interpretation.md)
