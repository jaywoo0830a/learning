# 05C — Functions and mappings · Worked solutions

[Return to the chapter](../05C-functions-and-mappings.md)

## Read the claim

### R1

> What is a codomain?

**Approach** · Read the arrow.

It is the specified target set B.

### R2

> Write surjectivity using quantifiers.

**Approach** · Start at an output.

$\forall y\in B\,\exists x\in A,\ f(x)=y$.

### R3

> What is a collision?

**Approach** · Compare inputs.

Distinct inputs have the same output.

## Check the reasoning

### V1

> Is $x\mapsto x+1$ onto the naturals from the naturals?

**Approach** · Look at zero.

No. Zero has no natural predecessor.

### V2

> Is $x\mapsto2x$ injective on integers?

**Approach** · Cancel a factor.

Yes, $2x=2y$ implies $x=y$.

### V3

> Does a constant function on two inputs have an inverse?

**Approach** · Count preimages.

Its one output has two preimages. Recovery fails.

## Construct an argument

### P1

> Find the inverse of $3x-2$ on the reals.

**Approach** · Solve for x.

$y=3x-2$ iff $x=(y+2)/3$. Both substitutions give the identity.

### P2

> Prove a composition of surjections is surjective.

**Approach** · Choose preimages backward.

For target z choose y with $g(y)=z$. Choose x with $f(x)=y$. Then $g(f(x))=z$.

### P3

> Show if $g\circ f$ is injective then f is injective.

**Approach** · Start with equal intermediate values.

$f(a)=f(b)$ gives equal final outputs. Injectivity of the composition yields $a=b$.

### P4

> Compute the real preimage of $[1,4]$ under squaring.

**Approach** · Bound the magnitude.

$1\le|x|\le2$ gives $[-2,-1]\cup[1,2]$.

## Build a counterexample

### C1

> Refute “every injection is onto”.

**Approach** · Leave an unused target.

Send a single input to 1 in $\{1,2\}$. There is no collision but 2 is missed.

### C2

> Refute “functions commute under composition”.

**Approach** · Use a shift and doubling.

At zero, shifting by 1 then doubling gives 2. Reversing gives 1.

## Repair a proof

### D1

> “$\sqrt{x^2}=x$ for all reals.” Repair.

**Approach** · Check negative inputs.

The principal root is $|x|$. Equality with x needs $x\ge0$.

### D2

> “A preimage requires a bijection.” Repair.

**Approach** · Distinguish sets from functions.

A preimage collects all inputs meeting a target condition. It can be empty or contain many inputs.

## Transfer the idea

### T1

> A projection discards the second coordinate. Can it be inverted on the plane?

**Approach** · Change only the discarded coordinate.

$(1,2)$ and $(1,3)$ both give 1. No inverse can distinguish them.

### T2

> A machine scales by 3 then adds 5. Decode an output of 17.

**Approach** · Undo the final step first.

Subtracting 5 gives 12, then dividing by 3 gives 4.
