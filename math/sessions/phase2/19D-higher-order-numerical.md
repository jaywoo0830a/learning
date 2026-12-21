# Session 19D — Oscillations and numerical prediction

**Phase 2 · Differential equations · 105 min**

[19A](19A-ode-modeling.md) · [19B](19B-first-order-solution.md) · [19C](19C-advanced-first-order.md) · **19D** · [19E](19E-linear-systems-phase-portraits.md)

A carriage passes the centre of a rail. One camera frame shows $x=0$. Is it stationary, moving right or moving left? A second piece of information changes the entire prediction.

*Before you start* · Recall [14C](14C-higher-derivatives.md) for acceleration, [12A1](12A1-complex-numbers.md) for complex exponentials and [19B](19B-first-order-solution.md) for a linear first-order equation. In Examples 1–4 time is in seconds and displacement in metres.

## 1. Two readings fix a free oscillation

A 1 kg mass is attached to a spring of stiffness 4 N/m. Take the resting position as zero. A positive displacement creates force $-4x$, so Newton's law gives $x''=-4x$. At a fixed position the acceleration is known. The velocity still needs its own reading.

Try $x=\cos(\omega t)$. Two derivatives give $-\omega^2 x$, so $\omega=2$ works. Sine works as well. The two independent motions add.

$$
x=A\cos(2t)+B\sin(2t),\qquad v=-2A\sin(2t)+2B\cos(2t).
$$

For $x(0)=0$ and $v(0)=2$, we get $A=0$, $B=1$. The carriage reaches $x=1$ at $t=\pi/4$ and returns through zero at $t=\pi/2$ with velocity $-2$. Reversing the initial velocity reverses the first trip. Setting it to zero leaves the mass at rest.

The period is $2\pi/2=\pi$ seconds. Check the motion with a second measurement, the energy $E=v^2/2+2x^2$. Differentiation gives $E'=v(v'+4x)=0$. In this run $E=2$ J. Any simulation that continually gains energy contradicts the model.

## 2. Why do some systems cross the target and others settle on one side?

Add a damper whose force is $-bv$. The equation becomes $x''+bx'+4x=0$. Instead of guessing a frequency, try $e^{rt}$. Its derivatives reproduce the same exponential multiplied by $r$ and $r^2$. Cancelling the nonzero exponential leaves

$$
r^2+br+4=0.
$$

Start each test from $x(0)=1$, $v(0)=0$. The algebra changes at $b=4$.

| Damping | Roots | Motion for this release |
|---|---|---|
| $b=2$ | $-1\pm i\sqrt3$ | $e^{-t}(\cos(\sqrt3 t)+\sin(\sqrt3 t)/\sqrt3)$ |
| $b=4$ | $-2$ twice | $(1+2t)e^{-2t}$ |
| $b=5$ | $-1,-4$ | $(4e^{-t}-e^{-4t})/3$ |

**Read one row in detail.** For $b=5$ the independent exponentials have coefficients $A,B$. Initially $A+B=1$ and $-A-4B=0$. Solving gives $A=4/3$, $B=-1/3$. The slower exponential dominates later. Adding more damping can make the final approach slower.

For $b=4$ the same exponential twice cannot fit independent data. Substitute $x=e^{-2t}u$. The equation reduces to $e^{-2t}u''=0$, so $u=A+Bt$. For $b=2$ take real and imaginary parts of $e^{(-1+i\sqrt3)t}$ to obtain a decaying cosine and sine.

![An oscillatory release crosses zero while critical and heavier damping give different return times]({{graph:19d-damping}})

*Compare at two seconds.* The critical release is $5e^{-4}\approx0.092$ m from the centre. The heavier damper leaves about 0.180 m. These comparisons use the same initial conditions. A sufficiently strong initial push can carry even an overdamped mass across the centre.

### The same equation in a circuit

For a series circuit with charge $q$, current $q'$ and applied voltage $U$, the voltage balance is $Lq''+Rq'+q/C=U(t)$. Compare with $mx''+bx'+kx=F(t)$.

| Mechanical role | Electrical role | Contribution |
|---|---|---|
| Mass $m$ | Inductance $L$ | Resists changes of velocity or current |
| Damping $b$ | Resistance $R$ | Dissipates energy |
| Stiffness $k$ | Reciprocal capacitance $1/C$ | Supplies a restoring term |

An unforced circuit with $L=1$ H, $R=4$ ohms and $C=1/4$ F has the same characteristic roots as the critical spring. The algebra transfers. Position data must be replaced by charge data and velocity data by current data.

## 3. A periodic drive can keep adding energy

Drive the undamped spring with a force $\cos(\omega t)$, starting at rest at zero. For $\omega\ne2$, try $x_p=A\cos(\omega t)$. Substitution gives $(4-\omega^2)A=1$. Add a free oscillation to meet the starting conditions.

