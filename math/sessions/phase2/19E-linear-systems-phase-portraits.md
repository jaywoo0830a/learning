# Session 19E — Reading a system in the phase plane

**Phase 2 · Differential equations · 105 min**

[19A](19A-ode-modeling.md) · [19B](19B-first-order-solution.md) · [19C](19C-advanced-first-order.md) · [19D](19D-higher-order-numerical.md) · **19E**

Two rooms exchange air through a fan. One starts with more of a tracer gas than the other. Will the concentrations approach zero, approach a common value or keep changing forever? A plot with both concentrations on its axes can answer this without a time axis.

*Before you start* · Use matrix multiplication from [12A2](12A2-matrices-vectors.md) and the spring in [19D](19D-higher-order-numerical.md). We will derive the eigenvalue calculation as we need it. In the formulas below a dot denotes a time derivative.

## 1. A quantity that stays fixed and one that fades

Use two equal, well-mixed rooms with balanced exchange and no outside losses. Each minute the exchanged volume is half the volume of either room. Let $x,y$ be concentrations in mg per cubic metre, initially 8 and 2.

$$
\dot x=\tfrac12(y-x),\qquad \dot y=\tfrac12(x-y).
$$

At $(8,2)$ the rates are $(-3,3)$. After a short time $h$ the point moves approximately by $(-3h,3h)$. Its direction in the plane is up and left. A phase portrait draws these directions and the paths they produce.

Add the equations. The sum $s=x+y$ has $\dot s=0$, so it remains 10. Subtract them. The difference $d=x-y$ has $\dot d=-d$, giving $d=6e^{-t}$. Now undo the change of variables.

$$
x=\frac{s+d}{2}=5+3e^{-t},\qquad
y=\frac{s-d}{2}=5-3e^{-t}.
$$

![Two readings converge to five while the state travels along the line of constant total towards the equilibrium diagonal]({{graph:19e-exchange}})

*Connect the two panels.* At $t=\ln 3$ the readings are 6 and 4. On the right this is one point $(6,4)$, still on $x+y=10$. Time is encoded by progress along the path.

Every point on $x=y$ is stationary. The starting total selects the destination $(5,5)$. A small change in the starting total selects a nearby destination, so no single point attracts an entire neighbourhood.

The arithmetic mean works because the room volumes are equal. With unequal volumes the conserved amount is $V_1x+V_2y$. This is the weighting issue from [16C2](16C2-advanced-integral-interpretation.md).

## 2. Find the right directions when addition is no longer obvious

Write a linear system as $\dot X=AX$, where $X$ is a column of state variables. A solution that stays on one line has a particularly simple form. Substitute $X(t)=e^{\lambda t}v$ with a fixed nonzero vector $v$.

$$
\lambda e^{\lambda t}v=Ae^{\lambda t}v
\quad\Longrightarrow\quad Av=\lambda v.
$$

The direction $v$ is an eigenvector. Its eigenvalue $\lambda$ gives the exponential rate along that line. A nonzero solution of $(A-\lambda I)v=0$ requires a zero determinant.

Consider two interacting deviations governed by

$$
A=\begin{pmatrix}-2&1\\2&-3\end{pmatrix},
\qquad X(0)=\begin{pmatrix}3\\0\end{pmatrix}.
$$

Compute $\det(A-\lambda I)=(-2-\lambda)(-3-\lambda)-2=(\lambda+1)(\lambda+4)$. The first row gives $v_2=(2+\lambda)v_1$. Choosing $v_1=1$ gives directions $(1,1)$ and $(1,-2)$.

Resolve the starting point using $a+b=3$ and $a-2b=0$. Thus $a=2$, $b=1$ and

$$
X(t)=2e^{-t}\begin{pmatrix}1\\1\end{pmatrix}
+e^{-4t}\begin{pmatrix}1\\-2\end{pmatrix}.
$$

Both parts shrink, but the second fades much faster. The path approaches the origin almost parallel to $(1,1)$. Check at time zero. The derivative of the formula gives $(-6,6)$, matching $AX(0)$.

Apply the same test to Example 1. Its matrix sends $(1,1)$ to zero and $(1,-1)$ to $-(1,-1)$. The steady mean and the fading contrast were eigenmodes all along.

## 3. A spring becomes a point moving in a plane

The spring $x''+bx'+4x=0$ has state $X=(x,v)$, with $v=x'$. Its matrix is

