# Solutions — 12B3 — Predicting the next state

[Return to the chapter](../12B3-recurrences.md)

## Basic drills

### B1

> Find the next two values for $x_0=2$, $x_{n+1}=3x_n+1$.

$x_1=7$ and $x_2=22$.

### B2

> Find the fixed point of $x_{n+1}=0.75x_n+5$.

$0.25L=5$ gives $L=20$.

### B3

> For $x_{n+1}=6-x_n$ and $x_0=1$ give the first three updates.

The list continues $5,1,5$. The fixed point 3 is never reached.

### B4

> Find $F_7$ using the chapter's indexing.

$F_5=5$, $F_6=8$, so $F_7=13$.

## Intermediate drills

### I1

> Solve $x_{n+1}=0.6x_n+8$, $x_0=5$.

The fixed point is 20. The initial gap is $-15$, so $x_n=20-15(0.6)^n$.

### I2

> A store loses 10% per day. Compare fixed amounts for adding 5 after the loss and adding 5 before the loss.

The constants are 5 and 4.5 in a map of slope 0.9. Division by 0.1 gives 50 and 45 respectively.

### I3

> An affine update produces $2,8,11,12.5$. Recover its coefficients and predict the next reading.

$a=3/6=1/2$, $b=8-1=7$. The next reading is $12.5/2+7=13.25$.

### I4

> Write a matrix advancing $(u_{n+1},u_n)$ for $u_{n+2}=3u_{n+1}-2u_n$. Apply it to $(4,1)$.

The matrix is $\begin{pmatrix}3&-2\\1&0\end{pmatrix}$. The next pair is $(10,4)$.

## Advanced drills

### A1

> For the previous recurrence with $u_0=1,u_1=4$ find a closed form.

The roots are 1 and 2. The form $A+B2^n$ gives $A+B=1$, $A+2B=4$, hence $u_n=-2+3\cdot2^n$.

### A2

> Solve $u_{n+2}=4u_{n+1}-4u_n$ with $u_0=1,u_1=6$.

The scaled sequence starts at 1 and 3 and has constant difference 2. Thus $u_n=(1+2n)2^n$.

### A3

> Prove $\sum_{j=1}^{n}F_j=F_{n+2}-1$ for $n\ge1$.

The recurrence gives $F_j=F_{j+2}-F_{j+1}$. The sum telescopes to $F_{n+2}-F_2$, and $F_2=1$.

### A4

> For correction gain $g$, determine all real values giving convergence to the target from every start. Which give convergence without crossing?

The condition $|1-g|<1$ gives $0<g<2$. Avoiding a sign change requires $1-g\ge0$, giving $0<g\le1$. At 1 the target is reached immediately.