$$
x(t)=\frac{\cos(\omega t)-\cos(2t)}{4-\omega^2}.
$$

For $\omega=1$ the displacement stays between $-2/3$ and $2/3$. At $\omega=2$ the trial function is already a free motion and its contribution to $x''+4x$ vanishes. Multiply a free sine by $t$ instead.

$$
x_p=A t\sin(2t),\qquad x_p''+4x_p=4A\cos(2t).
$$

Thus $x=t\sin(2t)/4$ fits the force and both zero initial values. The bounds $\pm t/4$ spread apart as the force repeatedly supplies energy at the natural frequency.

![Bounded motion at drive frequency one and widening bounds at frequency two]({{graph:19d-resonance}})

Real losses matter. With $b>0$, differentiating energy gives $E'=Fv-bv^2$. At zero drive the loss is nonpositive. With a periodic drive, work from the source can balance losses and sustain a bounded oscillation.

## 4. A force with no convenient trial function

What if the input is a recorded pulse $f(t)$? Start at zero position and velocity. Replace the constant coefficients of the free solutions by functions.

$$
x=u(t)\cos(2t)+w(t)\sin(2t).
$$

Impose $u'\cos(2t)+w'\sin(2t)=0$ to simplify $x'$. Differentiating again and using $x''+4x=f$ gives $-2u'\sin(2t)+2w'\cos(2t)=f(t)$. Solve the two linear equations.

$$
u'=-\tfrac12 f(t)\sin(2t),\qquad w'=\tfrac12 f(t)\cos(2t).
$$

Integrate from zero with $u(0)=w(0)=0$ and use the sine subtraction identity.

$$
x(t)=\int_0^t \frac{\sin(2(t-s))}{2}\,f(s)\,ds.
$$

This is **variation of parameters** for the undamped spring. For a constant unit force the integral gives $(1-\cos(2t))/4$, agreeing with Example 3 at $\omega=0$. To include an initial displacement or push, add the corresponding free motion.

In 19B, the weight of an old input was $e^{-k(t-s)}$. Here the weight changes sign. A push can increase or decrease the final displacement depending on when it occurred.

## 5. When numerical steps invent a growing oscillation

Return to $x''=-4x$ with $x(0)=1$ and $v(0)=0$. Write $x'=v$ and $v'=-4x$. A forward Euler step uses both slopes at the **old** state.

$$
x_{n+1}=x_n+hv_n,\qquad v_{n+1}=v_n-4hx_n.
$$

With $h=0.25$ the first two states are $(1,-1)$ and $(0.75,-2)$. The exact position at 0.5 s is $\cos(1)\approx0.5403$. The computed energy has already risen from 2 to 3.125 J.

Expand the energy after one step. The mixed terms cancel.

$$
E_{n+1}=\tfrac12(v_n-4hx_n)^2+2(x_n+hv_n)^2=(1+4h^2)E_n.
$$

For every positive step and nonzero initial energy, the simulation gains energy. The real spring conserves it. A growing graph might expose the numerical method.

### Try two improvements

**Heun's method (second-order Runge–Kutta).** Predict an endpoint using Euler. Evaluate the slope there and average it with the starting slope. For a state vector $Y$ and $Y'=F(t,Y)$,

$$
K_1=F(t_n,Y_n),\quad K_2=F(t_n+h,Y_n+hK_1),\quad
Y_{n+1}=Y_n+\frac h2(K_1+K_2).
$$

In the first step $K_1=(0,-4)$ and $K_2=(-1,-4)$. The corrected state is $(0.875,-1)$. Its energy is 2.03125 J. More accurate for this step, but still drifting.

**Update velocity first.** Set $v_{n+1}=v_n-4hx_n$, then $x_{n+1}=x_n+hv_{n+1}$. This is symplectic Euler. For this oscillator with $0<h<1$, it keeps the computed motion bounded, though the original energy oscillates.

![Energy drift of Euler and Heun compared with bounded velocity-first steps for the same spring]({{graph:19d-steps}})

*Read the vertical scales separately.* The left panel compares forward Euler with the exact 2 J. The right panel enlarges the range around 2 J for the two alternatives. All use $h=0.1$ s.

## 6. How small should a step be?

Use the simpler benchmark $y'=-y$, $y(0)=1$. At $t=1$ the exact answer is $e^{-1}\approx0.367879$. Euler multiplies by $1-h$ each step. Heun multiplies by $1-h+h^2/2$.

| Step $h$ | Euler at 1 | Absolute error | Heun at 1 | Absolute error |
|---|---|---|---|---|
| 0.5 | 0.250000 | 0.117879 | 0.390625 | 0.022746 |
| 0.25 | 0.316406 | 0.051473 | 0.372529 | 0.004650 |
| 0.125 | 0.343609 | 0.024271 | 0.368933 | 0.001054 |

