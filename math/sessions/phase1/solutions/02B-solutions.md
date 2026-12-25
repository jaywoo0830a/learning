# 02B — Order and dependence · Worked solutions

[Return to the chapter](../02B-order-and-dependence.md)

## Read the claim

### R1

> Who chooses first in $\exists y\,\forall x$?

**Approach** · Read from the left.

The witness y must be fixed before x.

### R2

> In $\forall x\,\exists y\,\forall z$, may y depend on z?

**Approach** · List earlier information.

Only x precedes y. A later z cannot guide it.

### R3

> Write “one tutor helps everyone”.

**Approach** · Choose once.

$\exists t\,\forall s\,H(t,s)$ over tutors and students.

## Check the reasoning

### V1

> Check $\forall x\in\mathbb R\,\exists y\in\mathbb R,\ x+y=0$.

**Approach** · Cancel x.

Choose $y=-x$ for each input.

### V2

> Check the reversed order for the same equation.

**Approach** · Test 0 and 1.

A common y would equal both 0 and $-1$, impossible.

### V3

> Does exchanging two universal quantifiers change a claim over fixed domains?

**Approach** · List the pairs.

No. Both orders test every pair.

## Construct an argument

### P1

> Negate $\exists x\,\forall y,\ x\le y$.

**Approach** · Flip both quantifiers.

$\forall x\,\exists y,\ x>y$ denies a least element.

### P2

> Negate $\forall x\,\exists y,\ P(x)\Rightarrow Q(y)$ with the arrow inside both scopes.

**Approach** · Negate the arrow last.

$\exists x\,\forall y\,(P(x)\land\neg Q(y))$.

### P3

> Find a single upper bound for every $x\in(0,1)$.

**Approach** · The bound may be real.

One exceeds each allowed x, even though it is outside the interval.

### P4

> Give a uniform input tolerance for $f(x)=5x+8$.

**Approach** · Subtract outputs.

$\delta=\varepsilon/5$ works since the constant cancels and differences scale by five.

## Build a counterexample

### C1

> Disprove $\exists n\in\mathbb N\,\forall m\in\mathbb N,\ n>m$.

**Approach** · Respond after n.

Choose $m=n+1$. It defeats any candidate.

### C2

> Refute the exchange of mixed quantifiers on two elements.

**Approach** · Use equality.

Each element equals itself. No single element equals both 0 and 1.

## Repair a proof

### D1

> “I choose $y=x+1$ before seeing x.” Repair the statement.

**Approach** · Move the choice.

This rule proves $\forall x\,\exists y,\ y>x$, which allows dependence.

### D2

> “A formula for delta uses x, so uniform control is impossible.” Repair.

**Approach** · Consider alternative formulas.

One choice may be wasteful. Disprove all common choices, as in the square example.

## Transfer the idea

### T1

> Every file opens on some device. Must one device open all?

**Approach** · Separate compatibility.

Two files each exclusive to a different device satisfy the premise only.

### T2

> For $x,y\in[0,3]$ give one tolerance for the square.

**Approach** · Bound the sum.

$|x+y|\le6$, so $\delta=\varepsilon/6$ works throughout.
