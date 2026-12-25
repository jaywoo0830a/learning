# Solutions — 12D — What can a rotating sensor recover?

[Return to the chapter](../12D-sampling-and-rotation.md)

## Basic drills

### B1

> A disk turns twice per second. At eight frames per second what is the angular step?

The step is $2\pi(2)/8=\pi/2$ radians.

### B2

> With $w=e^{i\pi/4}$ find $w^3$ and $w^8$.

$w^3=(-1+i)/\sqrt2$ and $w^8=1$.

### B3

> For $h_k=2+3C_k+4S_k$ find $h_2$ and $h_6$.

$h_2=2+4=6$ and $h_6=2-4=-2$.

### B4

> Give a negative frequency indistinguishable from 2 turns/s at eight frames/s.

$2-8=-6$ turns/s. The phase difference per frame is exactly a full turn.

## Intermediate drills

### I1

> For the unit mark at one turn/s find the displacement between successive frames as a length.

The squared distance is $2-2\cos(\pi/4)=2-\sqrt2$. The chord is $\sqrt{2-\sqrt2}$, shorter than the arc $\pi/4$.

### I2

> A signal has $h_0=8,h_2=3,h_4=0,h_6=5$. Fit $d+aC_k+bS_k$ and predict $h_1$.

Both pair means are 4. The half-differences are 4 and $-1$. Thus $h_1=4+3/\sqrt2$.

### I3

> For eight equally spaced frames compute $\sum_{k=0}^7e^{2\pi i(3k)/8}$.

The step is not 1 but its eighth power is 1. The geometric sum is zero.

### I4

> Derive $T_4(x)$ from the recurrence.

$T_4=2x(4x^3-3x)-(2x^2-1)=8x^4-8x^2+1$.

## Advanced drills

### A1

> A recording at eight frames/s is consistent with one counterclockwise turn/s. If $-10\le f\le10$, list all compatible rates using both coordinates. Does a frame at $1/16$ s distinguish all of them?

$f=1+8m$ gives $-7,1,9$. The extra frame separates 1 from the other two. The rates $-7$ and 9 differ by 16, so at that frame their points still agree.

### A2

> An error of $+0.8$ occurs only at frame 2. Find the changes to the three all-frame estimates.

The mean changes by $0.8/8=0.1$. The cosine coefficient is unchanged. The sine coefficient rises by $0.8/4=0.2$.

### A3

> Prove that the eight samples of $\cos(7\theta_k)$ equal those of $\cos\theta_k$ and explain the sine sign.

$7\theta_k=2\pi k-\theta_k$. Periodicity and evenness preserve the cosine. Oddness reverses the sine, so a second coordinate distinguishes the two positive rates.

### A4

> Given the horizontal samples $1,1/2,-1/2$ of a unit disk starting at the rightmost point with a constant step, predict the next two and describe the remaining ambiguity.

The recurrence is $x_{k+1}=x_k-x_{k-1}$. It gives $-1,-1/2$. Steps $\pm\pi/3$ modulo full turns produce the same horizontal record, so the direction and hidden full turns remain unknown.
