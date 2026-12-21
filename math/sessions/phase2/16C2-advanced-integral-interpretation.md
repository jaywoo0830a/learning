# Session 16C2 — What belongs in each slice?

**Phase 2 · Calculus in context · 75 min**

[14D1 — What does a slope measure?](14D1-derivative-interpretation.md) · [14D2 — Which changes reach the output?](14D2-advanced-derivative-interpretation.md) · [16C1 — What can a rate recover?](16C1-integral-interpretation.md) · **16C2**

A sampler measures salt in grams per litre every minute. Can we add those readings to get grams? A minute of sampling and a litre of liquid are different things. We need a way to convert one into the other.

*Before you start* · Revisit the moving inputs in 14D2 and the signed areas in 16C1. In each example, write a formula for one small contribution before choosing an integral.

## 1. Which sample represents more liquid?

A pipe carries brine for two minutes. At minute $t$ its concentration is $c(t)=1+t$ g/L and its flow is $Q(t)=3-t$ L/min. The saltiest liquid comes through when the pipe is slowest.

In a short interval $dt$, the pipe delivers $Q(t)\,dt$ litres. Multiply by the concentration in that same interval.

$$
dM=c(t)Q(t)\,dt,\qquad
M=\int_0^2(1+t)(3-t)\,dt
=\left[3t+t^2-\frac{t^3}{3}\right]_0^2=\frac{22}{3}\ \mathrm{g}.
$$

![Concentration rises while flow falls and the salt delivery rate peaks in the middle]({{graph:16c2-pipe}})

*Locate the fastest delivery of salt.* The solid line on the left gives concentration in g/L and the dashed line gives flow in L/min. Multiplying the readings gives $3+2t-t^2$ g/min, largest at minute 1. None of the endpoint samples sees that maximum.

The pipe delivers $\int_0^2(3-t)\,dt=4$ L. The mixed concentration is $(22/3)/4=11/6$ g/L. The time average of $c$ is 2 g/L. More liquid passed early, when it was dilute, so the collected sample is weaker than the time average.

## 2. Use depth as the measuring variable

In the widening tank of 14D2, $V(h)=h^2+h$ cubic metres. The water is stratified. At height $h$ metres above the bottom, salt density is $\rho(h)=4-h$ kilograms per cubic metre for $0\le h\le2$. How much salt is in the full two metres?

A horizontal slice has area $V'(h)=2h+1$ square metres. Its thickness is $dh$, so its volume is $(2h+1)\,dh$. We can now account for each layer.

$$
M=\int_0^2(4-h)(2h+1)\,dh
=\int_0^2(4+7h-2h^2)\,dh=\frac{50}{3}\ \mathrm{kg}.
$$

![Density falls with height while the mass per metre of height initially rises]({{graph:16c2-layer}})

*Why is the upper half heavier?* The bottom metre contains $41/6$ kg. The top metre contains $59/6$ kg. A larger area more than compensates for lower density. Since total volume is 6 cubic metres, the mean density is $25/9$ kilograms per cubic metre, between 2 and 4.

The derivative supplied a missing factor in the integral. The same factor that converts height rate to volume rate also converts layer thickness to layer volume.

## 3. Can a force act without doing work?

A motor moves a carriage along a rail from $x=0$ to $x=4$ m. Its forward force is $F(x)=6-x$ newtons. During a small displacement $dx$, the motor transfers $F(x)\,dx$ joules.

$$
W=\int_0^4(6-x)\,dx=16\ \mathrm{J}.
$$

Now the logger gives time instead of position. Suppose $x=t^2$ for $0\le t\le2$ seconds. The displacement in a short time is $2t\,dt$. The same work becomes

$$
W=\int_0^2(6-t^2)2t\,dt=\left[6t^2-\frac{t^4}{2}\right]_0^2=16\ \mathrm{J}.
$$

![Force over position and power over time enclose the same work]({{graph:16c2-work}})

*Compare the left endpoints.* At the start, force is 6 N and speed is zero. Instantaneous power is zero. Holding the carriage stationary for a second adds no mechanical work on it, even if the motor uses electrical energy.

