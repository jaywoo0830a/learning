# 02C — Definitions and mathematical objects · Worked solutions

[Return to the chapter](../02C-definitions-and-mathematical-objects.md)

## Read the claim

### R1

> Which role supplies a starting assumption?

**Approach** · Distinguish starting from derived facts.

An axiom is accepted in the chosen system.

### R2

> What is a lemma?

**Approach** · Ask how the result is used.

It is a proved result used to establish another.

### R3

> Unpack “n is odd”.

**Approach** · Specify the witness domain.

$n=2k+1$ for some integer $k$.

## Check the reasoning

### V1

> Is zero even?

**Approach** · Use a zero witness.

$0=2\cdot0$, so yes.

### V2

> Is $-3$ odd?

**Approach** · Solve for k.

$-3=2(-2)+1$ works.

### V3

> Is 5 a maximum of $(1,5)$?

**Approach** · Check membership.

It is excluded, so it is only an upper bound.

## Construct an argument

### P1

> Define maximum with quantifiers.

**Approach** · Reverse the minimum inequality.

$m\in S$ and $\forall x\in S,\ x\le m$.

### P2

> Prove even plus odd is odd.

**Approach** · Group factors of two.

$2u+2v+1=2(u+v)+1$ supplies an integer witness.

### P3

> Show the negative of an odd integer is odd.

**Approach** · Recover a positive final one.

$-(2k+1)=2(-k-1)+1$ with integer witness $-k-1$.

### P4

> Prove $(2,4)$ has no minimum.

**Approach** · Move toward 2.

For any member x, $(2+x)/2$ is a smaller member.

## Build a counterexample

### C1

> Refute “any lower bound belongs to the set”.

**Approach** · Try a singleton.

Zero bounds $\{1\}$ below but is absent.

### C2

> Refute “two distinct integers always have an integer between”.

**Approach** · Use consecutive values.

There is no integer strictly between 0 and 1.

## Repair a proof

### D1

> “Every n is even since $n=2(n/2)$.” Repair.

**Approach** · Check the quotient.

The argument requires integer $n/2$. Five has no such witness.

### D2

> “Define the largest integer to be M.” Repair.

**Approach** · Check existence first.

For each candidate M the integer $M+1$ is larger. The description names nothing.

## Transfer the idea

### T1

> A feasible cost lies in $(4,7]$. If all such costs occur, is 4 achievable?

**Approach** · Check inclusion.

Four is excluded. Costs approach it from above without reaching it.

### T2

> Define a fixed point and find one for $f(x)=x/2+3$.

**Approach** · Require unchanged output.

A fixed point satisfies $f(x)=x$. Solving gives 6 and $f(6)=6$.
