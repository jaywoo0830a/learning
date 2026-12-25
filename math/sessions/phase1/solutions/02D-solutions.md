# 02D — Existence and uniqueness · Worked solutions

[Return to the chapter](../02D-existence-and-uniqueness.md)

## Read the claim

### R1

> Read $\exists!x$.

**Approach** · Count witnesses.

Exactly one x qualifies.

### R2

> Write “at most one” for P.

**Approach** · Compare any two.

$\forall u,v\,((P(u)\land P(v))\Rightarrow u=v)$ allows zero witnesses.

### R3

> What extra claim upgrades at most one to exactly one?

**Approach** · Supply a candidate.

$\exists x\,P(x)$ rules out zero.

## Check the reasoning

### V1

> Count real roots of $x^2=0$.

**Approach** · Factor.

Only zero has square zero, giving one.

### V2

> Count real roots of $x^2+1=0$.

**Approach** · Use a lower bound.

The left side is at least one, giving none.

### V3

> Does $x=x$ have a unique integer solution?

**Approach** · Try two integers.

Both 0 and 1 work, so uniqueness fails.

## Construct an argument

### P1

> Prove $2x-7=1$ has exactly one real solution.

**Approach** · Find and force.

Four works. Every solution must satisfy $2x=8$, hence equal four.

### P2

> Prove a set has at most one maximum.

**Approach** · Compare candidates.

Maxima a and b satisfy $a\le b$ and $b\le a$, forcing equality.

### P3

> Show three integers contain two of the same parity.

**Approach** · Count classes.

If even and odd each occurred at most once, there could be only two integers.

### P4

> Give a constructive witness for a rational between real numbers 1 and 2.

**Approach** · Use a midpoint.

$3/2$ is a quotient of integers strictly between the bounds.

## Build a counterexample

### C1

> Refute “at most one implies existence”.

**Approach** · Use an impossible predicate.

$x^2=-1$ over the reals has zero solutions and thus at most one.

### C2

> Refute “a unique minimum value forces one input”.

**Approach** · Square a quantity with two zeros.

$(x^2-4)^2$ reaches zero at both 2 and $-2$.

## Repair a proof

### D1

> “I found 3, so it is unique.” Repair for $x^2=9$.

**Approach** · Look across zero.

Both signs work. Restricting to nonnegative inputs leaves 3 as the unique root.

### D2

> Fix division by $1-a$ in a fixed point proof.

**Approach** · Separate the zero divisor.

When $a=1$, $x+b=x$ reduces to $b=0$. All or no inputs work.

## Transfer the idea

### T1

> Can a device with output $|x|$ recover the input from 5?

**Approach** · List preimages.

Both 5 and $-5$ work. One sign restriction would resolve the ambiguity.

### T2

> A reservoir updates by $x\mapsto0.8x+6$. Find the unique steady volume.

**Approach** · Set output equal to input.

$0.2x=6$ forces 30. Substitution gives $24+6=30$.
