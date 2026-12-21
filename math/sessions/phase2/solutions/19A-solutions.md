# Solutions — 19A — Building a rate model

[Return to the chapter](../19A-ode-modeling.md)

## Basic drills

### B1

> A store receives 8 W and loses 0.25 W per joule stored. Write its equation, find its balance level and predict its rate at 20 J.

The balance is $S'=8-0.25S$. Setting it to zero gives 32 J. At 20 J the loss is 5 W, leaving a gain of 3 J/s.

### B2

> A cup at 65 °C in a 25 °C room initially cools at 4 °C/min. Predict the rate at 35 °C under the same gap law.

The coefficient is $4/40=0.1$ per minute. The gap at 35 °C is 10 °C, so $T'=-1$ °C/min.

### B3

> A 50 L tank receives 2 L/min at 3 g/L. It drains at the same rate. Write the salt balance and find its equilibrium mass.

If $M$ is in grams, $M'=6-2M/50$. At balance $M=150$ g, giving the same concentration as the inlet.

### B4

> For $y'=4-y$, test $y=4+3e^{-t}$ against the equation and the condition $y(0)=1$.

Both $y'$ and $4-y$ equal $-3e^{-t}$, so the equation holds. The curve starts at 7. The required curve is $4-3e^{-t}$.

## Intermediate drills

### I1

> A circuit has $4I'+2I=10$ and $I(0)=0$ in SI units. Give its target, time scale and current after one time scale.

$I'=(5-I)/2$. The target is 5 A and the time scale is 2 s. At 2 s the current is $5(1-e^{-1})\approx3.16$ A.

### I2

> A population grows by 25% every two days. Find a constant continuous growth coefficient matching the observations, then its doubling time.

$r=\ln(1.25)/2$ per day. Doubling needs $\ln 2/r=2\ln 2/\ln(1.25)\approx6.21$ days.

### I3

> For $P'=0.3P(1-P/60)$, find the maximum growth rate and the signs on both sides of 60 for positive $P$.

The rate is $4.5-0.005(P-30)^2$, largest at 30 with value 4.5 per time unit. It is positive below 60 and negative above 60, so 60 attracts positive states.

### I4

> At $t=1$, a slope field has $y'=t-y$. Compare the slopes at heights 0, 1 and 2. Is $y=t$ a solution?

The slopes are $1,0,-1$. On $y=t$ the field prescribes zero, while the line has slope 1. The line marks where solutions flatten.

## Advanced drills

### A1

> A device follows $S'=P-kS$. The rate is 5 J/s at 2 J and 1 J/s at 10 J. Recover $P,k$ and predict the balance level.

$P-2k=5$ and $P-10k=1$ imply $8k=4$. Thus $k=0.5$ per second, $P=6$ W and the balance level is $P/k=12$ J.

### A2

> Replace the harvest in Example 4 by 9.6 tonnes per week. Find both balances and classify them. What happens at a harvest of 10.1?

$0.4-0.004(P-50)^2=0$ gives 40 and 60. The signs are negative, positive, negative, so 40 repels and 60 attracts. At 10.1 even the maximum net rate is negative. The stock declines until removal must stop.

### A3

> A vessel obeys $h'=-2\sqrt h$ with $h(0)=9$. Verify a formula up to emptying and extend it physically.

$h=(3-t)^2$ satisfies $h'=-2(3-t)=-2\sqrt h$ for $0\le t\le3$. Set $h=0$ for $t\ge3$. Both one-sided slopes at 3 are zero, so the joined curve is differentiable.

### A4

> A well-mixed 100 L tank initially contains fresh water. Inflow is 5 L/min at 2 g/L and outflow is 3 L/min. A student uses Example 2 unchanged. Correct the model and identify a physical stopping time if the tank holds 140 L.

Volume is $100+2t$ L. The salt balance is $M'=10-3M/(100+2t)$ with $M(0)=0$. Capacity is reached at 20 min. Further evolution depends on the overflow or shutdown rule.
