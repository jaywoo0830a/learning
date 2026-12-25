# 02C — Definitions and mathematical objects

**Phase 1 · Quantifiers and definitions · Core · 90 min**

[02B · Order and dependence](02B-order-and-dependence.md) · [Course map](00-course-map.md) · [02D · Existence and uniqueness](02D-existence-and-uniqueness.md)

> Which facts are fixed by a definition and which still need a proof?

## 1. Agree on the objects

Define an integer to be **even** if it equals $2k$ for some integer $k$. To use evenness unpack a witness. To establish it produce one. A definition fixes meaning. An axiom is a starting assumption. A theorem is derived from assumptions. A lemma is a result used on the way to another result, and a corollary follows readily from a result already proved.

**Two tests.** For $-8$, take $k=-4$. For 5 the required value $5/2$ is outside the witness domain. Permitting real witnesses would make every integer “even”.

![Integer witnesses select every second point while real witnesses reach all integer targets]({{graph:p1-02c-1}})

## 2. Make a proof from definitions

**Lemma.** The sum of even integers is even. Write $a=2u,b=2v$. Then $a+b=2(u+v)$, and $u+v$ is an integer.

**Corollary.** The sum of three even integers is even. Apply the lemma to the first two and then to their sum and the third. This avoids rebuilding the argument.

## 3. Keep the boundary visible

**A minimum.** A real number $m$ is the minimum of $S$ if $m\in S$ and $m\le x$ for all $x\in S$. A lower bound needs only the inequality. For $S=(0,1)$, zero is a lower bound. Each candidate $m\in S$ loses to $m/2\in S$.

![Opening and closing the left endpoint changes attainment of the lower bound]({{graph:p1-02c-2}})

**A changed definition.** On $[0,1)$ zero is now a minimum. If a problem asks for a least cost, record both the lower bound and a feasible design reaching it. This distinction will matter for constrained optimization in 12C3.

## Read the claim

**R1.** Which role supplies a starting assumption?

<details>
<summary>Hint</summary>

Distinguish starting from derived facts.

</details>

[Worked solution](solutions/02C-solutions.md#r1)

**R2.** What is a lemma?

<details>
<summary>Hint</summary>

Ask how the result is used.

</details>

[Worked solution](solutions/02C-solutions.md#r2)

**R3.** Unpack “n is odd”.

<details>
<summary>Hint</summary>

Specify the witness domain.

</details>

[Worked solution](solutions/02C-solutions.md#r3)

## Check the reasoning

**V1.** Is zero even?

<details>
<summary>Hint</summary>

Use a zero witness.

</details>

[Worked solution](solutions/02C-solutions.md#v1)

**V2.** Is $-3$ odd?

<details>
<summary>Hint</summary>

Solve for k.

</details>

[Worked solution](solutions/02C-solutions.md#v2)

**V3.** Is 5 a maximum of $(1,5)$?

<details>
<summary>Hint</summary>

Check membership.

</details>

[Worked solution](solutions/02C-solutions.md#v3)

## Construct an argument

**P1.** Define maximum with quantifiers.

<details>
<summary>Hint</summary>

Reverse the minimum inequality.

</details>

[Worked solution](solutions/02C-solutions.md#p1)

**P2.** Prove even plus odd is odd.

<details>
<summary>Hint</summary>

Group factors of two.

</details>

[Worked solution](solutions/02C-solutions.md#p2)

**P3.** Show the negative of an odd integer is odd.

<details>
<summary>Hint</summary>

Recover a positive final one.

</details>

[Worked solution](solutions/02C-solutions.md#p3)

**P4.** Prove $(2,4)$ has no minimum.

<details>
<summary>Hint</summary>

Move toward 2.

</details>

[Worked solution](solutions/02C-solutions.md#p4)

## Build a counterexample

**C1.** Refute “any lower bound belongs to the set”.

<details>
<summary>Hint</summary>

Try a singleton.

</details>

[Worked solution](solutions/02C-solutions.md#c1)

**C2.** Refute “two distinct integers always have an integer between”.

<details>
<summary>Hint</summary>

Use consecutive values.

</details>

[Worked solution](solutions/02C-solutions.md#c2)

## Repair a proof

**D1.** “Every n is even since $n=2(n/2)$.” Repair.

<details>
<summary>Hint</summary>

Check the quotient.

</details>

[Worked solution](solutions/02C-solutions.md#d1)

**D2.** “Define the largest integer to be M.” Repair.

<details>
<summary>Hint</summary>

Check existence first.

</details>

[Worked solution](solutions/02C-solutions.md#d2)

## Transfer the idea

**T1.** A feasible cost lies in $(4,7]$. If all such costs occur, is 4 achievable?

<details>
<summary>Hint</summary>

Check inclusion.

</details>

[Worked solution](solutions/02C-solutions.md#t1)

**T2.** Define a fixed point and find one for $f(x)=x/2+3$.

<details>
<summary>Hint</summary>

Require unchanged output.

</details>

[Worked solution](solutions/02C-solutions.md#t2)

[02B · Order and dependence](02B-order-and-dependence.md) · [Course map](00-course-map.md) · [02D · Existence and uniqueness](02D-existence-and-uniqueness.md)
