# Session 19C — Changing variables and finding invariants

**Phase 2 · Differential equations · 100 min**

[19A](19A-ode-modeling.md) · [19B](19B-first-order-solution.md) · **19C** · [19D](19D-higher-order-numerical.md) · [19E](19E-linear-systems-phase-portraits.md)

In [19B](19B-first-order-solution.md), the fraction $P/(100-P)$ grew exponentially even though $P$ did not. Can we recognize such a change of variable **before** solving an equation?

*Before you start* · Use the product and chain rules, separation and integrating factors. When a formula has two inputs, a subscript such as $M_y$ means differentiate with respect to $y$ while holding $x$ fixed. The examples use scaled variables unless units are given.

## 1. A direction that depends only on a ratio

A test vehicle follows a direction map. Its slope at position $(x,y)$ is $1+y/x$ on the half-plane $x>0$. At $(1,2)$ and $(3,6)$ the commanded slope is 3. Moving both coordinates by the same scale factor leaves the direction unchanged.

Let $u=y/x$ measure the slope of the ray from the origin to the vehicle. The actual path slope is $y'$. The two differ because the ray rotates.

$$
y=xu,\qquad y'=u+xu',\qquad u+xu'=1+u.
$$

The copies of $u$ cancel. Integrating $u'=1/x$ and using $y(1)=2$ gives

$$
u=2+\ln x,\qquad y=x(2+\ln x).
$$

![Two paths sharing a direction law become parallel lines in log distance and ray slope]({{graph:19c-ratio}})

*Check the change of axes.* The right panel uses $s=\ln x$ horizontally and $u=y/x$ vertically. Both transformed lines have slope 1. Their different intercepts encode their initial rays.

Whenever $y'=F(y/x)$, the same substitution gives $xu'=F(u)-u$. Before dividing, look for $F(u)=u$. Each such root gives a straight path $y=ux$. This use of **homogeneous** refers to a scale-invariant direction law. In 19D, a homogeneous linear equation means one with zero external forcing.

## 2. A reciprocal turns crowding into a linear equation

A service gains users at an intrinsic rate of 2 per unit time, but the loss from crowding grows like the square of its size. In scaled units,

$$
y'=2y-y^2,\qquad y(0)=1.
$$

The equation is separable. Try a second method that will still work if the crowding coefficient changes with time. Keep $y=0$ as a separate solution. For $y>0$, take $z=1/y$. Its derivative automatically divides by the troublesome square.

$$
z'=-\frac{y'}{y^2}=-2z+1,
\qquad z(0)=1.
$$

This is the gap equation from 19A. Thus $z=1/2+e^{-2t}/2$ and $y=2/(1+e^{-2t})$. Inverting the attracting level $1/2$ recovers the population ceiling 2.

![The population rises towards two while its reciprocal relaxes towards one half]({{graph:19c-reciprocal}})

### Why this exponent works

For $y'+p(t)y=q(t)y^n$ with $n\ne0,1$, multiply by $(1-n)y^{-n}$. The first term is the derivative of $z=y^{1-n}$. We obtain

$$
z'+(1-n)p(t)z=(1-n)q(t).
$$

This Bernoulli substitution also works with changing coefficients. Restrict the calculation to a branch on which the powers and the inverse substitution are defined. Test $y=0$ in the original equation separately.

## 3. A conserved quantity hides inside a slope

A particle moves along a contour on a surface. A survey reports only the infinitesimal change in height,

$$
dH=(2xy+3)\,dx+(x^2+2y)\,dy.
$$

At constant height the right side is zero. Where $x^2+2y\ne0$ the slope is $y'=-(2xy+3)/(x^2+2y)$. Separating that fraction looks unpromising. Instead ask whether the two coefficients come from one function $H$.

Call them $M=2xy+3$ and $N=x^2+2y$. We need $H_x=M$ and $H_y=N$. Both cross derivatives $M_y$ and $N_x$ equal $2x$. To build the function, integrate $M$ while holding $y$ fixed.

$$
H=x^2y+3x+g(y),\qquad H_y=x^2+g'(y).
$$

Matching $N$ gives $g'=2y$, so take $g=y^2$. The contour through $(0,1)$ is

$$
x^2y+3x+y^2=1.
$$