Integrating force against **time** gives impulse in newton seconds. Here it is $\int_0^2(6-t^2)\,dt=28/3$ N s. Two valid integrals answer different questions.

## 4. Which journeys depend only on the endpoints?

Return to $T=18+2x-y$ in the warehouse. Travel from $(0,0)$ to $(2,2)$ metres. Going east first adds 4 °C and going north subtracts 2 °C. Moving north first reverses the order. Both routes end 2 °C warmer.

For any smooth path between those points, the thermometer accumulates

$$
\int_a^b (2x'(t)-y'(t))\,dt
=\left[2x(t)-y(t)\right]_a^b=2\ ^\circ\mathrm{C}.
$$

Now push a cart through the same space. A horizontal force points east with magnitude $y$ newtons when the north coordinate is $y$ metres. Northward motion contributes zero work. Each eastward step contributes $y\,dx$ joules in these units.

![East first and north first routes reach the same corner with different work]({{graph:16c2-path}})

*Trace the horizontal part of each route.* East first gives $0(2)=0$ J. North first gives $2(2)=4$ J. The diagonal $x=y=t$ for $0\le t\le2$ gives $\int_0^2 t\,dt=2$ J.

The temperature integrand came from differentiating a single map along the path. Its integral telescopes to an endpoint difference. Two different work totals for the same endpoints rule out such a map for this force over the square.

## 5. How much energy remains at the end?

A device receives 6 watts for three seconds. A small deposit of energy made at time $t$ retains the fraction $e^{-(3-t)}$ at second 3, with time measured in seconds and a decay rate of 1 per second. The store starts empty.

If we count all input, we get 18 J. If we count only what remains, an early joule has had longer to leak away.

$$
S(3)=\int_0^3 6e^{-(3-t)}\,dt
=6(1-e^{-3})\approx5.70\ \mathrm{J}.
$$

![Equal input at all times and a rising contribution to retained energy]({{graph:16c2-memory}})

*Read the last second.* It contributes $6(1-e^{-1})\approx3.79$ J, more than half the final store.

Replace the deadline 3 by $T$. The same substitution gives $S(T)=6(1-e^{-T})$. Differentiating yields $S'=6e^{-T}=6-S$ in the chosen units. The stored energy changes by input power minus loss power, where the loss coefficient is $1\ \mathrm{s}^{-1}$. This is a first look at [19A](19A-ode-modeling.md).

## What we just did

| Wanted quantity | Reading | Factor needed | One contribution |
|---|---|---|---|
| Salt passing a meter | Grams per litre | Litres per minute | $cQ\,dt$ |
| Salt in a layer | Mass per volume | Area | $\rho A\,dh$ |
| Work along a rail | Force | Signed velocity | $Fv\,dt$ |
| Change in a map value | Spatial slopes | Motion in each direction | $2\,dx-dy$ for this map |
| Energy still present | Power | Fraction retained | $P(t)e^{-(T-t)}\,dt$ in this model |

## Trace the same relationship in both directions

| Start with | Differentiate to find | Integrate to recover | What else do you need? |
|---|---|---|---|
| Depth $h(t)$ in a straight tank | Net flow $Q=A h'$ | $h(b)-h(a)=\int_a^b Q(t)/A\,dt$ | Constant area $A$ and a reference depth for the final level |
| Cable mass $M(x)$ | Density $\lambda=M'$ | $M(b)-M(a)=\int_a^b\lambda(x)\,dx$ | The two marks, even if the scale has a fixed offset |
| Revenue $R(p)=p q(p)$ | Slope $q+p q'$ | Revenue difference between prices | A demand curve valid over the whole price interval |
| Position $x(t)$ | Signed velocity $v$ | Displacement from $v$ or distance from $\lvert v\rvert$ | Which quantity the traveller wants |
| Temperature along a path | $2x'-y'$ on the warehouse map | Temperature difference between endpoints | A steady map for this formula |

**A final test.** A colleague writes $\int c(t)\,dt$ and labels it mass. Check the units. They read gram minutes per litre. Insert flow and they become grams. Now ask whether the flow is positive through the chosen outlet, whether concentration was measured there and whether the target is delivered mass or remaining mass. Correct dimensions are a first check. The model still needs a physical interpretation.

