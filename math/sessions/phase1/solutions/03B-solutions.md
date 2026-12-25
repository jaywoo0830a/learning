# 03B — Contradiction and impossibility · Worked solutions

[Return to the chapter](../03B-contradiction-and-impossibility.md)

## Read the claim

### R1

> What opens a contradiction proof of Q?

**Approach** · Keep the original premises.

Add $\neg Q$ temporarily.

### R2

> Negate “there is no least rational”.

**Approach** · Undo the negation.

There exists a least rational.

### R3

> What two statements clash in the fraction proof?

**Approach** · Inspect common factors.

The pair has no common factor greater than one and both share 2.

## Check the reasoning

### V1

> Is $p^2=2q^2$ enough to force p even?

**Approach** · Use 03A.

Yes, the right side is even, hence p is even.

### V2

> Check 30031 has factor 59.

**Approach** · Multiply.

$59(500+9)=29500+531=30031$.

### V3

> Does a contradiction require a false original theorem?

**Approach** · Track the temporary assumption.

No. Deriving a clash under its negation establishes the theorem.

## Construct an argument

### P1

> Prove there is no least positive real.

**Approach** · Halve a candidate.

A least positive m would have $0<m/2<m$, contradicting leastness.

### P2

> Decide whether the integers strictly below $-1$ have a greatest member and justify your answer.

**Approach** · Inspect the boundary.

The greatest is $-2$. It qualifies and any larger integer is at least $-1$.

### P3

> Prove $\sqrt3$ is irrational.

**Approach** · Work modulo three.

A reduced fraction gives $p^2=3q^2$. Nonzero residues square to 1, forcing $3\mid p$. Substituting $p=3k$ gives $q^2=3k^2$, forcing the same factor in q, impossible.

### P4

> Prove rational plus irrational is irrational.

**Approach** · Isolate one term.

If $r+x=s$ with r and s rational, then $x=s-r$ is rational by common denominators, a contradiction.

## Build a counterexample

### C1

> Disprove “two even entries already contradict a fraction”.

**Approach** · Allow unreduced form.

$2/4$ is a perfectly valid fraction.

### C2

> Refute “product of listed primes plus one is always prime”.

**Approach** · Try six primes.

The product through 13 plus 1 equals $59\cdot509$.

## Repair a proof

### D1

> “Assume Q and derive Q, proving Q.” Repair.

**Approach** · Check the starting point.

This proves only $Q\Rightarrow Q$. Start from given facts or derive a contradiction from $\neg Q$.

### D2

> “All divisors of N are new primes.” Repair.

**Approach** · Remember 1 and composites.

Every prime divisor is outside the list because division by a listed prime leaves 1.

## Transfer the idea

### T1

> Can a finite list of distinct readings have no maximum if nonempty?

**Approach** · Compare in sequence.

Keep the greater at each step. The final survivor dominates every entry, contradicting absence of a maximum.

### T2

> An exact length is $\sqrt2$ metres. Can an integer number of millimetres equal it?

**Approach** · Convert units.

That would give $\sqrt2=n/1000$, a rational expression, impossible.
