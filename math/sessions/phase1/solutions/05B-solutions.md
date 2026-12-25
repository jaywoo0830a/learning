# 05B — Relations and equivalence · Worked solutions

[Return to the chapter](../05B-relations-and-equivalence.md)

## Read the claim

### R1

> What does symmetry require?

**Approach** · Reverse an edge.

If $aRb$ then $bRa$.

### R2

> Define transitivity.

**Approach** · Join two links.

$aRb$ and $bRc$ imply $aRc$.

### R3

> Read $[a]$.

**Approach** · Look for related elements.

It is the set of all objects equivalent to a.

## Check the reasoning

### V1

> Are 8 and 2 equivalent modulo 3?

**Approach** · Subtract.

Their difference 6 is divisible by 3, so yes.

### V2

> Is strict less-than reflexive?

**Approach** · Test equal inputs.

No number is strictly less than itself.

### V3

> Is equality antisymmetric?

**Approach** · Test the conclusion.

Yes. Mutual equality already forces identical objects.

## Construct an argument

### P1

> Prove same parity is an equivalence.

**Approach** · Use differences.

Self-differences are even. Negatives and sums of even differences are even, giving symmetry and transitivity.

### P2

> Prove inclusion is antisymmetric.

**Approach** · Test elements both ways.

Mutual inclusion gives exactly the same members, hence equal sets.

### P3

> Describe the class of 1 modulo 4.

**Approach** · Add multiples.

$\{1+4k:k\in\mathbb Z\}$ lists all and only integers differing from 1 by a multiple of 4.

### P4

> Prove having equal outputs under a fixed function defines an equivalence.

**Approach** · Use properties of equality.

Each output equals itself, equality reverses, and two equalities with a shared middle output chain.

## Build a counterexample

### C1

> Refute transitivity of distance at most one on the line.

**Approach** · Take three adjacent integers.

0 relates to 1 and 1 to 2, yet 0 and 2 differ by two.

### C2

> Refute “all partial orders are total”.

**Approach** · Use subsets.

Neither singleton of a two-element set contains the other.

## Repair a proof

### D1

> “Antisymmetric means no reverse edges at all.” Repair.

**Approach** · Inspect loops.

Reverse edges are permitted when the two endpoints coincide.

### D2

> “Every distinct representative defines a distinct class.” Repair.

**Approach** · Change representative by a multiple.

1 and 4 modulo 3 give the same class. Distinct classes require inequivalent representatives.

## Transfer the idea

### T1

> Which angle in $[0,360)$ represents $-45$ degrees?

**Approach** · Add one turn.

315 degrees lies in the interval and differs by 360.

### T2

> Are $x^2+2$ and $x^2-8$ in the same constant-difference class?

**Approach** · Subtract.

Their difference is the constant 10 on the real line, so yes.
