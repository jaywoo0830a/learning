# Solutions — 19B — Solving first-order equations

[Return to the chapter](../19B-first-order-solution.md)

## Basic drills

### B1

> Solve $y'=-3y$ with $y(0)=5$. When is half the initial amount left?

Integrating $y'/y=-3$ gives $y=5e^{-3t}$. Half remains when $e^{-3t}=1/2$, so $t=\ln 2/3$.

### B2

> For $y'=y(4-y)$, which solutions would division by $y(4-y)$ remove? Classify each using nearby signs.

The constant solutions are 0 and 4. The signs are negative, positive, negative. Thus 0 repels and 4 attracts.

### B3

> Find an integrating factor for $ty'+2y=t^2$ on $t>0$. Show the resulting product derivative.

The coefficient of $y$ is $2/t$, so $\mu=t^2$. Multiplication gives $(t^2y)'=t^3$. The original leading coefficient must be removed first.

### B4

> A store has $S'=6-S$ with $S(0)=9$. When does it first reach 7 J?

$S-6=3e^{-t}$. The excess reaches 1 J when $t=\ln 3$ s.

## Intermediate drills

### I1

> Solve $y'=2t(1+y^2)$ with $y(0)=1$ and give the largest open interval through zero.

$\arctan y=t^2+\pi/4$ near zero. Thus $y=\tan(t^2+\pi/4)$. The first poles occur at $t=\pm\sqrt{\pi}/2$. The interval lies strictly between them.

### I2

> Solve $y'+2y=4t$ with $y(0)=3$. Check the initial slope.

$(e^{2t}y)'=4te^{2t}$ gives $y=2t-1+Ce^{-2t}$. The start gives $C=4$. At zero $y'=2-8=-6$, as required by $4t-2y$.

### I3

> A service has ceiling 200 and starts with 40 users. After 3 weeks it has 100. Assuming logistic growth, find the coefficient and the count at week 6.

The ratio starts at $1/4$ and reaches 1. Hence $e^{3r}=4$, giving $r=\ln 4/3$ per week. At week 6 the ratio is 4, so $P=200(4/5)=160$.

### I4

> A store starts empty and satisfies $S'+S=4$ until second 2. Then the source goes off. Find $S(3)$ and say which of $S,S'$ jumps at shutdown.

$S(2)=4(1-e^{-2})$. The next second multiplies this by $e^{-1}$, giving $4(e^{-1}-e^{-3})$ J. Energy is continuous. Its right slope is 4 J/s less than its left slope.

## Advanced drills

### A1

> A 60 L tank contains 30 g of salt. Fresh water enters at 2 L/min and mixed liquid leaves at 4 L/min. Find mass and concentration before emptying.

$V=60-2t$ and $M'=-4M/V$. Thus $M'/M=2V'/V$, so $M=30(V/60)^2$ g. Dividing by $V$ gives $c=0.5(V/60)$ g/L. Use $0\le t<30$ min. Concentration is undefined in the empty tank.

### A2

> Solve $ty'+2y=t^2$ with $y(1)=1$. Which initial value at 1 would instead give a solution smooth through 0?

Integrating $(t^2y)'=t^3$ gives $y=t^2/4+C/t^2$. The stated start gives $C=3/4$, valid on $(0,\infty)$. Choosing $y(1)=1/4$ removes the pole. The polynomial also satisfies the original equation at zero.

### A3

> For $y'=y^2$ with $y(0)=-2$, compare the forward behaviour and maximal interval with Example 5.

$y=-2/(1+2t)$ has its pole at $-1/2$. On $(-1/2,\infty)$ it increases towards zero as time advances. A negative starting value moves the singularity into the past.

### A4

> Two empty stores have $S'+S=P(t)$ and the same total input of 6 J over two seconds. A receives 6 W only in the first second. B receives 6 W only in the last. Compare the final energies and explain the ratio.

B retains $6(1-e^{-1})$ J. A had that amount one second earlier and retains $6(1-e^{-1})e^{-1}$ J. B ends with $e$ times as much energy. The earlier deposit has an extra second to decay.
