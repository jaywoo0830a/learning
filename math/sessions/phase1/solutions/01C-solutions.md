# 01C — Logical structure · Worked solutions

[Return to the chapter](../01C-logical-structure.md)

## Read the claim

### R1

> Identify the outer operation of $\neg(A\lor B)$.

**Approach** · Find the last step.

Negation acts on the whole disjunction.

### R2

> What is a tautology?

**Approach** · Count rejected rows.

It is true on every assignment.

### R3

> Read $\neg A\lor B$ as an arrow.

**Approach** · Find the failing row.

It fails only at TF, giving $A\Rightarrow B$.

## Check the reasoning

### V1

> Evaluate $\neg(A\land B)$ at TF.

**Approach** · Calculate inside first.

The conjunction fails, so its negation holds.

### V2

> Is $A\lor\neg A$ contingent?

**Approach** · Check both choices.

Both choices pass. It is a tautology.

### V3

> Is $\neg\neg A$ equivalent to A?

**Approach** · Reverse twice.

T becomes F then T and F becomes T then F.

## Construct an argument

### P1

> Negate $(A\lor B)\land C$.

**Approach** · Apply both laws.

$(\neg A\land\neg B)\lor\neg C$ follows by pushing negation inward.

### P2

> Make a formula accepting TT only.

**Approach** · Require each input.

$A\land B$ is true exactly there.

### P3

> Write equivalence as a disjunction of two cases.

**Approach** · List equal rows.

$(A\land B)\lor(\neg A\land\neg B)$ selects TT and FF.

### P4

> Simplify $A\land(A\lor B)$.

**Approach** · Split on A.

False A blocks both. True A passes both. The result is A.

## Build a counterexample

### C1

> Disprove $\neg(A\lor B)\equiv\neg A\lor\neg B$.

**Approach** · Mix values.

TF gives false on the left and true on the right.

### C2

> Disprove $(A\Rightarrow B)\equiv(B\Rightarrow A)$.

**Approach** · Try TF.

The forward arrow fails while the reverse holds.

## Repair a proof

### D1

> A student negates an arrow as $\neg A\Rightarrow\neg B$. Fix it.

**Approach** · Describe failure.

Use $A\land\neg B$. The proposed inverse is true at TT.

### D2

> “Matching at TT proves equivalence.” Repair.

**Approach** · Specify coverage.

All four rows must agree for two inputs. And and or agree at TT but split at TF.

## Transfer the idea

### T1

> Simplify an alarm triggered by heat or by heat together with smoke.

**Approach** · Use absorption.

Heat alone covers both triggers.

### T2

> Write a filter rejecting only records with A active and B inactive.

**Approach** · Negate the bad row.

$\neg(A\land\neg B)$ reduces to $\neg A\lor B$.
