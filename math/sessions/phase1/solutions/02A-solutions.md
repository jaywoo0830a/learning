# 02A — Universal and existential claims · Worked solutions

[Return to the chapter](../02A-universal-and-existential-claims.md)

## Read the claim

### R1

> Read $\exists n\in\mathbb Z,\ n<0$.

**Approach** · Name the population.

At least one integer is negative.

### R2

> What does a witness establish?

**Approach** · Distinguish one from all.

It establishes an existential by satisfying its predicate.

### R3

> Write “no sample is wet”.

**Approach** · Negate a search.

$\neg\exists x\,W(x)$ over samples excludes every wet one.

## Check the reasoning

### V1

> Test $\forall n\in\mathbb N,\ n>0$.

**Approach** · Check our convention.

Zero belongs to the domain and fails.

### V2

> Does $\exists x\in\mathbb R,\ x^2=2$ hold?

**Approach** · Use a positive root.

Yes, $\sqrt2$ squares to 2.

### V3

> Evaluate “all elements of the empty set are blue”.

**Approach** · Seek a failure.

There is no offending element, so the universal holds.

## Construct an argument

### P1

> Negate “every integer has property P”.

**Approach** · Find one failure.

$\exists n\in\mathbb Z,\neg P(n)$ is sufficient and necessary.

### P2

> Prove some multiple of 7 is even.

**Approach** · Choose an even multiplier.

$14=7\cdot2=2\cdot7$ meets both tests.

### P3

> Show every real square is nonnegative.

**Approach** · Use signs.

Two positive or two negative factors give a positive product. Zero squares to zero.

### P4

> Express “some student solved both tasks”.

**Approach** · Keep one variable.

$\exists x(A(x)\land B(x))$ over students forces a shared solver.

## Build a counterexample

### C1

> Refute “all odd integers are prime”.

**Approach** · Try a square.

Nine is odd and equals $3\cdot3$.

### C2

> Refute “all positive reals exceed their squares”.

**Approach** · Try a number above one.

Two has square four.

## Repair a proof

### D1

> “Each group has a winner because some group won.” Repair.

**Approach** · Separate the groups.

Only existence in one group follows. To claim every group, exhibit a winner in each.

### D2

> Fix “some red ball is large” written with implication.

**Approach** · Exclude blue witnesses.

$\exists x(R(x)\land L(x))$ requires both facts about the same ball.

## Transfer the idea

### T1

> Translate “every valid file opens”.

**Approach** · Restrict with an arrow.

$\forall f(V(f)\Rightarrow O(f))$ over files.

### T2

> What record disproves a guarantee for all positive inputs?

**Approach** · Preserve the restriction.

A positive input with a failed output. A negative input lies outside the promise.
