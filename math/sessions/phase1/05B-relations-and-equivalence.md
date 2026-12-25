# 05B — Relations and equivalence

**Phase 1 · Sets, relations and functions · Core · 90 min**

[05A · Sets and operations](05A-sets-and-operations.md) · [Course map](00-course-map.md) · [05C · Functions and mappings](05C-functions-and-mappings.md)

> When may we treat different descriptions as the same object?

## 1. Three tests for sameness

A relation on S is a subset of $S\times S$. Write $a\sim b$ for a selected pair. An equivalence relation is reflexive ($a\sim a$), symmetric (reverse any related pair) and transitive (chain two related pairs).

**Clock arithmetic.** On integers put $a\sim b$ when $3\mid(a-b)$. Zero is divisible by 3. Reversing a difference changes only its sign. Adding $a-b$ and $b-c$ gives $a-c$ and preserves divisibility. The three tests pass.

![Integers are grouped by remainder and the matching relation forms three blocks after reordering]({{graph:p1-05b-1}})

## 2. Partition the possibilities

The equivalence class $[a]=\{x:x\sim a\}$ contains its representative. If $z$ belongs to $[a]$ and $[b]$, symmetry and transitivity give $a\sim b$. Every member of either class then belongs to the other. Classes cover S and distinct classes are disjoint.

**Angles.** Differences of whole turns define equivalent angles. The readings 30 and 390 degrees describe the same ray. **Functions.** On functions with a common real domain and real outputs, let $f\sim g$ when $f-g$ is constant. Constants add and negate, so the same proof works. The class of $x^2$ consists of $x^2+C$. In 16C this explains the constant of integration on an interval.

## 3. Compare instead of identifying

A partial order is reflexive, transitive and **antisymmetric**. If $a\preceq b$ and $b\preceq a$ then $a=b$. In a total order every pair is comparable.

**Subsets.** Under inclusion, $\{a\}$ and $\{b\}$ are incomparable. A Hasse diagram places larger sets higher and draws edges only for immediate increases. Paths supply implied comparisons.

![A diamond of subsets has incomparable middle entries while a chain of nested sets is totally ordered]({{graph:p1-05b-2}})

**Divisibility.** On positive integers, mutual divisibility implies equality since the two positive multipliers have product one. On all integers 2 and $-2$ divide each other. Domain changes matter.

## Read the claim

**R1.** What does symmetry require?

<details>
<summary>Hint</summary>

Reverse an edge.

</details>

[Worked solution](solutions/05B-solutions.md#r1)

**R2.** Define transitivity.

<details>
<summary>Hint</summary>

Join two links.

</details>

[Worked solution](solutions/05B-solutions.md#r2)

**R3.** Read $[a]$.

<details>
<summary>Hint</summary>

Look for related elements.

</details>

[Worked solution](solutions/05B-solutions.md#r3)

## Check the reasoning

**V1.** Are 8 and 2 equivalent modulo 3?

<details>
<summary>Hint</summary>

Subtract.

</details>

[Worked solution](solutions/05B-solutions.md#v1)

**V2.** Is strict less-than reflexive?

<details>
<summary>Hint</summary>

Test equal inputs.

</details>

[Worked solution](solutions/05B-solutions.md#v2)

**V3.** Is equality antisymmetric?

<details>
<summary>Hint</summary>

Test the conclusion.

</details>

[Worked solution](solutions/05B-solutions.md#v3)

## Construct an argument

**P1.** Prove same parity is an equivalence.

<details>
<summary>Hint</summary>

Use differences.

</details>

[Worked solution](solutions/05B-solutions.md#p1)

**P2.** Prove inclusion is antisymmetric.

<details>
<summary>Hint</summary>

Test elements both ways.

</details>

[Worked solution](solutions/05B-solutions.md#p2)

**P3.** Describe the class of 1 modulo 4.

<details>
<summary>Hint</summary>

Add multiples.

</details>

[Worked solution](solutions/05B-solutions.md#p3)

**P4.** Prove having equal outputs under a fixed function defines an equivalence.

<details>
<summary>Hint</summary>

Use properties of equality.

</details>

[Worked solution](solutions/05B-solutions.md#p4)

## Build a counterexample

**C1.** Refute transitivity of distance at most one on the line.

<details>
<summary>Hint</summary>

Take three adjacent integers.

</details>

[Worked solution](solutions/05B-solutions.md#c1)

**C2.** Refute “all partial orders are total”.

<details>
<summary>Hint</summary>

Use subsets.

</details>

[Worked solution](solutions/05B-solutions.md#c2)

## Repair a proof

**D1.** “Antisymmetric means no reverse edges at all.” Repair.

<details>
<summary>Hint</summary>

Inspect loops.

</details>

[Worked solution](solutions/05B-solutions.md#d1)

**D2.** “Every distinct representative defines a distinct class.” Repair.

<details>
<summary>Hint</summary>

Change representative by a multiple.

</details>

[Worked solution](solutions/05B-solutions.md#d2)

## Transfer the idea

**T1.** Which angle in $[0,360)$ represents $-45$ degrees?

<details>
<summary>Hint</summary>

Add one turn.

</details>

[Worked solution](solutions/05B-solutions.md#t1)

**T2.** Are $x^2+2$ and $x^2-8$ in the same constant-difference class?

<details>
<summary>Hint</summary>

Subtract.

</details>

[Worked solution](solutions/05B-solutions.md#t2)

[05A · Sets and operations](05A-sets-and-operations.md) · [Course map](00-course-map.md) · [05C · Functions and mappings](05C-functions-and-mappings.md)