$$
\begin{pmatrix}\dot x\\\dot v\end{pmatrix}
=\begin{pmatrix}0&1\\-4&-b\end{pmatrix}
\begin{pmatrix}x\\v\end{pmatrix}.
$$

The determinant test gives $\lambda^2+b\lambda+4=0$, exactly the characteristic equation of 19D. This conversion works for any equation solved for its highest derivative. Use $x,x',\ldots,x^{(n-1)}$ as $n$ state variables and shift each derivative one place.

At the rightmost point $(1,0)$ the state velocity is $(0,-4)$, so the trajectory goes downward. At $(0,-2)$ the state velocity is $(-2,2b)$, so the point moves left and, for positive damping, also upward. That fixes clockwise orientation regardless of damping.

![Clockwise closed energy curves become inward spirals when the damper removes energy]({{graph:19e-spring}})

For $b=0$ the curves $v^2+4x^2=\text{constant}$ are ellipses. For $b=2$ the roots are $-1\pm i\sqrt3$. A turn reflects the imaginary part. The negative real part supplies the decay. The energy check $E'=-2v^2$ rules out a closed nonstationary orbit because each full trip would lose energy.

**Check the numerical method too.** Velocity-first Euler in 19D has update matrix $\begin{pmatrix}1-4h^2&h\\-4h&1\end{pmatrix}$. Its determinant is 1 and trace is $2-4h^2$. For $0<h<1$ the two eigenvalues are distinct complex conjugates with product 1. Both have magnitude 1, so repeated steps stay bounded. For a discrete update, inspect eigenvalue magnitudes. For a continuous equation, inspect real parts.

## 4. Classify a linear portrait without solving the whole trajectory

For $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ write $T=a+d$ and $D=ad-bc$. Expanding the determinant gives

$$
\lambda^2-T\lambda+D=0,
\qquad \lambda=\frac{T\pm\sqrt{T^2-4D}}2.
$$

The product $D$ tells whether two real roots have opposite signs. Their sum $T$ reveals the common sign when the product is positive. For complex conjugates the shared real part is $T/2$.

| Condition | Motion near the origin for the linear system |
|---|---|
| $D<0$ | Saddle. One direction contracts and one expands. |
| $D>0$, $T^2>4D$ | Node. Inward for $T<0$, outward for $T>0$. |
| $D>0$, $T^2<4D$, $T\ne0$ | Spiral. Inward for $T<0$, outward for $T>0$. |
| $D>0$, $T=0$ | Centre. Nonzero orbits close and do not converge. |
| $D>0$, $T^2=4D$ | Repeated real root. Inspect the independent eigenvectors. |
| $D=0$ | A zero eigenvalue. Inspect the equilibrium set and the other direction. |

![A stable node and a saddle have different futures for initial points close to an invariant axis]({{graph:19e-portraits}})

*Compare the same initial state.* For $\dot x=-x$, $\dot y=-2y$ all starts approach zero. Reversing the second sign gives $y=y_0e^{2t}$. Even a tiny nonzero $y_0$ eventually dominates. Only points on the horizontal axis converge in the second panel.

**Repeated roots need a second check.** Both $-I$ and $\begin{pmatrix}-1&1\\0&-1\end{pmatrix}$ have the repeated root $-1$. The first preserves every direction. For the second, $y=y_0e^{-t}$ and $(e^tx)'=y_0$, so $x=(x_0+y_0t)e^{-t}$. The extra $t$ matches the repeated-root spring in 19D.

## 5. Two coupled masses, two frequencies

Two unit masses between walls are joined by three identical unit springs, one at each outer end and one between them. Displacements from rest are $x_1,x_2$. The coupling stretches by $x_2-x_1$. The two force balances are

$$
x_1''=-2x_1+x_2,\qquad x_2''=x_1-2x_2.
$$

A complete initial state needs four numbers, both displacements and both velocities. With $v_i=x_i'$ the first-order system has the form

$$
\frac{d}{dt}\begin{pmatrix}x_1\\x_2\\v_1\\v_2\end{pmatrix}
=
\begin{pmatrix}0&0&1&0\\0&0&0&1\\-2&1&0&0\\1&-2&0&0\end{pmatrix}
\begin{pmatrix}x_1\\x_2\\v_1\\v_2\end{pmatrix}.
$$

The same sum and difference used for the two rooms simplify the motion.

