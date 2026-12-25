# 01D — Valid and invalid arguments

**Phase 1 · Logic and arguments · Core · 90 min**

[01C · Logical structure](01C-logical-structure.md) · [Course map](00-course-map.md) · [02A · Universal and existential claims](02A-universal-and-existential-claims.md)

> Can a correct conclusion come from a faulty argument?

## 1. Try to break the inference

An argument is valid when no assignment makes every premise true and the conclusion false. A sound argument is valid with true premises. Validity asks about the connection. Soundness also checks the starting claims.

**Modus ponens.** Given $P\Rightarrow Q$ and $P$, infer Q. A false Q would produce the forbidden row TF. **Modus tollens.** Given the same arrow and $\neg Q$, infer $\neg P$ by the same row test.

![Surviving rows after requiring an implication and either its premise or the negation of its conclusion]({{graph:p1-01d-1}})

## 2. Audit a diagnosis

**Affirming the consequent.** If a number is divisible by 4 it is even. It is even. Must it be divisible by 4? Six defeats the inference. Eight would give a correct answer by luck.

**Denying the antecedent.** Six is not divisible by 4. Concluding it is odd fails on that same example. Both errors silently introduce the converse.

## 3. Follow the dependencies

**A chain.** A square is a rectangle. A rectangle has perpendicular adjacent sides. Thus a square has perpendicular adjacent sides. If P holds, first derive Q, then R. This proves $(P\Rightarrow Q),(Q\Rightarrow R)\vdash(P\Rightarrow R)$, where $\vdash$ records derivation.

![A chain from P through Q to R compared with two unrelated causes of Q]({{graph:p1-01d-2}})

**A fork.** From $A\lor B$, $A\Rightarrow C$ and $B\Rightarrow C$, conclude C. Follow each possible branch. This remains valid when both hold. Forgetting a branch would leave a gap.

## Read the claim

**R1.** Define a countermodel to an argument.

<details>
<summary>Hint</summary>

Preserve the premises.

</details>

[Worked solution](solutions/01D-solutions.md#r1)

**R2.** What does soundness add to validity?

<details>
<summary>Hint</summary>

Check the facts.

</details>

[Worked solution](solutions/01D-solutions.md#r2)

**R3.** Name the rule from $P\Rightarrow Q,\neg Q$ to $\neg P$.

<details>
<summary>Hint</summary>

Read the arrow backward with negations.

</details>

[Worked solution](solutions/01D-solutions.md#r3)

## Check the reasoning

**V1.** Does $A\land B$ entail B?

<details>
<summary>Hint</summary>

Inspect accepted rows.

</details>

[Worked solution](solutions/01D-solutions.md#v1)

**V2.** Does $A\lor B$ entail B?

<details>
<summary>Hint</summary>

Try one success.

</details>

[Worked solution](solutions/01D-solutions.md#v2)

**V3.** Can a valid argument have false premises?

<details>
<summary>Hint</summary>

Separate validity from truth.

</details>

[Worked solution](solutions/01D-solutions.md#v3)

## Construct an argument

**P1.** Derive R from P and arrows P to Q and Q to R.

<details>
<summary>Hint</summary>

Use two steps.

</details>

[Worked solution](solutions/01D-solutions.md#p1)

**P2.** Derive A from $A\lor B$ and $\neg B$.

<details>
<summary>Hint</summary>

Eliminate a branch.

</details>

[Worked solution](solutions/01D-solutions.md#p2)

**P3.** Show $P\Rightarrow Q,Q\Rightarrow R,\neg R$ imply $\neg P$.

<details>
<summary>Hint</summary>

Work backward.

</details>

[Worked solution](solutions/01D-solutions.md#p3)

**P4.** Prove P from $A\Rightarrow P$ and $\neg A\Rightarrow P$ in classical logic.

<details>
<summary>Hint</summary>

Split on A.

</details>

[Worked solution](solutions/01D-solutions.md#p4)

## Build a counterexample

**C1.** Break $P\Rightarrow Q,Q\vdash P$.

<details>
<summary>Hint</summary>

Make P false.

</details>

[Worked solution](solutions/01D-solutions.md#c1)

**C2.** Break $A\lor B,B\vdash\neg A$.

<details>
<summary>Hint</summary>

Allow overlap.

</details>

[Worked solution](solutions/01D-solutions.md#c2)

## Repair a proof

**D1.** “A true conclusion proves validity.” Repair.

<details>
<summary>Hint</summary>

Vary the input.

</details>

[Worked solution](solutions/01D-solutions.md#d1)

**D2.** “P implies Q and R implies Q, so P implies R.” Supply a missing premise.

<details>
<summary>Hint</summary>

Join Q to R.

</details>

[Worked solution](solutions/01D-solutions.md#d2)

## Transfer the idea

**T1.** A light turns on whenever a door opens. Light is off. Infer the door state.

<details>
<summary>Hint</summary>

Use the stated guarantee.

</details>

[Worked solution](solutions/01D-solutions.md#t1)

**T2.** A program passes every tested case. Does it work on every integer?

<details>
<summary>Hint</summary>

Compare tested and possible inputs.

</details>

[Worked solution](solutions/01D-solutions.md#t2)

[01C · Logical structure](01C-logical-structure.md) · [Course map](00-course-map.md) · [02A · Universal and existential claims](02A-universal-and-existential-claims.md)