On a fixed finite interval with sufficiently smooth dynamics, Euler's global error is typically proportional to $h$ and Heun's to $h^2$ for small steps. When no exact answer is known, compare $h,h/2,h/4$ at the **same final time**. Check a second prediction such as energy, positivity or total mass.

A step can also change the qualitative story. For $y'=-ky$ with $k>0$, forward Euler gives factor $1-kh$. Decay in magnitude requires $0<kh<2$. A positive quantity stays nonnegative at each step only if $kh\le1$.

## What we just did

First identify the state and write the force balance. For constant coefficients, the roots determine the free response. Add a particular response for forcing, then use both initial readings on the sum. When stepping numerically, specify the order of updates, compare step sizes and test a property predicted independently of the solver.

## Basic drills

**B1.** Find $A,B$ for $x=A\cos(2t)+B\sin(2t)$ with $x(0)=3$ and $v(0)=-4$.

<details>
<summary>Hint</summary>

Differentiate before setting $t=0$.

</details>

[Worked solution](solutions/19D-solutions.md#b1)

**B2.** Classify $x''+6x'+9x=0$ and write its general solution.

<details>
<summary>Hint</summary>

Factor the quadratic in $r$.

</details>

[Worked solution](solutions/19D-solutions.md#b2)

**B3.** For $m=2$ kg and $k=18$ N/m with no damping, find angular frequency and period.

<details>
<summary>Hint</summary>

Divide by mass first.

</details>

[Worked solution](solutions/19D-solutions.md#b3)

**B4.** Take one forward Euler step for $y'=t-y$ from $(0,2)$ with $h=0.1$.

<details>
<summary>Hint</summary>

Use the starting slope only.

</details>

[Worked solution](solutions/19D-solutions.md#b4)

## Intermediate drills

**I1.** Solve $x''+5x'+4x=0$ from $x(0)=0$, $v(0)=3$. Does it cross zero again at positive time?

<details>
<summary>Hint</summary>

Factor out the slower exponential.

</details>

[Worked solution](solutions/19D-solutions.md#i1)

**I2.** A circuit satisfies $q''+2q'+5q=0$ with $q(0)=1$, $q'(0)=0$. Find charge and the decay time scale.

<details>
<summary>Hint</summary>

The roots are a conjugate pair. Remember the derivative of the exponential.

</details>

[Worked solution](solutions/19D-solutions.md#i2)

**I3.** Find the response to $x''+4x=8$ from zero position and velocity. Check the static balance position.

<details>
<summary>Hint</summary>

Try a constant particular solution.

</details>

[Worked solution](solutions/19D-solutions.md#i3)

**I4.** Apply one Heun step to the same data as B4. Compare with the exact value $y(0.1)$ from $y=t-1+3e^{-t}$.

<details>
<summary>Hint</summary>

The second slope is evaluated at the predicted endpoint.

</details>

[Worked solution](solutions/19D-solutions.md#i4)

## Advanced drills

**A1.** Solve $x''+9x=6\cos(3t)$ from rest at zero. Why does a plain cosine trial fail?

<details>
<summary>Hint</summary>

Differentiate $t\sin(3t)$ twice.

</details>

[Worked solution](solutions/19D-solutions.md#a1)

**A2.** For $y'=-8y$, $y(0)=1$, compare forward Euler steps $h=0.1,0.2,0.3$. Which results decay and which stay positive?

<details>
<summary>Hint</summary>

Inspect the multiplier before iterating.

</details>

[Worked solution](solutions/19D-solutions.md#a2)

**A3.** For the oscillator in Example 5, show that Heun multiplies energy by $1+4h^4$ per step. What happens over many steps with fixed $h>0$?

<details>
<summary>Hint</summary>

Derive the corrected state, then square both components in the energy.

</details>

[Worked solution](solutions/19D-solutions.md#a3)

**A4.** A unit force acts on the spring of Example 4 from 0 to $\pi/2$, then vanishes. Find the state at switch-off and the later displacement.

<details>
<summary>Hint</summary>

Evaluate the constant-force solution and restart the free equation.

</details>

[Worked solution](solutions/19D-solutions.md#a4)

## Vocabulary

- **Characteristic roots** · exponents of free exponential solutions of a constant-coefficient linear equation.
- **Resonance** · strong response to a drive near a natural frequency. In the ideal undamped example the amplitude grows without bound.
- **Global error** · accumulated deviation from the exact solution at a specified time.
- **Numerical stability** · how errors and perturbations propagate as the update is repeated.

In [19E](19E-linear-systems-phase-portraits.md) we place position and velocity on separate axes. One point then specifies the whole spring state.

[19A](19A-ode-modeling.md) · [19B](19B-first-order-solution.md) · [19C](19C-advanced-first-order.md) · **19D** · [19E](19E-linear-systems-phase-portraits.md)