$$
s=x_1+x_2,\quad d=x_1-x_2,\qquad
s''=-s,\quad d''=-3d.
$$

In the same-direction motion the middle spring keeps its length. In opposite-direction motion it stretches, raising the angular frequency from 1 to $\sqrt3$. These two independent patterns are called normal modes.

Release the first mass from 1 and the second from 0 with both velocities zero. Then $s(0)=d(0)=1$ and

$$
x_1=\frac{\cos t+\cos(\sqrt3 t)}2,\qquad
x_2=\frac{\cos t-\cos(\sqrt3 t)}2.
$$

The room model gave first derivatives of the two modes. Here the very same spatial patterns obey second-order equations. An exchange process equalizes concentrations. Inertia lets the masses pass through their resting positions.

## 6. A pendulum has more than one equilibrium

A damped pendulum in scaled units obeys $\dot\theta=\omega$, $\dot\omega=-\sin\theta-\omega$. Set both rates to zero. The hanging position $(0,0)$ and upright position $(\pi,0)$ are equilibria, repeated every full turn.

For a small displacement $u$ from $\theta_*$, approximate $\sin(\theta_*+u)$ by $\sin\theta_*+u\cos\theta_*$. The local state $(u,\omega)$ then has matrix

$$
J=\begin{pmatrix}0&1\\-\cos\theta_*&-1\end{pmatrix}.
$$

At the bottom $T=-1,D=1$, giving an inward spiral. At the top $T=-1,D=-1$, giving a saddle. A single nonlinear law produces different local portraits.

This matrix is the **Jacobian**. Each row lists the slopes of one rate with respect to the state variables. For a smooth system, if no eigenvalue has zero real part, the linearization determines the local stability type in the sense of attraction, repulsion or a saddle. It does not predict how far a large disturbance can travel.

### When a centre is inconclusive

In a scaled predator–prey model $\dot x=x(1-y)$ and $\dot y=y(x-1)$, the positive equilibrium is $(1,1)$. Linearization gives $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. The eigenvalues are purely imaginary. Check a second quantity before concluding that the nonlinear paths close.

For $x,y>0$ let $H=x-\ln x+y-\ln y$. The chain rule gives

$$
\dot H=(x-1)(1-y)+(y-1)(x-1)=0.
$$

Each term $z-\ln z$ has a strict minimum at 1 and grows without bound at both positive-domain ends. Nearby nonminimum levels are closed curves surrounding $(1,1)$. The vector field is nonzero on each such curve, so trajectories go around them. The conserved quantity supplies the evidence that linearization alone could not provide.

## 7. Can the measurements distinguish two models?

Return to the tracer experiment. A technician records the following rounded readings in mg per cubic metre.

| Minute | Room 1 | Room 2 |
|---|---|---|
| 0 | 8.00 | 2.00 |
| 1 | 6.10 | 3.90 |
| 2 | 5.41 | 4.59 |
| 3 | 4.65 | 4.35 |

**Pause before calculating.** Did the fan simply change speed after minute 2? Choose a measurement that could rule out that explanation.

The first two gaps shrink from 6 to 2.20 to 0.82. For an exchange coefficient $k$ in each room, $d'=-2kd$. The first interval gives $k=-\ln(2.20/6)/2\approx0.502$ per minute. This predicts a gap of about 0.81 at minute 2, close to the measured 0.82.

At minute 3 the gap is 0.30, still close to the original prediction $6e^{-3}$. Yet the total is now 9.00. Any exchange-only model with equal fixed volumes preserves the sum, even if $k$ changes with time. Rounding each value to the nearest 0.01 cannot account for a loss of 1.00 in the sum.

A real loss to the outside and a common downward shift in the instrument readings could both explain the discrepancy. Test the instruments against a reference sample before fitting a leak rate. The difference estimates exchange. The sum tests the assumption that the rooms form a closed system.

## What we just did

Choose enough state variables to determine all next rates. Find the equilibria, then look for combinations that move independently. Check one arrow directly to orient a portrait. Distinguish a conserved direction from an attracting one, and a continuous rate from a discrete multiplier.

The five chapters now form a complete investigation. A balance gives a rate law. A suitable variable exposes a solvable equation. A numerical method extends prediction to harder inputs. A phase portrait tests whether the predicted motion fits the structure of the model.

## Basic drills

