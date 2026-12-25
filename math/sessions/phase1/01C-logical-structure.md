# 01C — Logical structure

**Phase 1 · Logic and arguments · Core · 90 min**

[01B · Implication and equivalence](01B-implication-and-equivalence.md) · [Course map](00-course-map.md) · [01D · Valid and invalid arguments](01D-valid-and-invalid-arguments.md)

> How can two differently written rules accept precisely the same records?

## 1. Push a rejection through a rule

In the figure P represents focus and Q represents exposure. A film is accepted when both focus F and exposure E pass. A rejected frame can fail focus alone, exposure alone or both. Rejecting only when both fail misses two of these cases.

**De Morgan's laws.** $\neg(F\land E)\equiv\neg F\lor\neg E$ and $\neg(F\lor E)\equiv\neg F\land\neg E$. The symbol $\equiv$ here means equal truth values for every assignment. Check the second law by observing that both sides accept only FF.

![Failure of both requirements together compared with failure of either available option]({{graph:p1-01c-1}})

## 2. Rewrite a circuit

**Remove an arrow.** $P\Rightarrow Q$ and $\neg P\lor Q$ both reject exactly TF. Negating the latter gives $P\land\neg Q$ by De Morgan and double negation.

**Factor a switch.** $(A\land B)\lor(A\land C)\equiv A\land(B\lor C)$. When A is false both sides fail. When A is true both reduce to $B\lor C$. This short proof covers eight rows.

**Absorb redundancy.** $A\lor(A\land B)$ reduces to A. Every success in the second branch already succeeds in the first.

![A shared input appears twice before factoring and once after factoring]({{graph:p1-01c-2}})

## 3. Build a formula from observations

**Exactly one.** The accepted rows TF and FT yield $(A\land\neg B)\lor(\neg A\land B)$. This is disjunctive normal form, a disjunction of conjunctions of variables or their negations.

**Exclude the other rows.** Require $(A\lor B)\land(\neg A\lor\neg B)$. The first clause blocks FF, the second TT. This is conjunctive normal form. Both constructions describe the same table.

A tautology accepts every row, a contradiction accepts none, and a contingent formula accepts some and rejects others.

## Read the claim

**R1.** Identify the outer operation of $\neg(A\lor B)$.

<details>
<summary>Hint</summary>

Find the last step.

</details>

[Worked solution](solutions/01C-solutions.md#r1)

**R2.** What is a tautology?

<details>
<summary>Hint</summary>

Count rejected rows.

</details>

[Worked solution](solutions/01C-solutions.md#r2)

**R3.** Read $\neg A\lor B$ as an arrow.

<details>
<summary>Hint</summary>

Find the failing row.

</details>

[Worked solution](solutions/01C-solutions.md#r3)

## Check the reasoning

**V1.** Evaluate $\neg(A\land B)$ at TF.

<details>
<summary>Hint</summary>

Calculate inside first.

</details>

[Worked solution](solutions/01C-solutions.md#v1)

**V2.** Is $A\lor\neg A$ contingent?

<details>
<summary>Hint</summary>

Check both choices.

</details>

[Worked solution](solutions/01C-solutions.md#v2)

**V3.** Is $\neg\neg A$ equivalent to A?

<details>
<summary>Hint</summary>

Reverse twice.

</details>

[Worked solution](solutions/01C-solutions.md#v3)

## Construct an argument

**P1.** Negate $(A\lor B)\land C$.

<details>
<summary>Hint</summary>

Apply both laws.

</details>

[Worked solution](solutions/01C-solutions.md#p1)

**P2.** Make a formula accepting TT only.

<details>
<summary>Hint</summary>

Require each input.

</details>

[Worked solution](solutions/01C-solutions.md#p2)

**P3.** Write equivalence as a disjunction of two cases.

<details>
<summary>Hint</summary>

List equal rows.

</details>

[Worked solution](solutions/01C-solutions.md#p3)

**P4.** Simplify $A\land(A\lor B)$.

<details>
<summary>Hint</summary>

Split on A.

</details>

[Worked solution](solutions/01C-solutions.md#p4)

## Build a counterexample

**C1.** Disprove $\neg(A\lor B)\equiv\neg A\lor\neg B$.

<details>
<summary>Hint</summary>

Mix values.

</details>

[Worked solution](solutions/01C-solutions.md#c1)

**C2.** Disprove $(A\Rightarrow B)\equiv(B\Rightarrow A)$.

<details>
<summary>Hint</summary>

Try TF.

</details>

[Worked solution](solutions/01C-solutions.md#c2)

## Repair a proof

**D1.** A student negates an arrow as $\neg A\Rightarrow\neg B$. Fix it.

<details>
<summary>Hint</summary>

Describe failure.

</details>

[Worked solution](solutions/01C-solutions.md#d1)

**D2.** “Matching at TT proves equivalence.” Repair.

<details>
<summary>Hint</summary>

Specify coverage.

</details>

[Worked solution](solutions/01C-solutions.md#d2)

## Transfer the idea

**T1.** Simplify an alarm triggered by heat or by heat together with smoke.

<details>
<summary>Hint</summary>

Use absorption.

</details>

[Worked solution](solutions/01C-solutions.md#t1)

**T2.** Write a filter rejecting only records with A active and B inactive.

<details>
<summary>Hint</summary>

Negate the bad row.

</details>

[Worked solution](solutions/01C-solutions.md#t2)

[01B · Implication and equivalence](01B-implication-and-equivalence.md) · [Course map](00-course-map.md) · [01D · Valid and invalid arguments](01D-valid-and-invalid-arguments.md)