## Basic drills

**B1.** A pipe carries 5 L/min at 2 g/L for 3 min. Find the volume and salt mass delivered.

<details>
<summary>Hint</summary>

Convert minutes to litres first.

</details>

[Worked solution](solutions/16C2-solutions.md#b1)

**B2.** At height 1 m in Example 2, estimate the salt in a layer 1 cm thick just above that height.

<details>
<summary>Hint</summary>

Convert centimetres to metres and use the local area.

</details>

[Worked solution](solutions/16C2-solutions.md#b2)

**B3.** A constant 8 N force points east while a cart travels 3 m west. Find the work by that force.

<details>
<summary>Hint</summary>

Choose east as positive.

</details>

[Worked solution](solutions/16C2-solutions.md#b3)

**B4.** In Example 5, what fraction of a deposit made at second 1 survives until second 3?

<details>
<summary>Hint</summary>

Find the age of the deposit.

</details>

[Worked solution](solutions/16C2-solutions.md#b4)

## Intermediate drills

**I1.** Repeat Example 1 with the same concentration but flow $Q=1+t$ L/min. Find the mixed concentration.

<details>
<summary>Hint</summary>

Calculate grams and litres separately.

</details>

[Worked solution](solutions/16C2-solutions.md#i1)

**I2.** In Example 2, find the height of maximum mass per metre and compare it with the height of maximum density.

<details>
<summary>Hint</summary>

Differentiate the product of area and density.

</details>

[Worked solution](solutions/16C2-solutions.md#i2)

**I3.** The motor in Example 3 now follows $x=2t$ over two seconds. Find work and impulse.

<details>
<summary>Hint</summary>

Velocity is constant but the force changes.

</details>

[Worked solution](solutions/16C2-solutions.md#i3)

**I4.** For the force in Example 4, use the curved path $x=t$, $y=t^2/2$ on $[0,2]$. Find work and temperature change.

<details>
<summary>Hint</summary>

Only the eastward component contributes to work.

</details>

[Worked solution](solutions/16C2-solutions.md#i4)

## Advanced drills

**A1.** A circular plate has radius 2 m and density $3-r$ kilograms per square metre at radius $r$. Find its mass and mean density.

<details>
<summary>Hint</summary>

Differentiate the area inside radius $r$ to measure a ring.

</details>

[Worked solution](solutions/16C2-solutions.md#a1)

**A2.** For the store in Example 5, power switches off at second 2. Find energy at second 3 in two ways.

<details>
<summary>Hint</summary>

Either shorten the integration interval or let the stock at 2 decay for one second.

</details>

[Worked solution](solutions/16C2-solutions.md#a2)

**A3.** A cart completes the square by going east, north, west and south, each for 2 m, starting at the origin. For the force and temperature in Example 4, compute total work and temperature change. What changes on reversing the route?

<details>
<summary>Hint</summary>

Track the height of the westward segment.

</details>

[Worked solution](solutions/16C2-solutions.md#a3)

**A4.** A widening tank starts empty and fills with $V(h)=h^2+h$ and $h(t)=t$ for the first two minutes, using metres and minutes. Inlet concentration is $1+t$ kilograms per cubic metre. Find the initial and final flow rates, delivered mass and final concentration after mixing. Assume no losses.

<details>
<summary>Hint</summary>

Differentiate volume with respect to time, then use it to weight concentration.

</details>

[Worked solution](solutions/16C2-solutions.md#a4)

## Vocabulary

- **Weighted mean** · $\int f w/\int w$ over a common interval with nonnegative weights and positive total weight.
- **Change of variable** · rewrite the same contribution using a different coordinate, as in $dx=x'(t)\,dt$.
- **Work** · force along motion accumulated over signed displacement.
- **Path independence** · all allowed paths between the same endpoints give the same integral.

[14D1 — What does a slope measure?](14D1-derivative-interpretation.md) · [14D2 — Which changes reach the output?](14D2-advanced-derivative-interpretation.md) · [16C1 — What can a rate recover?](16C1-integral-interpretation.md) · **16C2**