**B1.** For $\dot x=y$, $\dot y=-9x-2y$, evaluate the state velocity at $(1,-1)$ and describe its direction.

<details>
<summary>Hint</summary>

Substitute the two coordinates in order.

</details>

[Worked solution](solutions/19E-solutions.md#b1)

**B2.** Two equal rooms in Example 1 start at 12 and 4. Find their limiting concentrations and their initial rates.

<details>
<summary>Hint</summary>

The sum is constant and the gap decays.

</details>

[Worked solution](solutions/19E-solutions.md#b2)

**B3.** Classify the origin for $\dot x=-3x$, $\dot y=2y$. Which starts approach it?

<details>
<summary>Hint</summary>

Write the two scalar solutions.

</details>

[Worked solution](solutions/19E-solutions.md#b3)

**B4.** Convert $x'''+2x''-x'+3x=0$ to a first-order system. How many initial readings are needed?

<details>
<summary>Hint</summary>

Use consecutive derivatives as coordinates.

</details>

[Worked solution](solutions/19E-solutions.md#b4)

## Intermediate drills

**I1.** For $A=\begin{pmatrix}-3&1\\1&-3\end{pmatrix}$ solve $\dot X=AX$ from $(2,0)$.

<details>
<summary>Hint</summary>

Test $(1,1)$ and $(1,-1)$.

</details>

[Worked solution](solutions/19E-solutions.md#i1)

**I2.** For $A=\begin{pmatrix}1&-3\\3&1\end{pmatrix}$ classify the origin, determine rotation and give the trajectory from $(1,0)$.

<details>
<summary>Hint</summary>

Separate uniform growth from the rotation matrix.

</details>

[Worked solution](solutions/19E-solutions.md#i2)

**I3.** Solve $\dot x=-2x+y$, $\dot y=-2y$ from $(0,3)$. When does $x$ attain its maximum for $t\ge0$?

<details>
<summary>Hint</summary>

Solve for $y$ before multiplying the first equation by $e^{2t}$.

</details>

[Worked solution](solutions/19E-solutions.md#i3)

**I4.** For the coupled masses in Example 5 start from $(x_1,x_2)=(2,-2)$ at rest. Find both positions and the period.

<details>
<summary>Hint</summary>

The sum starts at zero with zero derivative.

</details>

[Worked solution](solutions/19E-solutions.md#i4)

## Advanced drills

**A1.** Two well-mixed rooms have volumes 100 and 200 cubic metres and exchange 10 cubic metres per minute in each direction. Initial concentrations are 9 and 0 mg per cubic metre. Find the common limit and time scale of the gap.

<details>
<summary>Hint</summary>

Track total tracer mass and subtract the two concentration equations.

</details>

[Worked solution](solutions/19E-solutions.md#a1)

**A2.** Classify the origin as $a$ varies in $\dot x=y$, $\dot y=-4x-ay$. Include the transitions.

<details>
<summary>Hint</summary>

The determinant stays 4. Track the trace and discriminant.

</details>

[Worked solution](solutions/19E-solutions.md#a2)

**A3.** Consider $\dot x=-y-x(x^2+y^2)$ and $\dot y=x-y(x^2+y^2)$. Why does the linear prediction miss the long-run motion?

<details>
<summary>Hint</summary>

Differentiate $R=x^2+y^2$.

</details>

[Worked solution](solutions/19E-solutions.md#a3)

**A4.** A reversible reaction converts species A to B at rate $2a$ and B to A at rate $b$, with concentrations initially $(a,b)=(6,0)$. Derive the system and solve using a conserved quantity. What would separate measurements of only $a+b$ reveal about the rates?

<details>
<summary>Hint</summary>

Each conversion removes exactly what it adds to the other species.

</details>

[Worked solution](solutions/19E-solutions.md#a4)

## Vocabulary

- **Phase plane** · a plot whose two coordinates describe one state at an instant.
- **Eigenmode** · an independent pattern of evolution associated with an eigenvalue and its direction.
- **Asymptotic stability** · sufficiently nearby starts remain close and converge to the equilibrium.
- **Linearization** · the first-order approximation to a vector field near a chosen state.
- **Jacobian** · the matrix of first partial derivatives of the rate functions.

[19A](19A-ode-modeling.md) · [19B](19B-first-order-solution.md) · [19C](19C-advanced-first-order.md) · [19D](19D-higher-order-numerical.md) · **19E**
