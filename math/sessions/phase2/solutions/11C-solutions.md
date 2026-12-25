# Solutions — 11C — From exponential growth to hyperbolas

[Return to the chapter](../11C-hyperbolic-functions.md)

## Basic drills

### B1

> Find $\cosh0,\sinh0,\tanh0$.

Their mean is 1, half-difference 0 and imbalance 0.

### B2

> Compute $\cosh(\ln 3)$ and $\sinh(\ln 3)$.

The mean is $5/3$ and the half-difference is $4/3$.

### B3

> Given $\sinh t=-5/12$, find $\cosh t$.

$\cosh^2t=1+25/144=169/144$. The mean is positive, so $\cosh t=13/12$.

### B4

> Which reciprocal has no real singularity?

$\operatorname{sech}$ is always defined because $\cosh t\ge1$. Both other reciprocal readings divide by a function vanishing at zero.

## Intermediate drills

### I1

> Find $\tanh(2t)$ when $\tanh t=1/2$.

$\tanh(2t)=2\tanh t/(1+\tanh^2t)=4/5$.

### I2

> Solve $\cosh t=17/8$ over the reals.

The vertical coordinate is $\pm15/8$. Thus $e^t=4$ or $1/4$, giving $t=\pm\ln4$.

### I3

> Invert an imbalance of $-3/5$.

$e^{2t}=(2/5)/(8/5)=1/4$. Therefore $t=-\ln2$.

### I4

> Show that $\cosh t-1=2\sinh^2(t/2)$.

With $a=t/2$, $\cosh t=\cosh^2a+\sinh^2a=1+2\sinh^2a$.

## Advanced drills

### A1

> A cable has profile $y=2\cosh(x/2)$ and equal supports at height 4. Find the horizontal span.

The supports are at $\pm2\operatorname{arcosh}2$. The span is $4\ln(2+\sqrt3)$.

### A2

> If $\cosh a=5/4$ and $\sinh a>0$, find $e^{3a}$ without first finding $a$.

The positive half-difference is $3/4$. Hence $e^a=2$ and $e^{3a}=8$.

### A3

> A meter reads 0.9 and later 0.99. By what factor did the ratio $g/h$ change?

The two ratios are 19 and 199. Their quotient is $199/19\approx10.47$. A small reading change near saturation can hide a large gain change.

### A4

> For $v(t)=3\tanh(2t)$ find the time at which $v=1.5$. After learning derivatives, verify $v'=6-(2/3)v^2$.

$2t=\operatorname{artanh}(1/2)=\ln3/2$, so $t=\ln3/4$. Differentiation gives $6(1-\tanh^2(2t))=6-(2/3)v^2$.
