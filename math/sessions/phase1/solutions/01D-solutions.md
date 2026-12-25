# 01D — Valid and invalid arguments · Worked solutions

[Return to the chapter](../01D-valid-and-invalid-arguments.md)

## Read the claim

### R1

> Define a countermodel to an argument.

**Approach** · Preserve the premises.

All premises hold and the conclusion fails.

### R2

> What does soundness add to validity?

**Approach** · Check the facts.

The premises must actually be true.

### R3

> Name the rule from $P\Rightarrow Q,\neg Q$ to $\neg P$.

**Approach** · Read the arrow backward with negations.

This is modus tollens.

## Check the reasoning

### V1

> Does $A\land B$ entail B?

**Approach** · Inspect accepted rows.

Yes. Only TT passes the conjunction.

### V2

> Does $A\lor B$ entail B?

**Approach** · Try one success.

No. TF passes the premise alone.

### V3

> Can a valid argument have false premises?

**Approach** · Separate validity from truth.

Yes. From $1=2$ infer $1=2$ by repetition.

## Construct an argument

### P1

> Derive R from P and arrows P to Q and Q to R.

**Approach** · Use two steps.

P gives Q by modus ponens. Q gives R by the second arrow.

### P2

> Derive A from $A\lor B$ and $\neg B$.

**Approach** · Eliminate a branch.

B is impossible, so the disjunction must be satisfied by A.

### P3

> Show $P\Rightarrow Q,Q\Rightarrow R,\neg R$ imply $\neg P$.

**Approach** · Work backward.

Modus tollens yields $\neg Q$, then $\neg P$.

### P4

> Prove P from $A\Rightarrow P$ and $\neg A\Rightarrow P$ in classical logic.

**Approach** · Split on A.

A or its negation holds. Each case yields P.

## Build a counterexample

### C1

> Break $P\Rightarrow Q,Q\vdash P$.

**Approach** · Make P false.

FT makes both premises true but P false.

### C2

> Break $A\lor B,B\vdash\neg A$.

**Approach** · Allow overlap.

TT satisfies both premises and falsifies the conclusion.

## Repair a proof

### D1

> “A true conclusion proves validity.” Repair.

**Approach** · Vary the input.

One result cannot establish a rule. The invalid converse can succeed at TT.

### D2

> “P implies Q and R implies Q, so P implies R.” Supply a missing premise.

**Approach** · Join Q to R.

Adding $Q\Rightarrow R$ permits chaining. Without it T,T,F for P,Q,R breaks the inference.

## Transfer the idea

### T1

> A light turns on whenever a door opens. Light is off. Infer the door state.

**Approach** · Use the stated guarantee.

The door cannot be open under this rule.

### T2

> A program passes every tested case. Does it work on every integer?

**Approach** · Compare tested and possible inputs.

A finite test set misses some integer. A program failing only there would pass every test.
