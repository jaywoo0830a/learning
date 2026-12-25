# 03A — Direct and contrapositive proof · Worked solutions

[Return to the chapter](../03A-direct-and-contrapositive-proof.md)

## Read the claim

### R1

> What may an arbitrary even integer be assumed to satisfy?

**Approach** · Use the definition.

$n=2k$ for some integer k. No positivity is given.

### R2

> Negate “both are even”.

**Approach** · Use De Morgan.

At least one is odd for integers.

### R3

> Give the contrapositive of $a>b\Rightarrow a+c>b+c$.

**Approach** · Negate strict inequalities.

$a+c\le b+c\Rightarrow a\le b$.

## Check the reasoning

### V1

> Check $n=2k$ implies $n^3=2(4k^3)$.

**Approach** · Expand.

$(2k)^3=8k^3$ gives the required identity.

### V2

> Is odd times odd odd?

**Approach** · Expand two witnesses.

$(2a+1)(2b+1)=2(2ab+a+b)+1$, so yes.

### V3

> Does $n^2$ even imply $4\mid n^2$?

**Approach** · Use parity first.

Yes, $n=2k$ gives $4k^2$.

## Construct an argument

### P1

> Prove a multiple of 12 is a multiple of 4.

**Approach** · Regroup.

$12k=4(3k)$ supplies the witness.

### P2

> Prove the difference of two odd integers is even.

**Approach** · Cancel the ones.

$(2u+1)-(2v+1)=2(u-v)$.

### P3

> If $n^3$ is odd prove n is odd.

**Approach** · Assume even instead.

An even n has cube $8k^3$, even. The contrapositive follows.

### P4

> Show $3\mid n^2$ implies $3\mid n$.

**Approach** · Square the nonzero remainders.

Remainders 1 and 2 square to 1 modulo 3. Neither permits divisibility, forcing remainder zero.

## Build a counterexample

### C1

> Refute $4\mid n^2\Rightarrow4\mid n$.

**Approach** · Try the smallest positive even input.

Two squares to four but is not divisible by four.

### C2

> Refute “even product implies both even”.

**Approach** · Use different parities.

$2\cdot3$ is even with an odd factor.

## Repair a proof

### D1

> “Let odd a and b both equal $2k+1$.” Repair.

**Approach** · Allow independent choices.

Use $2k+1$ and $2j+1$ since the inputs may differ.

### D2

> “Take the square root of $2k$ to get twice an integer.” Repair.

**Approach** · Eliminate odd candidates.

An odd square is odd by expansion. Therefore an integer with even square is even.

## Transfer the idea

### T1

> A map preserves distances. Show different inputs stay different.

**Approach** · Use positive separation.

Different points have positive distance. Their images have that same positive distance.

### T2

> A process always conserves total mass. How could two readings rule out this model in exact arithmetic?

**Approach** · Negate the consequence.

Different totals contradict conservation, so that transition cannot obey the model.
