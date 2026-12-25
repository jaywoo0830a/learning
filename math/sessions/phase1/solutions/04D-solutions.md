# 04D — Invariants and extremal arguments · Worked solutions

[Return to the chapter](../04D-invariants-and-extremal-arguments.md)

## Read the claim

### R1

> What is invariant under placing a domino?

**Approach** · Subtract color counts.

The dark count minus light count stays fixed.

### R2

> What is an inversion in a list?

**Approach** · Compare positions and values.

It is a pair $i<j$ with $a_i>a_j$.

### R3

> What is an extremal choice?

**Approach** · Consider the longest path.

It selects an object attaining a maximum or minimum of a chosen quantity.

## Check the reasoning

### V1

> Count inversions in $(3,2,1)$.

**Approach** · List pairs.

All three pairs are reversed.

### V2

> How many of 10 objects in 3 boxes must some box contain at least?

**Approach** · Test capacity three.

Three boxes of capacity three hold nine, so one contains at least four.

### V3

> Can moves adding two reach 11 from 4?

**Approach** · Track parity.

No. Every reachable state is even.

## Construct an argument

### P1

> Prove 6 integers contain a pair differing by a multiple of 5.

**Approach** · Group remainders.

Five classes force a shared class. Subtracting cancels the remainder.

### P2

> Prove a full six by six board admits a tiling.

**Approach** · Give a placement.

Pair consecutive cells in each row. Six rows of three dominoes cover all cells exactly once.

### P3

> Show swaps preserve the sum of a list.

**Approach** · Inspect changed positions.

The contribution changes from $a+b$ to $b+a$, which is equal. All other values stay fixed.

### P4

> Bound the number of adjacent inverted swaps on n entries.

**Approach** · Count all pairs.

At most $n(n-1)/2$ pairs can be inverted. Each permitted swap removes exactly one.

## Build a counterexample

### C1

> Refute “strict decrease always forces termination”.

**Approach** · Try fractions.

$1,1/2,1/4,\ldots$ decreases indefinitely.

### C2

> Refute “equal color counts guarantee a tiling” on arbitrary subsets.

**Approach** · Separate two opposite colors.

Keep only cells $(1,1)$ and $(1,4)$. They differ in color but are not adjacent.

## Repair a proof

### D1

> “Even area implies tileability.” Repair.

**Approach** · Recall the damaged board.

Even area is necessary. Opposite corner removal passes area and fails color balance.

### D2

> “A sorted list has zero inversions, so the algorithm stops eventually.” Repair.

**Approach** · Explain progress.

Each inverted adjacent swap drops the nonnegative integer count by one. When no adjacent descent remains, the list is sorted.

## Transfer the idea

### T1

> A transfer moves units between two tanks without loss. Can $(3,5)$ become $(4,5)$?

**Approach** · Add the volumes.

Eight would become nine. Conservation rules it out.

### T2

> Among 25 time stamps prove three share an hour on a 12-hour dial.

**Approach** · Use 12 boxes.

At most two per hour allows 24. A third is forced in some hour.
