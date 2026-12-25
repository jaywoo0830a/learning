# Solutions — 12B2 — Finding cancellations and proving patterns

[Return to the chapter](../12B2-sequences-series-advanced.md)

## Basic drills

### B1

> Write $1/(5\cdot6)$ as a difference of unit fractions.

$1/5-1/6=(6-5)/30=1/30$.

### B2

> Find $\sum_{k=3}^9(1/k-1/(k+1))$.

The answer is $1/3-1/10=7/30$.

### B3

> Find the next term of $4,9,16,25$ assuming constant second differences.

The next difference is 11, so the term is 36.

### B4

> Which block contains entry 21 in the repeated-number display?

$T_5=15$ and $T_6=21$. The entry is the last 6.

## Intermediate drills

### I1

> Sum $1/(k(k+2))$ from 1 to $n$ for $n\ge2$.

Use $\frac12(1/k-1/(k+2))$. Two terms survive at each end, giving $\frac12(1+1/2-1/(n+1)-1/(n+2))$.

### I2

> Sum $1/(\sqrt{k+1}+\sqrt k)$ from 4 to 24.

The sum of $\sqrt{k+1}-\sqrt k$ is $\sqrt{25}-\sqrt4=3$.

### I3

> Evaluate $\sum_{k=1}^{15}\lfloor\sqrt k\rfloor$.

The three full blocks contribute $1(3)+2(5)+3(7)=34$.

### I4

> Find the limit of $(5n^2+7)/(n^2-2n)$ for $n\ge3$. Can its terms form a convergent infinite sum?

The ratio tends to 5. The terms of any convergent series must tend to zero because they are differences of consecutive converging totals. This series diverges.

## Advanced drills

### A1

> Prove by induction that $7^n-1$ is divisible by 6 for positive integers.

The first value is 6. The step $7^{k+1}-1=7(7^k-1)+6$ preserves divisibility by 6. Both induction requirements hold.

### A2

> A sequence has $a_1=2$ and $a_{n+1}-a_n=3n+1$. Find $a_n$.

$a_n=2+3(n-1)n/2+(n-1)$. The empty sum at $n=1$ gives 2.

### A3

> How many full power-of-two blocks after the first term suffice to guarantee a harmonic partial sum of at least 11 by the bound in Example 4?

$1+m/2\ge11$ gives $m=20$ blocks, ending at $2^{20}$. The bound need not be sharp.

### A4

> Show that a nonconstant quadratic cannot fit $1,4,9,16,26$ at consecutive indices. Can finitely many matching values prove a sequence is quadratic?

First differences are $3,5,7,10$, giving $2,2,3$. A quadratic requires constant second differences. Even matching differences through finitely many indices leave later terms free unless a rule is assumed.
