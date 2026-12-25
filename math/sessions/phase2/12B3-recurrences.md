# Session 12B3 — Predicting the next state

**Phase 2 · Angles, maps and sequences · 80 min**

[← 12B2](12B2-sequences-series-advanced.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12C1 →](12C1-geometric-transformations.md)

A reservoir retains 80% of its water each day and receives 6 L every evening. Does the level rise by 6 L a day? Follow the amount just after each refill. The order of the daily events matters.

*Before you start* · Use geometric progressions from [12B1](12B1-sequences-series-foundations.md), induction from [12B2](12B2-sequences-series-advanced.md) and matrix columns from [12A2](12A2-matrices-vectors.md).

## 1. Move the origin to the level that stays fixed

Let $x_0=10$ L. The first readings are $x_1=0.8(10)+6=14$ and $x_2=17.2$. In general $x_{n+1}=0.8x_n+6$. A level $L$ that reproduces itself must solve $L=0.8L+6$, giving 30 L. Subtract this equality from the update.

$$
x_{n+1}-30=0.8(x_n-30),\qquad x_n=30-20(0.8)^n.
$$

The **gap** is geometric. To get within 1 L of the target we need $20(0.8)^n<1$, first true at $n=14$. The store never reaches 30 exactly from this starting value.

If the refill came first and then 20% of everything drained, the update would be $0.8(x_n+6)$. Measured after each drain, the fixed level is now 24 L. The event schedule belongs in the model.

![Reservoir readings approach thirty and a cobweb follows the same update against the diagonal]({{graph:12b3-cobweb}})

*Read the right panel.* Start at 10 on the horizontal axis. Go vertically to the update line to obtain 14. Go horizontally to the diagonal to reuse 14 as the next input. Repeat. The crossing of the lines is where input and output agree.

## 2. Does every fixed point attract?

For $x_{n+1}=ax_n+b$ with $a\ne1$, the fixed point is $L=b/(1-a)$ and $x_n-L=a^n(x_0-L)$. This one expression separates several behaviours.

| Multiplier | Behaviour from a different starting level |
|---|---|
| $0<a<1$ | Approaches from the same side |
| $-1<a<0$ | Alternates sides while approaching |
| $a=0$ | Arrives in one step |
| $a=-1$ | Repeats a two-step cycle |
| $\lvert a\rvert>1$ | Distance from the fixed point increases |

When $a=1$ the update simply adds $b$. If $b=0$ every state is fixed. Otherwise no fixed state exists.

Starting at 8, a controller corrects a fraction $g$ of its error from a target of 10. Its update is $x_{n+1}=x_n+g(10-x_n)$. At $g=1.5$ it crosses the target each step but halves the error magnitude. At $g=2.2$ the error magnitude grows by 20% each step. More aggressive correction can destabilize the system.

![Two correction gains produce shrinking and growing alternation around the same target]({{graph:12b3-feedback}})

## 3. When a system remembers two readings

A sequence begins $F_0=0$, $F_1=1$ and each later term adds the two preceding terms. The list begins $0,1,1,2,3,5,8$. Knowing the current value 1 alone does not distinguish the first and second occurrences. Store a pair.

$$
\begin{pmatrix}F_{n+2}\\F_{n+1}\end{pmatrix}
=\begin{pmatrix}1&1\\1&0\end{pmatrix}
\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}.
$$

Applying the matrix $n$ times advances the pair by $n$ steps. A two-step scalar memory becomes a one-step vector update. The spring in [19E](19E-linear-systems-phase-portraits.md) similarly needs two numbers, position and velocity.

Can we skip straight to a distant term? Try a geometric pattern $r^n$ in $F_{n+2}=F_{n+1}+F_n$. For nonzero $r$, division gives $r^2=r+1$. Both roots $\phi=(1+\sqrt5)/2$ and $\psi=(1-\sqrt5)/2$ work. Any linear combination also works.

$$
F_n=A\phi^n+B\psi^n,\qquad A+B=0,\quad A\phi+B\psi=1.
$$

Solving gives $F_n=(\phi^n-\psi^n)/\sqrt5$. The formula satisfies the same two starting values and the same update, so induction gives agreement for all $n$. Since $|\psi/\phi|<1$, the ratio $F_{n+1}/F_n$ tends to $\phi$.

### What if the roots coincide?

For $u_{n+2}=4u_{n+1}-4u_n$, the equation $(r-2)^2=0$ gives only one distinct root. Divide $u_n$ by $2^n$ and call the result $v_n$. Then $v_{n+2}-v_{n+1}=v_{n+1}-v_n$. Its first differences are constant, so $u_n=(A+Bn)2^n$.

