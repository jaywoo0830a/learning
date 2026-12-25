# 04D — Invariants and extremal arguments

**Phase 1 · Discrete reasoning · Core · 90 min**

[04C · Recursion and structural induction](04C-recursion-and-structural-induction.md) · [Course map](00-course-map.md) · [05A · Sets and operations](05A-sets-and-operations.md)

> What can be proved about every possible sequence of moves without simulating it?

## 1. Find a conserved difference

Remove two diagonally opposite corners of an eight by eight checkerboard. A domino covers adjacent squares. The area test passes since 62 cells remain. Each domino removes one dark and one light cell, so the difference between the counts is invariant. Both missing corners have the same color. The initial difference has magnitude two and an empty board has difference zero. A tiling is impossible.

![Removing opposite corners leaves unequal colors while adjacent removal allows a horizontal tiling]({{graph:p1-04d-1}})

**Control case.** Remove two adjacent cells at the start of the first row. Tile the six remaining cells in pairs, then tile each complete row. Balanced colors passed a necessary test. The construction establishes sufficiency for this board.

## 2. Use change to prove termination

**Adjacent swaps.** An inversion is a pair of indices $i<j$ with $a_i>a_j$. Swap adjacent entries in decreasing order. Their own inversion disappears. Any outside entry sees the same two values on the same side, so the total of its comparisons is unchanged.

![The order 3 1 2 has two inversions and a single adjacent swap leaves one]({{graph:p1-04d-2}})

For $(3,1,2)$ the counts go $2,1,0$ as the list becomes $(1,3,2)$ and then $(1,2,3)$. A nonnegative integer dropping each move forces termination. A decreasing positive real alone could halve forever.

## 3. Count places or choose an extreme

**Pigeonhole principle.** More than $kr$ objects in r boxes force one box to contain at least $k+1$. Otherwise their total is at most $kr$. Among 13 dates at least two share a month.

**Extremal principle.** In a finite connected network without cycles and with at least two vertices, choose a longest simple path. An endpoint cannot have another neighbor outside the path or the path extends. Another neighbor on the path would make a cycle. Each endpoint therefore has exactly one neighbor.

## Read the claim

**R1.** What is invariant under placing a domino?

<details>
<summary>Hint</summary>

Subtract color counts.

</details>

[Worked solution](solutions/04D-solutions.md#r1)

**R2.** What is an inversion in a list?

<details>
<summary>Hint</summary>

Compare positions and values.

</details>

[Worked solution](solutions/04D-solutions.md#r2)

**R3.** What is an extremal choice?

<details>
<summary>Hint</summary>

Consider the longest path.

</details>

[Worked solution](solutions/04D-solutions.md#r3)

## Check the reasoning

**V1.** Count inversions in $(3,2,1)$.

<details>
<summary>Hint</summary>

List pairs.

</details>

[Worked solution](solutions/04D-solutions.md#v1)

**V2.** How many of 10 objects in 3 boxes must some box contain at least?

<details>
<summary>Hint</summary>

Test capacity three.

</details>

[Worked solution](solutions/04D-solutions.md#v2)

**V3.** Can moves adding two reach 11 from 4?

<details>
<summary>Hint</summary>

Track parity.

</details>

[Worked solution](solutions/04D-solutions.md#v3)

## Construct an argument

**P1.** Prove 6 integers contain a pair differing by a multiple of 5.

<details>
<summary>Hint</summary>

Group remainders.

</details>

[Worked solution](solutions/04D-solutions.md#p1)

**P2.** Prove a full six by six board admits a tiling.

<details>
<summary>Hint</summary>

Give a placement.

</details>

[Worked solution](solutions/04D-solutions.md#p2)

**P3.** Show swaps preserve the sum of a list.

<details>
<summary>Hint</summary>

Inspect changed positions.

</details>

[Worked solution](solutions/04D-solutions.md#p3)

**P4.** Bound the number of adjacent inverted swaps on n entries.

<details>
<summary>Hint</summary>

Count all pairs.

</details>

[Worked solution](solutions/04D-solutions.md#p4)

## Build a counterexample

**C1.** Refute “strict decrease always forces termination”.

<details>
<summary>Hint</summary>

Try fractions.

</details>

[Worked solution](solutions/04D-solutions.md#c1)

**C2.** Refute “equal color counts guarantee a tiling” on arbitrary subsets.

<details>
<summary>Hint</summary>

Separate two opposite colors.

</details>

[Worked solution](solutions/04D-solutions.md#c2)

## Repair a proof

**D1.** “Even area implies tileability.” Repair.

<details>
<summary>Hint</summary>

Recall the damaged board.

</details>

[Worked solution](solutions/04D-solutions.md#d1)

**D2.** “A sorted list has zero inversions, so the algorithm stops eventually.” Repair.

<details>
<summary>Hint</summary>

Explain progress.

</details>

[Worked solution](solutions/04D-solutions.md#d2)

## Transfer the idea

**T1.** A transfer moves units between two tanks without loss. Can $(3,5)$ become $(4,5)$?

<details>
<summary>Hint</summary>

Add the volumes.

</details>

[Worked solution](solutions/04D-solutions.md#t1)

**T2.** Among 25 time stamps prove three share an hour on a 12-hour dial.

<details>
<summary>Hint</summary>

Use 12 boxes.

</details>

[Worked solution](solutions/04D-solutions.md#t2)

[04C · Recursion and structural induction](04C-recursion-and-structural-induction.md) · [Course map](00-course-map.md) · [05A · Sets and operations](05A-sets-and-operations.md)
