# 06B — Semantics and models

**Phase 1 · Formal systems and their limits · Seminar · 110 min**

[06A · Formal systems and axioms](06A-formal-systems-and-axioms.md) · [Course map](00-course-map.md) · [06C · Diagonalization and self reference](06C-diagonalization-and-self-reference.md)

> How can one interpretation rule out a proof?

## 1. Supply meanings

A structure supplies a nonempty domain, interprets constants by objects, function symbols by functions and relation symbols by relations. A variable assignment supplies values for free variables. A sentence has no free variables. A model of T is a structure satisfying every sentence in T.

**One sentence, two structures.** Interpret $<$ as the usual strict order. The sentence $\forall x\,\exists y\,(x<y)$ holds in the naturals by taking the successor. It fails in $\{0,1,2\}$ at the top element.

![A finite order ends at two while the natural number order always continues]({{graph:p1-06b-1}})

## 2. Two tests for consequence

Write $T\models A$ if every model of T satisfies A. Write $T\vdash A$ for a formal proof. A sound calculus sends proofs to semantic consequences. A complete calculus supplies proofs for all semantic consequences. For classical first-order logic the usual proof calculi have both properties. These are metatheorems, not consequences of a truth table for one sentence.

**Countermodel.** Let T require only $\forall x(P(x)\Rightarrow Q(x))$. On a one-element domain take P empty and Q full. This satisfies T and refutes the converse. Soundness rules out a derivation of the converse from T.

![Two one-object models satisfy the forward rule and disagree about the converse]({{graph:p1-06b-2}})

## 3. Do the assumptions settle a question?

**An undecided sentence.** In a second one-element model let both predicates be full. The converse holds. Since the two models disagree, neither the converse nor its negation is a consequence of T.

**Vocabulary audit.** A theory is syntactically consistent if it proves no sentence together with its negation. It is sound for an intended structure when every theorem holds there. A consistent theory can be wrong about an intended structure. For example the axiom “there are exactly two objects” has a two-element model but fails in the naturals.

A consistent theory is called complete here when it proves A or its negation for each sentence A of its language. That is a demand on what the axioms settle. Completeness of the calculus concerns deriving what follows in all models. Keep these questions separate for 06D.

## Read the claim

**R1.** What does $M\models A$ mean for a sentence?

<details>
<summary>Hint</summary>

Read M as a structure.

</details>

[Worked solution](solutions/06B-solutions.md#r1)

**R2.** Define a model of T.

<details>
<summary>Hint</summary>

Check every axiom.

</details>

[Worked solution](solutions/06B-solutions.md#r2)

**R3.** Define syntactic consistency.

<details>
<summary>Hint</summary>

Look for a pair of proofs.

</details>

[Worked solution](solutions/06B-solutions.md#r3)

## Check the reasoning

**V1.** Does $\exists x\,\forall y,\ x\le y$ hold in the naturals?

<details>
<summary>Hint</summary>

Find a bottom element.

</details>

[Worked solution](solutions/06B-solutions.md#v1)

**V2.** Does it hold in the integers?

<details>
<summary>Hint</summary>

Move down one.

</details>

[Worked solution](solutions/06B-solutions.md#v2)

**V3.** Does one model satisfying A establish $T\models A$?

<details>
<summary>Hint</summary>

Count the required models.

</details>

[Worked solution](solutions/06B-solutions.md#v3)

## Construct an argument

**P1.** Give a two-element model of $\forall x\,P(x)$.

<details>
<summary>Hint</summary>

Fill the predicate.

</details>

[Worked solution](solutions/06B-solutions.md#p1)

**P2.** Give a model of $\exists x\,P(x)$ where $\forall x\,P(x)$ fails.

<details>
<summary>Hint</summary>

Leave a gap.

</details>

[Worked solution](solutions/06B-solutions.md#p2)

**P3.** Show a theory with a model is consistent in a sound classical calculus.

<details>
<summary>Hint</summary>

Suppose opposite proofs exist.

</details>

[Worked solution](solutions/06B-solutions.md#p3)

**P4.** Show $P,P\Rightarrow Q\models Q$ for propositional letters.

<details>
<summary>Hint</summary>

Check every allowed assignment.

</details>

[Worked solution](solutions/06B-solutions.md#p4)

## Build a counterexample

**C1.** Refute $\exists x\,P(x)\models\forall x\,P(x)$.

<details>
<summary>Hint</summary>

Use two different objects.

</details>

[Worked solution](solutions/06B-solutions.md#c1)

**C2.** Refute “consistent means true in the naturals”.

<details>
<summary>Hint</summary>

Choose a cardinality axiom.

</details>

[Worked solution](solutions/06B-solutions.md#c2)

## Repair a proof

**D1.** “A complete calculus decides every sentence of any theory.” Repair.

<details>
<summary>Hint</summary>

Check the quantification over models.

</details>

[Worked solution](solutions/06B-solutions.md#d1)

**D2.** “A countermodel to A can ignore T.” Repair.

<details>
<summary>Hint</summary>

Keep the premises.

</details>

[Worked solution](solutions/06B-solutions.md#d2)

## Transfer the idea

**T1.** Two data tables satisfy all stated constraints but disagree on a query. Is the answer forced?

<details>
<summary>Hint</summary>

View tables as models.

</details>

[Worked solution](solutions/06B-solutions.md#t1)

**T2.** A sound checker derives a claim that fails in a proposed model. What should be inspected?

<details>
<summary>Hint</summary>

Check each premise in that structure.

</details>

[Worked solution](solutions/06B-solutions.md#t2)

[06A · Formal systems and axioms](06A-formal-systems-and-axioms.md) · [Course map](00-course-map.md) · [06C · Diagonalization and self reference](06C-diagonalization-and-self-reference.md)
