# 06A — Formal systems and axioms

**Phase 1 · Formal systems and their limits · Seminar · 110 min**

[05D · Infinity and cardinality](05D-infinity-and-cardinality.md) · [Course map](00-course-map.md) · [06B · Semantics and models](06B-semantics-and-models.md)

> What would a proof look like to a checker that understands only rules?

## 1. Separate the alphabet from the grammar

Use atoms P and Q. If A is a formula, so is $\neg A$. If A and B are formulas, so is $(A\Rightarrow B)$. These are the only constructors in this small language. Capital A and B stand for arbitrary formulas in our explanation. They are metavariables, outside this alphabet.

**Parse.** $(P\Rightarrow\neg Q)$ is built from Q by negation and then paired with P. The string $P\neg Q$ lacks a binary connector. A grammar checks shape before any truth assignment.

![A parsed implication and a longer formula with a nested implication]({{graph:p1-06a-1}})

## 2. Issue a proof certificate

Take axioms P and $(P\Rightarrow Q)$. Use only modus ponens, which permits B after A and $(A\Rightarrow B)$ have appeared. A proof is a finite list with a justification at every line.

| Line | Formula | Justification |

|---|---|---|

| 1 | $P$ | Axiom |

| 2 | $(P\Rightarrow Q)$ | Axiom |

| 3 | $Q$ | Modus ponens on 1 and 2 |

**Check the dependency.** The antecedent on line 2 must match line 1 literally. Replacing line 2 by $(Q\Rightarrow P)$ breaks this certificate. With the changed axioms the only available antecedent for a rule would be Q itself, so no new line can be generated.

![A valid pair of earlier lines supplies Q while the reversed arrow lacks its needed input]({{graph:p1-06a-2}})

## 3. Distinguish checking from finding

**A finite closure.** Starting from the original two axioms, add Q. There is no other available implication. Every subsequent rule use can add only Q. This proves $\neg P$ cannot be derived in this tiny system by characterizing every reachable formula.

**A growing system.** Start with the word a. Permit appending b repeatedly. Every generated word has exactly one a at the front. The invariant holds initially and appending b preserves it. Conversely a followed by any finite number of b letters has an explicit derivation. An infinite collection can have a short membership test.

In a larger system, a proposed proof may be straightforward to check even when searching for one has no guaranteed stopping point. Distinguish the sentence Q from the external assertion $T\vdash Q$ about a theory T.

## Read the claim

**R1.** Name the atoms in the small grammar.

<details>
<summary>Hint</summary>

Read the alphabet.

</details>

[Worked solution](solutions/06A-solutions.md#r1)

**R2.** What is an axiom?

<details>
<summary>Hint</summary>

Identify lines needing no earlier lines.

</details>

[Worked solution](solutions/06A-solutions.md#r2)

**R3.** Read $T\vdash A$.

<details>
<summary>Hint</summary>

Locate the claim outside the language.

</details>

[Worked solution](solutions/06A-solutions.md#r3)

## Check the reasoning

**V1.** Is $\neg\neg P$ well formed?

<details>
<summary>Hint</summary>

Apply a constructor twice.

</details>

[Worked solution](solutions/06A-solutions.md#v1)

**V2.** Is $(P\land Q)$ in our tiny grammar?

<details>
<summary>Hint</summary>

Check the connector list.

</details>

[Worked solution](solutions/06A-solutions.md#v2)

**V3.** Can modus ponens use Q and $(P\Rightarrow Q)$ to derive P?

<details>
<summary>Hint</summary>

Match the antecedent.

</details>

[Worked solution](solutions/06A-solutions.md#v3)

## Construct an argument

**P1.** Build a formula with two implications using P and Q.

<details>
<summary>Hint</summary>

Nest a formula.

</details>

[Worked solution](solutions/06A-solutions.md#p1)

**P2.** Derive $\neg Q$ from P and $(P\Rightarrow\neg Q)$.

<details>
<summary>Hint</summary>

Match the whole consequent.

</details>

[Worked solution](solutions/06A-solutions.md#p2)

**P3.** From P, $(P\Rightarrow Q)$ and $(Q\Rightarrow\neg P)$ derive $\neg P$.

<details>
<summary>Hint</summary>

Follow the links.

</details>

[Worked solution](solutions/06A-solutions.md#p3)

**P4.** Derive abbb in the word system.

<details>
<summary>Hint</summary>

Add one letter per move.

</details>

[Worked solution](solutions/06A-solutions.md#p4)

## Build a counterexample

**C1.** Refute “well formed implies derivable” in the original system.

<details>
<summary>Hint</summary>

Use the closure.

</details>

[Worked solution](solutions/06A-solutions.md#c1)

**C2.** Refute “every word beginning with a is reachable”.

<details>
<summary>Hint</summary>

Add another a.

</details>

[Worked solution](solutions/06A-solutions.md#c2)

## Repair a proof

**D1.** “A later proof line justifies an earlier step.” Repair.

<details>
<summary>Hint</summary>

Order the dependencies.

</details>

[Worked solution](solutions/06A-solutions.md#d1)

**D2.** “Nothing was found in ten steps, so no proof exists.” Repair.

<details>
<summary>Hint</summary>

Demand a bound.

</details>

[Worked solution](solutions/06A-solutions.md#d2)

## Transfer the idea

**T1.** Why can a compiler parse a formula before receiving input values?

<details>
<summary>Hint</summary>

Separate grammar and evaluation.

</details>

[Worked solution](solutions/06A-solutions.md#t1)

**T2.** A checklist requires a prior certificate for each action. What property of a proof does this resemble?

<details>
<summary>Hint</summary>

Trace references.

</details>

[Worked solution](solutions/06A-solutions.md#t2)

[05D · Infinity and cardinality](05D-infinity-and-cardinality.md) · [Course map](00-course-map.md) · [06B · Semantics and models](06B-semantics-and-models.md)
