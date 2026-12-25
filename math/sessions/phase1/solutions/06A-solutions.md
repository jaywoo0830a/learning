# 06A — Formal systems and axioms · Worked solutions

[Return to the chapter](../06A-formal-systems-and-axioms.md)

## Read the claim

### R1

> Name the atoms in the small grammar.

**Approach** · Read the alphabet.

Only P and Q are atoms.

### R2

> What is an axiom?

**Approach** · Identify lines needing no earlier lines.

It is a starting formula admitted by the system.

### R3

> Read $T\vdash A$.

**Approach** · Locate the claim outside the language.

A has a formal derivation from T in the chosen calculus.

## Check the reasoning

### V1

> Is $\neg\neg P$ well formed?

**Approach** · Apply a constructor twice.

Yes. Both applications act on an existing formula.

### V2

> Is $(P\land Q)$ in our tiny grammar?

**Approach** · Check the connector list.

No. Conjunction has no production here.

### V3

> Can modus ponens use Q and $(P\Rightarrow Q)$ to derive P?

**Approach** · Match the antecedent.

No. It needs P to yield Q.

## Construct an argument

### P1

> Build a formula with two implications using P and Q.

**Approach** · Nest a formula.

$(P\Rightarrow(Q\Rightarrow P))$ has an inner and an outer implication.

### P2

> Derive $\neg Q$ from P and $(P\Rightarrow\neg Q)$.

**Approach** · Match the whole consequent.

Write the two premises on lines 1 and 2. Modus ponens yields $\neg Q$ on line 3.

### P3

> From P, $(P\Rightarrow Q)$ and $(Q\Rightarrow\neg P)$ derive $\neg P$.

**Approach** · Follow the links.

Lines 1 and 2 give Q. Combine Q with line 3 to obtain $\neg P$.

### P4

> Derive abbb in the word system.

**Approach** · Add one letter per move.

The derivation is a, ab, abb, abbb.

## Build a counterexample

### C1

> Refute “well formed implies derivable” in the original system.

**Approach** · Use the closure.

$\neg P$ is well formed and absent from the three reachable formulas.

### C2

> Refute “every word beginning with a is reachable”.

**Approach** · Add another a.

The word aa starts correctly but appending b never creates a second a.

## Repair a proof

### D1

> “A later proof line justifies an earlier step.” Repair.

**Approach** · Order the dependencies.

Write the supporting lines first. Circular support cannot be resolved by mere reordering.

### D2

> “Nothing was found in ten steps, so no proof exists.” Repair.

**Approach** · Demand a bound.

This excludes at most the checked candidates. An exhaustive closure or another impossibility argument is needed.

## Transfer the idea

### T1

> Why can a compiler parse a formula before receiving input values?

**Approach** · Separate grammar and evaluation.

The constructors determine shape. Values affect truth after parsing.

### T2

> A checklist requires a prior certificate for each action. What property of a proof does this resemble?

**Approach** · Trace references.

Each derived line depends on already verified earlier lines, so a checker can work forward.