The integration “constant” could depend on $y$ because the first integration held $y$ fixed. Dropping $g$ would lose the $2y$ term. Differentiate the final equality along a path to verify $M+Ny'=0$.

On an open rectangle with continuous first partial derivatives, $M_y=N_x$ is enough for such an $H$ to exist. On a region with a hole, local agreement alone may miss a global obstruction. [25D](25D-conservative-fields-potentials.md) revisits this condition through work around a loop.

### Repair a failed test

Consider $2y\,dx+x\,dy=0$ for $x>0$. The cross derivatives are 2 and 1. Multiplying by $x$ gives $2xy\,dx+x^2\,dy=d(x^2y)$. The conserved quantity is $x^2y$.

How could we have found $x$? Suppose a multiplier $\mu$ depends only on $x$. Expanding $(\mu M)_y=(\mu N)_x$ gives

$$
\frac{\mu'}{\mu}=\frac{M_y-N_x}{N}.
$$

Here the right side is $1/x$, hence $\mu=x$ works. If it still depends on both variables, this particular shortcut fails. A multiplier depending only on $y$ instead needs $(N_x-M_y)/M$ to depend only on $y$, where the denominator is nonzero.

## 4. A field and its perpendicular curves

An idealized map has circular level curves $x^2+y^2=C$ around a source. A probe moves perpendicular to each contour it meets. What paths are possible?

The tangent to a circle has slope $-x/y$ where $y\ne0$. At points where both slopes are finite and nonzero, the perpendicular slope is $y/x$. Solving $y'=y/x$ gives $y=kx$ for $x\ne0$. The case $k=0$ restores the horizontal path lost in dividing by $y$. Handle the vertical line $x=0$ directly from geometry.

![Circular contours meet radial paths at right angles and a family of tangents traces an envelope]({{graph:19c-geometry}})

*Left panel.* At $(3,4)$ the radius vector $(3,4)$ and tangent vector $(-4,3)$ have dot product zero. This check still works at a vertical tangent. At the origin a radius vector vanishes, so the map does not select a unique radial direction there.

## 5. Two ways a special solution changes the calculation

### Use one known path to find others

A feedback model gives $y'=y^2-1$. We already see $y=1$ is a constant solution. Measure another solution relative to it by writing $y=1+1/u$.

$$
-\frac{u'}{u^2}=\frac2u+\frac1{u^2}
\quad\Longrightarrow\quad u'+2u=-1.
$$

For $y(0)=0$ we need $u(0)=-1$. Thus $u=-(1+e^{-2t})/2$ and $y=(e^{-2t}-1)/(e^{-2t}+1)$. The solution moves from 0 towards $-1$, consistent with the sign of $y^2-1$ between the equilibria.

For a Riccati equation $y'=a+by+cy^2$ with a known solution $y_p$, the substitution $y=y_p+1/u$ cancels the terms independent of $1/u$. It gives $u'+(b+2cy_p)u=-c$. Keep the original $y_p$ and check for zeros of $u$.

### Find a path that a family of lines misses

Suppose the slope $p=y'$ also appears in $y=xp-p^2$. Each constant $p=c$ gives a line $y=cx-c^2$. Differentiate on a twice-differentiable branch.

$$
p=p+(x-2p)p'\quad\Longrightarrow\quad (x-2p)p'=0.
$$

The second possibility is $p=x/2$, giving $y=x^2/4$. Its derivative really is $x/2$. In the right panel each line touches this curve at $x=2c$, since $x^2/4-(cx-c^2)=(x-2c)^2/4$.

This envelope is a solution of the Clairaut equation. Dividing by $x-2p$ would erase it. A line and the envelope have the same value and slope at contact. Even the initial data there do not force a unique continuation.

## What we just did

| Clue in the equation | Quantity to try | What becomes simpler |
|---|---|---|
| Common scaling leaves the slope fixed | $u=y/x$ | Separate the ray slope from distance |
| A linear term and one power of $y$ | $z=y^{1-n}$ | Solve a linear equation |
| $M_y=N_x$ on a rectangle | $H_x=M$, $H_y=N$ | Follow a level set |
| Perpendicular families | Rotate a tangent by a right angle | Obtain a new direction field |
| A quadratic rate and a known solution | $1/(y-y_p)$ | Cancel the quadratic term |
| $y=xp+f(p)$ with $p=y'$ | Differentiate and keep both factors | Detect a possible envelope |

Before accepting an answer, substitute it back into the original equation. List each division, excluded axis and branch choice. A substitution can simplify a calculation and hide a valid solution in the same step.

## Basic drills

**B1.** Solve $y'=3+y/x$ for $x>0$ with $y(1)=2$.

<details>
<summary>Hint</summary>

Set $y=xu$.

</details>

[Worked solution](solutions/19C-solutions.md#b1)

**B2.** For $y'+y=y^3$ on a positive branch, write the transformed linear equation. Is zero also a solution?

<details>
<summary>Hint</summary>

Use $z=y^{-2}$.

</details>

[Worked solution](solutions/19C-solutions.md#b2)

**B3.** Check whether $(2x+y)\,dx+(x+4y)\,dy=0$ is exact. Find a potential.

<details>
<summary>Hint</summary>

The two cross derivatives are constant.

</details>

[Worked solution](solutions/19C-solutions.md#b3)

**B4.** A contour has tangent slope $-3/4$. Find a perpendicular slope and verify with vectors.

<details>
<summary>Hint</summary>

Choose a tangent with horizontal component 4.

</details>

[Worked solution](solutions/19C-solutions.md#b4)

## Intermediate drills

**I1.** Solve $y'=y/x+(y/x)^2$ through $(1,1)$ on its maximal positive interval. Recover any constant-ratio solution lost by division.

<details>
<summary>Hint</summary>

$xu'=u^2$.

</details>

[Worked solution](solutions/19C-solutions.md#i1)

**I2.** Solve $y'+y=e^t y^2$, $y(0)=1$, and find the first positive singularity.

<details>
<summary>Hint</summary>

The reciprocal obeys $z'-z=-e^t$.

</details>

[Worked solution](solutions/19C-solutions.md#i2)

**I3.** Find the contour through $(1,2)$ for $(3x^2+2y)\,dx+(2x+2y)\,dy=0$. Find its slope there.

<details>
<summary>Hint</summary>

Keep a function of $y$ after integrating in $x$.

</details>

[Worked solution](solutions/19C-solutions.md#i3)

**I4.** Find the orthogonal trajectories of $y=Cx^2$ on $x>0$.

<details>
<summary>Hint</summary>

Eliminate $C$ to get $y'=2y/x$.

</details>

[Worked solution](solutions/19C-solutions.md#i4)

## Advanced drills

**A1.** For $3y\,dx+x\,dy=0$ on $x>0$, find an integrating factor depending on $x$ and the solution through $(2,1)$.

<details>
<summary>Hint</summary>

Compute $(M_y-N_x)/N$.

</details>

[Worked solution](solutions/19C-solutions.md#a1)

**A2.** For $y'=1+(y-t)^2$, verify $y_p=t$ and use it to solve $y(0)=1$. When does the solution fail?

<details>
<summary>Hint</summary>

Substitute $y=t+1/u$.

</details>

[Worked solution](solutions/19C-solutions.md#a2)

**A3.** Find the line family and envelope of $y=xp-2p^2$, $p=y'$. Which line touches it at $x=4$?

<details>
<summary>Hint</summary>

Differentiate and factor before dividing.

</details>

[Worked solution](solutions/19C-solutions.md#a3)

**A4.** Find two different differentiable solutions of $y=xp-p^2$ with $y(2)=1$ and $y'(2)=1$. Join them to obtain a third solution.

<details>
<summary>Hint</summary>

Use the right panel of the geometry figure.

</details>

[Worked solution](solutions/19C-solutions.md#a4)

## Vocabulary

- **Invariant** · a quantity that stays constant along a solution.
- **Exact equation** · a differential relation that can be written $dH=0$.
- **Orthogonal trajectories** · a family meeting another family at right angles wherever both directions are defined.
- **Envelope** · a curve tangent to successive members of a family.

In [19D](19D-higher-order-numerical.md), position alone ceases to specify the current state. We will track velocity as well.

[19A](19A-ode-modeling.md) · [19B](19B-first-order-solution.md) · **19C** · [19D](19D-higher-order-numerical.md) · [19E](19E-linear-systems-phase-portraits.md)
