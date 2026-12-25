# Solutions — 12A1 — Calculating with turns and scales

[Return to the chapter](../12A1-complex-numbers.md)

## Basic drills

### B1

> Reduce $i^{37}$ and $i^{-1}$.

The remainders modulo 4 are 1 and 3, giving $i$ and $-i$.

### B2

> Compute $(3-2i)+(1+5i)$ and $(3-2i)(1+5i)$.

Addition gives $4+3i$. The product is $3+13i-10i^2=13+13i$.

### B3

> Find the conjugate and modulus of $-3+4i$.

The conjugate is $-3-4i$ and the radius is $\sqrt{9+16}=5$.

### B4

> Find $1/(1+i)$.

Multiplication by $(1-i)/(1-i)$ gives $(1-i)/2$.

## Intermediate drills

### I1

> Write $-1-i$ as $rE(\theta)$ with $0\le\theta<2\pi$.

Both coordinates are negative and equal. The result is $\sqrt2E(5\pi/4)$.

### I2

> Evaluate $(1+i)^8$ without expanding.

$(\sqrt2)^8E(8\pi/4)=16E(2\pi)=16$.

### I3

> Find all square roots of $-8i$.

The radius is $2\sqrt2$ and the angles can be $-\pi/4,3\pi/4$. The roots are $2-2i,-2+2i$.

### I4

> Find the multiplier taking $1+i$ to $-2+2i$ and describe it.

$(-2+2i)/(1+i)=2i$. It doubles lengths and turns by $\pi/2$ counterclockwise.

## Advanced drills

### A1

> Solve $z^4=-16$ and give rectangular coordinates.

Radius 2 and angles $\pi/4+k\pi/2$ give all four independent sign combinations $\pm\sqrt2\pm i\sqrt2$.

### A2

> Describe all $z$ satisfying $|z-1|=|z+i|$.

Writing $z=x+iy$ yields $(x-1)^2+y^2=x^2+(y+1)^2$. Cancellation gives the perpendicular bisector $y=-x$.

### A3

> A monic real cubic has roots 2 and $1+3i$. Find it.

The factors give $(x-2)((x-1)^2+9)=x^3-4x^2+14x-20$.

### A4

> For $w=e^{2\pi i/6}$ compute $\sum_{k=0}^5 w^{2k}$ and $\sum_{k=0}^5 w^{6k}$. Why do they differ?

The first visits the three cube roots of unity twice, so it sums to zero. Every term of the second is 1, giving 6.
