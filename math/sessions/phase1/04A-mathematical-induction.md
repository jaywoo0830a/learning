# 04A — Mathematical induction

**Phase 1 · Discrete reasoning · Core · 90 min**

[03D · Discovery and proof design](03D-discovery-and-proof-design.md) · [Course map](00-course-map.md) · [04B · Strong induction and well ordering](04B-strong-induction-and-well-ordering.md)

> How can two finite arguments cover infinitely many inputs?

## 1. Prove a chain rather than a sample

For a statement $P(n)$ on integers $n\ge b$, establish $P(b)$ and prove $P(k)\Rightarrow P(k+1)$ for arbitrary $k\ge b$. Induction then yields every case from b onward. For any specified endpoint only finitely many links separate it from the start.

**Two broken proofs.** “Every natural number is at least 5” propagates upward but fails at zero. “Every natural number is even” holds at zero but the link from zero to one fails. Each requirement does a different job.

![A chain with an initial case and a chain with a missing link]({{graph:p1-04a-1}})

## 2. Recover the staircase formula

Let $S_n=\sum_{j=1}^n j$ and $S_0=0$. Prove $S_n=n(n+1)/2$. The base gives $0=0$. Assume $S_k=k(k+1)/2$ for a fixed arbitrary k. Expose exactly one new term.

$$
S_{k+1}=S_k+(k+1)=\frac{k(k+1)}2+(k+1)=\frac{(k+1)(k+2)}2.
$$

This last expression is the target with n replaced by $k+1$. We used the formula only at k. The picture in 03D suggests the answer. This proof checks whether the answer survives growth.

![The sum grows by one new row and the square grows by an odd border]({{graph:p1-04a-2}})

## 3. Design a step for an inequality

**A doubling bound.** Prove $2^n\ge n+1$ from zero. The base is equality. From $2^k\ge k+1$ get $2^{k+1}\ge2k+2\ge k+2$ because $k\ge0$. The extra k pays for the next step.

**Divisibility.** For $4^n-1$ the base is zero. Write $4^{k+1}-1=4(4^k-1)+3$. Both terms are multiples of 3 under the hypothesis. The useful move is to make the previous expression visible.

## Read the claim

**R1.** What is the base for $n\ge3$?

<details>
<summary>Hint</summary>

Find the first permitted index.

</details>

[Worked solution](solutions/04A-solutions.md#r1)

**R2.** State the induction hypothesis for $S_n=n^2$.

<details>
<summary>Hint</summary>

Freeze one index.

</details>

[Worked solution](solutions/04A-solutions.md#r2)

**R3.** What is the next target for $2^n\ge n+1$?

<details>
<summary>Hint</summary>

Replace every n.

</details>

[Worked solution](solutions/04A-solutions.md#r3)

## Check the reasoning

**V1.** Check the sum formula at 4.

<details>
<summary>Hint</summary>

Add four terms.

</details>

[Worked solution](solutions/04A-solutions.md#v1)

**V2.** Does $P(k)\Rightarrow P(k+2)$ plus $P(0)$ cover all naturals?

<details>
<summary>Hint</summary>

Trace parity.

</details>

[Worked solution](solutions/04A-solutions.md#v2)

**V3.** Check the doubling step at zero.

<details>
<summary>Hint</summary>

Compare both sides.

</details>

[Worked solution](solutions/04A-solutions.md#v3)

## Construct an argument

**P1.** Prove the first n odd numbers sum to $n^2$ by induction.

<details>
<summary>Hint</summary>

Add the next odd number.

</details>

[Worked solution](solutions/04A-solutions.md#p1)

**P2.** Prove $3\mid(7^n-1)$ for all naturals.

<details>
<summary>Hint</summary>

Expose the old difference.

</details>

[Worked solution](solutions/04A-solutions.md#p2)

**P3.** Prove $\sum_{i=0}^n2^i=2^{n+1}-1$.

<details>
<summary>Hint</summary>

Start at n equal to zero.

</details>

[Worked solution](solutions/04A-solutions.md#p3)

**P4.** Prove $3^n\ge2n+1$.

<details>
<summary>Hint</summary>

Compare the next linear target.

</details>

[Worked solution](solutions/04A-solutions.md#p4)

## Build a counterexample

**C1.** Give a property with a true step and a false base at 1.

<details>
<summary>Hint</summary>

Use a later threshold.

</details>

[Worked solution](solutions/04A-solutions.md#c1)

**C2.** Give a property true for 1 through 100 but false later.

<details>
<summary>Hint</summary>

Use a cutoff.

</details>

[Worked solution](solutions/04A-solutions.md#c2)

## Repair a proof

**D1.** “Assume the formula at $k+1$ to prove it there.” Repair.

<details>
<summary>Hint</summary>

Use the preceding index.

</details>

[Worked solution](solutions/04A-solutions.md#d1)

**D2.** “Base 1 proves all $n\ge0$ by upward induction.” Repair.

<details>
<summary>Hint</summary>

Look below the base.

</details>

[Worked solution](solutions/04A-solutions.md#d2)

## Transfer the idea

**T1.** A balance starts at 5 and grows by 3 per step. Prove the formula.

<details>
<summary>Hint</summary>

Name the initial time zero.

</details>

[Worked solution](solutions/04A-solutions.md#t1)

**T2.** A row of n adjacent squares shares edges. Count distinct edges for $n\ge1$.

<details>
<summary>Hint</summary>

Add three per square.

</details>

[Worked solution](solutions/04A-solutions.md#t2)

[03D · Discovery and proof design](03D-discovery-and-proof-design.md) · [Course map](00-course-map.md) · [04B · Strong induction and well ordering](04B-strong-induction-and-well-ordering.md)
