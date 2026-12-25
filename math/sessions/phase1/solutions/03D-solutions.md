# 03D — Discovery and proof design · Worked solutions

[Return to the chapter](../03D-discovery-and-proof-design.md)

## Read the claim

### R1

> What does an equality case identify?

**Approach** · Compare the two sides.

It identifies precisely the inputs where the bound is attained.

### R2

> What is the gap for $a^2+b^2\ge2ab$?

**Approach** · Subtract.

$a^2+b^2-2ab=(a-b)^2$.

### R3

> Which way must a lemma point to prove a target?

**Approach** · Imagine the final inference.

The proved lemma together with the hypotheses must imply the target.

## Check the reasoning

### V1

> Check the bound at $a=2,b=5$.

**Approach** · Compute the gap.

$29-20=9=(2-5)^2$.

### V2

> Is $F(4)-F(3)=4$?

**Approach** · Evaluate both.

$10-6=4$, as required.

### V3

> How many pairs from five distinct objects?

**Approach** · Order then divide.

There are $5\cdot4/2=10$ unordered pairs.

## Construct an argument

### P1

> Prove $a^2+4b^2\ge4ab$.

**Approach** · Choose a square.

$(a-2b)^2\ge0$ expands to the claim, with equality at $a=2b$.

### P2

> Prove $x+1/x\ge2$ for $x>0$.

**Approach** · Clear the positive denominator.

$(x-1)^2\ge0$ implies $x^2+1\ge2x$. Divide by x.

### P3

> Sum the first n odd numbers by cancellation.

**Approach** · Subtract adjacent squares.

$2k-1=k^2-(k-1)^2$. Summation leaves $n^2$.

### P4

> Show $1+2+\cdots+100=5050$ by pairing.

**Approach** · Use two copies.

Each of 100 pairs gives 101. Divide 10100 by two.

## Build a counterexample

### C1

> Disprove the reciprocal bound for all nonzero reals.

**Approach** · Use a negative input.

At $-1$ the sum is $-2$.

### C2

> Break “equal squares imply equal numbers” with unequal nonzero inputs.

**Approach** · Change sign.

$3,-3$ square to 9 and differ.

## Repair a proof

### D1

> “Squaring always preserves an inequality.” Repair.

**Approach** · Control signs.

On nonnegative inputs order is preserved. At $-3<-2$ it reverses.

### D2

> “Pairing requires even n.” Repair.

**Approach** · Use a second copy.

A reversed list supplies exactly n partners, including a second middle entry when n is odd.

## Transfer the idea

### T1

> Minimize $x^2-6x+14$ over the reals.

**Approach** · Expose a nonnegative gap.

$(x-3)^2+5$ has minimum 5 at 3.

### T2

> A network joins each pair of n stations once. Count links.

**Approach** · Count ordered endpoints.

There are $n(n-1)$ ordered choices. Each link appears twice, giving $n(n-1)/2$.
