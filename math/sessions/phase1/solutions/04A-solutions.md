# 04A — Mathematical induction · Worked solutions

[Return to the chapter](../04A-mathematical-induction.md)

## Read the claim

### R1

> What is the base for $n\ge3$?

**Approach** · Find the first permitted index.

Prove $P(3)$.

### R2

> State the induction hypothesis for $S_n=n^2$.

**Approach** · Freeze one index.

Assume $S_k=k^2$ for an arbitrary allowed k.

### R3

> What is the next target for $2^n\ge n+1$?

**Approach** · Replace every n.

$2^{k+1}\ge k+2$.

## Check the reasoning

### V1

> Check the sum formula at 4.

**Approach** · Add four terms.

$1+2+3+4=10=4\cdot5/2$.

### V2

> Does $P(k)\Rightarrow P(k+2)$ plus $P(0)$ cover all naturals?

**Approach** · Trace parity.

It reaches only even indices.

### V3

> Check the doubling step at zero.

**Approach** · Compare both sides.

$2^{1}=2=0+2$, so equality persists there.

## Construct an argument

### P1

> Prove the first n odd numbers sum to $n^2$ by induction.

**Approach** · Add the next odd number.

The empty sum is zero. From $k^2$ add $2k+1$ to get $(k+1)^2$.

### P2

> Prove $3\mid(7^n-1)$ for all naturals.

**Approach** · Expose the old difference.

Zero is divisible by 3. The next expression is $7(7^k-1)+6$, divisible under the hypothesis.

### P3

> Prove $\sum_{i=0}^n2^i=2^{n+1}-1$.

**Approach** · Start at n equal to zero.

The base is 1. Adding $2^{k+1}$ to $2^{k+1}-1$ gives $2^{k+2}-1$.

### P4

> Prove $3^n\ge2n+1$.

**Approach** · Compare the next linear target.

At zero both equal 1. Tripling the bound gives $6k+3\ge2k+3$ for $k\ge0$.

## Build a counterexample

### C1

> Give a property with a true step and a false base at 1.

**Approach** · Use a later threshold.

$n\ge2$ propagates upward but fails at 1.

### C2

> Give a property true for 1 through 100 but false later.

**Approach** · Use a cutoff.

$n\le100$ fails at 101.

## Repair a proof

### D1

> “Assume the formula at $k+1$ to prove it there.” Repair.

**Approach** · Use the preceding index.

Assume it only at k and derive the next case by the update.

### D2

> “Base 1 proves all $n\ge0$ by upward induction.” Repair.

**Approach** · Look below the base.

Check zero separately or start the induction there.

## Transfer the idea

### T1

> A balance starts at 5 and grows by 3 per step. Prove the formula.

**Approach** · Name the initial time zero.

$B_n=5+3n$ holds at zero. Adding 3 yields $5+3(k+1)$.

### T2

> A row of n adjacent squares shares edges. Count distinct edges for $n\ge1$.

**Approach** · Add three per square.

One has 4. Each new square shares one edge and adds 3, giving $3n+1$ by induction.
