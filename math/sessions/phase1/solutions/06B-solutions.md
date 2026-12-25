# 06B — Semantics and models · Worked solutions

[Return to the chapter](../06B-semantics-and-models.md)

## Read the claim

### R1

> What does $M\models A$ mean for a sentence?

**Approach** · Read M as a structure.

A holds in M.

### R2

> Define a model of T.

**Approach** · Check every axiom.

It is a structure satisfying every sentence in T.

### R3

> Define syntactic consistency.

**Approach** · Look for a pair of proofs.

There is no sentence A with proofs of both A and its negation.

## Check the reasoning

### V1

> Does $\exists x\,\forall y,\ x\le y$ hold in the naturals?

**Approach** · Find a bottom element.

Zero is no larger than any natural, so yes.

### V2

> Does it hold in the integers?

**Approach** · Move down one.

No. Every candidate x loses to $x-1$.

### V3

> Does one model satisfying A establish $T\models A$?

**Approach** · Count the required models.

In general no. Every model of T must satisfy A.

## Construct an argument

### P1

> Give a two-element model of $\forall x\,P(x)$.

**Approach** · Fill the predicate.

Use domain $\{0,1\}$ and take P to contain both.

### P2

> Give a model of $\exists x\,P(x)$ where $\forall x\,P(x)$ fails.

**Approach** · Leave a gap.

Take domain $\{0,1\}$ with P containing only 0. One witnesses failure of the universal.

### P3

> Show a theory with a model is consistent in a sound classical calculus.

**Approach** · Suppose opposite proofs exist.

Soundness makes both sentences true in the model, impossible for a sentence and its negation.

### P4

> Show $P,P\Rightarrow Q\models Q$ for propositional letters.

**Approach** · Check every allowed assignment.

P must be true. False Q would then violate the arrow, leaving only true Q.

## Build a counterexample

### C1

> Refute $\exists x\,P(x)\models\forall x\,P(x)$.

**Approach** · Use two different objects.

On $\{a,b\}$ interpret P as $\{a\}$. The premise holds and b defeats the conclusion.

### C2

> Refute “consistent means true in the naturals”.

**Approach** · Choose a cardinality axiom.

A theory demanding exactly one object has a singleton model and is consistent by soundness. The naturals do not satisfy it.

## Repair a proof

### D1

> “A complete calculus decides every sentence of any theory.” Repair.

**Approach** · Check the quantification over models.

Completeness derives all shared consequences. Models may disagree, leaving both alternatives underivable.

### D2

> “A countermodel to A can ignore T.” Repair.

**Approach** · Keep the premises.

To refute $T\models A$ the structure must satisfy T as well as falsify A.

## Transfer the idea

### T1

> Two data tables satisfy all stated constraints but disagree on a query. Is the answer forced?

**Approach** · View tables as models.

No. The two permitted tables demonstrate both possibilities.

### T2

> A sound checker derives a claim that fails in a proposed model. What should be inspected?

**Approach** · Check each premise in that structure.

If the derivation and semantics are correct, at least one premise must fail there.