## 4. Estimate a model from data, then test it

A device reports $4,10,13,14.5$ at equal intervals. If the update is $x_{n+1}=ax_n+b$, subtract two consecutive updates to get

$$
x_{n+2}-x_{n+1}=a(x_{n+1}-x_n).
$$

The first two differences are 6 and 3. Their ratio gives $a=1/2$. Then $10=4/2+b$ gives $b=8$. Before using the last reading to adjust anything, predict it. The model gives $13/2+8=14.5$, agreeing with the observation. It predicts a limiting value of 16.

If all readings had been 4, many different pairs with $4a+b=4$ would fit. Observing only a fixed point cannot reveal how quickly a disturbed system returns.

## What we just did

Choose a measurement time and enough state variables to compute the next state. A fixed level is a useful new zero. The multiplier of the gap predicts stability. For a two-step linear law try geometric terms, check both starting values, then compare with a reading held back from fitting.

## Basic drills

**B1.** Find the next two values for $x_0=2$, $x_{n+1}=3x_n+1$.

<details>
<summary>Hint</summary>

Feed each output back as input.

</details>

[Worked solution](solutions/12B3-solutions.md#b1)

**B2.** Find the fixed point of $x_{n+1}=0.75x_n+5$.

<details>
<summary>Hint</summary>

Set the next value equal to the current one.

</details>

[Worked solution](solutions/12B3-solutions.md#b2)

**B3.** For $x_{n+1}=6-x_n$ and $x_0=1$ give the first three updates.

<details>
<summary>Hint</summary>

The gap multiplier is $-1$.

</details>

[Worked solution](solutions/12B3-solutions.md#b3)

**B4.** Find $F_7$ using the chapter's indexing.

<details>
<summary>Hint</summary>

Begin at $F_0=0$.

</details>

[Worked solution](solutions/12B3-solutions.md#b4)

## Intermediate drills

**I1.** Solve $x_{n+1}=0.6x_n+8$, $x_0=5$.

<details>
<summary>Hint</summary>

Subtract the steady value.

</details>

[Worked solution](solutions/12B3-solutions.md#i1)

**I2.** A store loses 10% per day. Compare fixed amounts for adding 5 after the loss and adding 5 before the loss.

<details>
<summary>Hint</summary>

Write two different updates.

</details>

[Worked solution](solutions/12B3-solutions.md#i2)

**I3.** An affine update produces $2,8,11,12.5$. Recover its coefficients and predict the next reading.

<details>
<summary>Hint</summary>

Take the ratio of consecutive differences.

</details>

[Worked solution](solutions/12B3-solutions.md#i3)

**I4.** Write a matrix advancing $(u_{n+1},u_n)$ for $u_{n+2}=3u_{n+1}-2u_n$. Apply it to $(4,1)$.

<details>
<summary>Hint</summary>

Copy the old first coordinate into the second.

</details>

[Worked solution](solutions/12B3-solutions.md#i4)

## Advanced drills

**A1.** For the previous recurrence with $u_0=1,u_1=4$ find a closed form.

<details>
<summary>Hint</summary>

Factor $r^2-3r+2$.

</details>

[Worked solution](solutions/12B3-solutions.md#a1)

**A2.** Solve $u_{n+2}=4u_{n+1}-4u_n$ with $u_0=1,u_1=6$.

<details>
<summary>Hint</summary>

Divide by $2^n$ and inspect first differences.

</details>

[Worked solution](solutions/12B3-solutions.md#a2)

**A3.** Prove $\sum_{j=1}^{n}F_j=F_{n+2}-1$ for $n\ge1$.

<details>
<summary>Hint</summary>

Replace each term by the difference of two later terms.

</details>

[Worked solution](solutions/12B3-solutions.md#a3)

**A4.** For correction gain $g$, determine all real values giving convergence to the target from every start. Which give convergence without crossing?

<details>
<summary>Hint</summary>

Apply the stability test to $1-g$.

</details>

[Worked solution](solutions/12B3-solutions.md#a4)

## Vocabulary

- **Recurrence** · a rule for producing later terms from preceding ones.
- **Fixed point** · an input reproduced by an update.
- **Cobweb diagram** · repeated evaluation shown by alternating between the graph of the update and the diagonal.
- **Characteristic equation** · the algebraic condition for a geometric pattern to satisfy a linear recurrence.

[← 12B2](12B2-sequences-series-advanced.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12C1 →](12C1-geometric-transformations.md)
