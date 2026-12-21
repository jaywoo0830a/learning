# Solutions — 19D — Oscillations and numerical prediction

[Return to the chapter](../19D-higher-order-numerical.md)

## Basic drills

### B1

> Find $A,B$ for $x=A\cos(2t)+B\sin(2t)$ with $x(0)=3$ and $v(0)=-4$.

$A=3$ and $2B=-4$. Thus $x=3\cos(2t)-2\sin(2t)$.

### B2

> Classify $x''+6x'+9x=0$ and write its general solution.

$(r+3)^2=0$ gives a repeated negative root. The critically damped response is $(A+Bt)e^{-3t}$.

### B3

> For $m=2$ kg and $k=18$ N/m with no damping, find angular frequency and period.

$x''+9x=0$ gives $\omega=3$ radians per second. The period is $2\pi/3$ s.

### B4

> Take one forward Euler step for $y'=t-y$ from $(0,2)$ with $h=0.1$.

The slope is $-2$, so the next point is $(0.1,1.8)$.

## Intermediate drills

### I1

> Solve $x''+5x'+4x=0$ from $x(0)=0$, $v(0)=3$. Does it cross zero again at positive time?

The roots are $-1,-4$. Solving $A+B=0$ and $-A-4B=3$ gives $x=e^{-t}-e^{-4t}$. This is positive for every $t>0$.

### I2

> A circuit satisfies $q''+2q'+5q=0$ with $q(0)=1$, $q'(0)=0$. Find charge and the decay time scale.

Roots $-1\pm2i$ give $q=e^{-t}(A\cos(2t)+B\sin(2t))$. The conditions yield $A=1$ and $-1+2B=0$, so $B=1/2$. The envelope has time scale 1 s for time in seconds.

### I3

> Find the response to $x''+4x=8$ from zero position and velocity. Check the static balance position.

A constant 2 supplies the force. Adding free motion gives $x=2-2\cos(2t)$. The static balance is 2, but the lossless system oscillates around it.

### I4

> Apply one Heun step to the same data as B4. Compare with the exact value $y(0.1)$ from $y=t-1+3e^{-t}$.

$K_1=-2$ and $K_2=0.1-1.8=-1.7$. Averaging gives $y_1=1.815$. The exact value is about 1.81451. Euler's 1.8 has a larger absolute error.

## Advanced drills

### A1

> Solve $x''+9x=6\cos(3t)$ from rest at zero. Why does a plain cosine trial fail?

The operator sends $\cos(3t)$ to zero. Applied to $t\sin(3t)$ it gives $6\cos(3t)$. Thus $x=t\sin(3t)$ already meets both initial conditions.

### A2

> For $y'=-8y$, $y(0)=1$, compare forward Euler steps $h=0.1,0.2,0.3$. Which results decay and which stay positive?

The factors are $0.2,-0.6,-1.4$. The first decays positively, the second decays with alternating signs and the third alternates with increasing magnitude. Only the first reproduces positive decay.

### A3

> For the oscillator in Example 5, show that Heun multiplies energy by $1+4h^4$ per step. What happens over many steps with fixed $h>0$?

The corrected state is $((1-2h^2)x+hv,(1-2h^2)v-4hx)$. The cross terms cancel, leaving the factor $(1-2h^2)^2+4h^2=1+4h^4$. Every nonzero orbit eventually grows without bound at fixed step.

### A4

> A unit force acts on the spring of Example 4 from 0 to $\pi/2$, then vanishes. Find the state at switch-off and the later displacement.

Before switch-off $x=(1-\cos(2t))/4$ and $v=\sin(2t)/2$. The state at $\pi/2$ is $(1/2,0)$. Afterward $x=\frac12\cos(2(t-\pi/2))$. The acceleration jumps, while position and velocity remain continuous.
