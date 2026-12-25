# Solutions — 12B1 — From individual terms to running totals

[Return to the chapter](../12B1-sequences-series-foundations.md)

## Basic drills

### B1

> Find term 12 of $7,11,15,\ldots$ under a constant-increment rule.

Eleven increments of 4 give $7+44=51$.

### B2

> Find the fifth term of $81,-27,9,\ldots$ under a fixed ratio.

The ratio is $-1/3$, so $a_5=81(-1/3)^4=1$.

### B3

> Expand $\sum_{k=0}^3 2^k$ and count the terms.

The four terms give $1+2+4+8=15$.

### B4

> A meter reads 47 after step 9 and 58 after step 10. Find the tenth contribution.

$a_{10}=58-47=11$.

## Intermediate drills

### I1

> An arithmetic sequence has $a_3=11$ and $a_8=31$. Find the first term and $S_8$.

$d=4$, so $a_1=3$. The sum is $8(3+31)/2=136$.

### I2

> Compute $\sum_{k=2}^6 3^k$.

The five terms begin at 9. The geometric sum is $9(3^5-1)/2=1089$.

### I3

> If $S_n=3n^2+4$ for $n\ge1$, find $a_1$ and $a_n$ for $n\ge2$.

$a_1=7$. For $n\ge2$, the constant cancels and $a_n=3(n^2-(n-1)^2)=6n-3$.

### I4

> A signal starts at 12 and has ratio $-1/3$. Find its limiting signed sum and its sum of magnitudes.

The signed sum is $12/(1+1/3)=9$. Magnitudes use $1/3$, giving 18.

## Advanced drills

### A1

> Starting with 5 J and halving each time, how many pulses leave at most 0.01 J undelivered?

The limiting sum is 10 J. Require $10/2^n\le0.01$, so $2^n\ge1000$. Ten pulses are necessary and sufficient.

### A2

> A ball dropped from 12 m travels 36 m in the idealized infinite rebound model. Find the constant rebound height ratio.

$36=12+24r/(1-r)$ gives $r/(1-r)=1$, hence $r=1/2$.

### A3

> Evaluate $\sum_{k=1}^{10}(2k^2-3k+1)$.

The square sum is 385 and the linear sum is 55. Thus $2(385)-3(55)+10=615$.

### A4

> A meter reads $B_n=50+4(1-2^{-n})$ from $n=0$. Find the first three increments, the eventual meter reading and the total change.

The increments are $2,1,1/2$. The reading tends to 54 but the total added is $54-50=4$.
