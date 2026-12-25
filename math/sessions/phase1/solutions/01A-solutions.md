# 01A — Statements and truth · Worked solutions

[Return to the chapter](../01A-statements-and-truth.md)

## Read the claim

### R1

> Is “measure again” a proposition?

**Approach** · Look for an assertion.

It is an instruction. It cannot be true or false.

### R2

> Classify $n+1=5$ with $n$ unspecified.

**Approach** · Identify the missing input.

It is an open formula with free variable $n$.

### R3

> Translate “neither A nor B”.

**Approach** · Exclude each separately.

$\neg A\land\neg B$ requires both to be false.

## Check the reasoning

### V1

> Evaluate $A\lor\neg B$ for F,T.

**Approach** · Negate first.

$\neg B$ is false and both alternatives fail.

### V2

> How many input rows for three independent switches?

**Approach** · Double the count per switch.

Each has two choices, giving $2^3=8$.

### V3

> Do both and exactly one agree at F,F?

**Approach** · Count active signals.

Zero activates neither rule, so both outputs are false.

## Construct an argument

### P1

> Give a predicate true at 3 and false at 4.

**Approach** · Put a boundary between them.

$x<4$ includes 3 and excludes 4.

### P2

> Write exactly one using the three connectors.

**Approach** · Require at least one and exclude two.

$(A\lor B)\land\neg(A\land B)$ removes the double success.

### P3

> Express at least two of A,B,C.

**Approach** · List pairs.

$(A\land B)\lor(A\land C)\lor(B\land C)$ works since any two successes contain a pair.

### P4

> Explain why $A\land\neg A$ always fails.

**Approach** · Split on A.

When A holds its negation fails. Otherwise the first factor fails.

## Build a counterexample

### C1

> Refute “either implies exactly one”.

**Approach** · Try two successes.

T,T passes inclusive or and fails exactly one.

### C2

> Refute “unknown means false”.

**Approach** · Hide a true record.

A hidden card marked 5 makes “the card is 5” true even before inspection.

## Repair a proof

### D1

> Repair “$x>2$ is true because 3 works”.

**Approach** · Specify the input.

Only the instance $3>2$ was tested. The instance $1>2$ fails.

### D2

> A table lists TT,TF,FT,TF. Fix it.

**Approach** · Find the repetition.

Replace the duplicate TF by FF to cover every case once.

## Transfer the idea

### T1

> Write the test for a temperature in $[2,8)$.

**Approach** · Read the endpoints.

$(x\ge2)\land(x<8)$ includes 2 and excludes 8.

### T2

> Two backups suffice individually. Model availability.

**Approach** · Check simultaneous operation.

$A\lor B$ allows either backup and still works when both run.
