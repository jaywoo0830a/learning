# 04B — Strong induction and well ordering · Worked solutions

[Return to the chapter](../04B-strong-induction-and-well-ordering.md)

## Read the claim

### R1

> What may strong induction use at $n=8$ with base 2?

**Approach** · List the prefix.

Cases 2 through 7 are available.

### R2

> State well ordering for the naturals.

**Approach** · Include a nonemptiness condition.

Every nonempty subset has a least member.

### R3

> Does prime factor existence establish uniqueness?

**Approach** · Count the obligations.

No. Two possible lists must still be compared.

## Check the reasoning

### V1

> Compute $F_5$ with the given bases.

**Approach** · Add neighbors.

The sequence starts 0,1,1,2,3,5.

### V2

> Can a composite 12 use 3 and 4 as smaller inputs?

**Approach** · Check bounds.

Both are at least 2 and below 12. Their product is 12.

### V3

> Does the set of all integers have a least member?

**Approach** · Subtract one.

For every candidate a smaller integer exists.

## Construct an argument

### P1

> Prove every positive integer is a sum of distinct powers of two.

**Approach** · Divide by two.

One is $2^0$. For $n>1$, represent $\lfloor n/2\rfloor$ by induction, double its terms and add 1 only for odd n. The doubled powers are distinct and at least two.

### P2

> Prove all integers at least 6 are sums of threes and fours.

**Approach** · Check three starts.

Six, seven and eight equal $3+3,3+4,4+4$. For $n\ge9$ represent $n-3$ and append 3.

### P3

> Prove $F_n\ge1$ for $n\ge1$.

**Approach** · Use two bases.

$F_1=F_2=1$. Each subsequent value is the sum of two positive previous values.

### P4

> Show a nonempty subset of integers bounded below by integer b has a minimum.

**Approach** · Translate the set.

Subtract b to obtain a nonempty subset of the naturals. Add b back to its least member.

## Build a counterexample

### C1

> Refute “every nonempty set of positive numbers has a minimum”.

**Approach** · Use division by two.

Positive reals have a smaller positive half for each candidate.

### C2

> Refute the Fibonacci bound $F_n\le n$ for all n.

**Approach** · Try index six.

$F_6=8>6$.

## Repair a proof

### D1

> “Take the least counterexample” without further explanation. Supply the justification.

**Approach** · Name the set.

Assume failures exist and their indices are natural. Well ordering then supplies a least one.

### D2

> “Split n as $1\cdot n$ and use induction.” Repair.

**Approach** · Require strict decrease.

Use two proper factors at least 2 in the composite case. Handle primes directly.

## Transfer the idea

### T1

> A task of size n splits into two positive smaller sizes until size one. Prove termination.

**Approach** · Induct on size.

Size one stops. Both smaller calls finish by strong induction, so the parent finishes.

### T2

> A stamp machine offers 3 and 4 units. Find the greatest unattainable positive amount.

**Approach** · Use the six-and-up result.

Five cannot use two stamps or one. All amounts from six up work, so five is greatest.
