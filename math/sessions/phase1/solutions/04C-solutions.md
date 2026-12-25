# 04C — Recursion and structural induction · Worked solutions

[Return to the chapter](../04C-recursion-and-structural-induction.md)

## Read the claim

### R1

> Name the constructors of the original grammar.

**Approach** · Identify starting and joining operations.

A number leaf starts an expression and binary addition joins two.

### R2

> Which subtrees does $((1+2)+3)$ have directly below its root?

**Approach** · Find the outer addition.

They are $(1+2)$ and 3.

### R3

> What is the length of the empty list?

**Approach** · Use the base rule.

It is zero.

## Check the reasoning

### V1

> Evaluate $((1+2)+(4+5))$.

**Approach** · Work from leaves.

The two sums give 3 and 9, hence 12.

### V2

> Count leaves and joins of $(2+(3+4))$.

**Approach** · Mark the numbers.

There are three leaves and two joins.

### V3

> Can a finite binary expression have four leaves and four joins?

**Approach** · Apply the count.

No. Four leaves require three joins.

## Construct an argument

### P1

> Define recursive depth with a leaf at zero.

**Approach** · Count the longest path.

$d(a)=0$ at leaves and $d(A+B)=1+\max(d(A),d(B))$.

### P2

> Show the total number of nodes is odd.

**Approach** · Use the count identity.

$L+I=2I+1$ is odd.

### P3

> Show a binary tree of depth d has at most $2^d$ leaves.

**Approach** · Bound both children.

A leaf meets the bound. Each child of a join has depth at most $d-1$, giving a total at most $2\cdot2^{d-1}$ by induction.

### P4

> Show doubling every leaf doubles the computed sum.

**Approach** · Use one case per rule.

A leaf doubles by definition. If children return twice their old values then the join gives $2a+2b=2(a+b)$.

## Build a counterexample

### C1

> Refute “equal values imply equal trees”.

**Approach** · Compare a leaf to a join.

The leaf 3 and $(1+2)$ both return 3.

### C2

> Refute “depth two always gives four leaves”.

**Approach** · Use unequal depths.

$(1+(2+3))$ has depth two and three leaves.

## Repair a proof

### D1

> “Assume the property for one child.” Repair the join proof.

**Approach** · Count recursive inputs.

Use the hypothesis for both children since both contribute leaves and joins.

### D2

> “A recursive call can always repeat the same input.” Repair.

**Approach** · Find a decreasing measure.

Calling the same unsolved problem need never stop. Require smaller finite subtrees here.

## Transfer the idea

### T1

> A binary merge joins ten files into one. How many merges?

**Approach** · Count the decrease.

Each merge reduces the file count by one. Nine reductions reach one.

### T2

> An expression editor adds unary negation. Prove leaves still equal binary joins plus one.

**Approach** · Check the extra case.

The leaf and join cases are unchanged. A unary wrapper preserves both counts, so the identity survives.
