# 04B — Strong induction and well ordering

**Phase 1 · Discrete reasoning · Core · 90 min**

[04A · Mathematical induction](04A-mathematical-induction.md) · [Course map](00-course-map.md) · [04C · Recursion and structural induction](04C-recursion-and-structural-induction.md)

> What if the next case needs two or more earlier results?

## 1. Keep the entire prefix

Ordinary induction can track the compound statement “every case from b through k holds”. Its next step gives **strong induction**. To prove $P(n)$ use any established $P(j)$ for $b\le j<n$. The first case still requires an independent argument. Both methods have the same logical strength on the natural numbers.

**Two predecessors.** For $F_0=0,F_1=1,F_n=F_{n-1}+F_{n-2}$ prove $F_n\le2^n$. Check the first two entries. For $n\ge2$, bound by $2^{n-1}+2^{n-2}=3\cdot2^{n-2}\le2^n$.

![Each Fibonacci update uses the two preceding values while factorization jumps to smaller factors]({{graph:p1-04b-1}})

## 2. Factor a number you have never seen

Every integer $n\ge2$ is a product of primes, allowing a one-factor product. Two is prime. Suppose all smaller eligible integers factor. A prime n is done. Otherwise $n=ab$ with $2\le a,b<n$. Both factor by hypothesis and their lists concatenate.

**Example.** $84=7\cdot12$, then $12=3\cdot4$ and $4=2\cdot2$. The proof needed facts about 7 and 12, not merely 83. This establishes existence of a factorization. Uniqueness needs a separate argument.

## 3. Argue from the first failure

The **well-ordering principle** says every nonempty subset of the natural numbers has a least element. Suppose some $n\ge2$ fails to factor. Take the least such n. It cannot be prime. Its proper factors are smaller and therefore factor, a contradiction.

![A hypothetical first failure has a fully verified prefix while a positive real interval has no first member]({{graph:p1-04b-2}})

**Why it works.** Any failed induction with a true base has a least failure above the base. Its predecessor succeeded, contradicting the step. **Boundary test.** Positive reals have no least element because halving stays inside the set. A minimum-counterexample argument needs a suitable order.

## Read the claim

**R1.** What may strong induction use at $n=8$ with base 2?

<details>
<summary>Hint</summary>

List the prefix.

</details>

[Worked solution](solutions/04B-solutions.md#r1)

**R2.** State well ordering for the naturals.

<details>
<summary>Hint</summary>

Include a nonemptiness condition.

</details>

[Worked solution](solutions/04B-solutions.md#r2)

**R3.** Does prime factor existence establish uniqueness?

<details>
<summary>Hint</summary>

Count the obligations.

</details>

[Worked solution](solutions/04B-solutions.md#r3)

## Check the reasoning

**V1.** Compute $F_5$ with the given bases.

<details>
<summary>Hint</summary>

Add neighbors.

</details>

[Worked solution](solutions/04B-solutions.md#v1)

**V2.** Can a composite 12 use 3 and 4 as smaller inputs?

<details>
<summary>Hint</summary>

Check bounds.

</details>

[Worked solution](solutions/04B-solutions.md#v2)

**V3.** Does the set of all integers have a least member?

<details>
<summary>Hint</summary>

Subtract one.

</details>

[Worked solution](solutions/04B-solutions.md#v3)

## Construct an argument

**P1.** Prove every positive integer is a sum of distinct powers of two.

<details>
<summary>Hint</summary>

Divide by two.

</details>

[Worked solution](solutions/04B-solutions.md#p1)

**P2.** Prove all integers at least 6 are sums of threes and fours.

<details>
<summary>Hint</summary>

Check three starts.

</details>

[Worked solution](solutions/04B-solutions.md#p2)

**P3.** Prove $F_n\ge1$ for $n\ge1$.

<details>
<summary>Hint</summary>

Use two bases.

</details>

[Worked solution](solutions/04B-solutions.md#p3)

**P4.** Show a nonempty subset of integers bounded below by integer b has a minimum.

<details>
<summary>Hint</summary>

Translate the set.

</details>

[Worked solution](solutions/04B-solutions.md#p4)

## Build a counterexample

**C1.** Refute “every nonempty set of positive numbers has a minimum”.

<details>
<summary>Hint</summary>

Use division by two.

</details>

[Worked solution](solutions/04B-solutions.md#c1)

**C2.** Refute the Fibonacci bound $F_n\le n$ for all n.

<details>
<summary>Hint</summary>

Try index six.

</details>

[Worked solution](solutions/04B-solutions.md#c2)

## Repair a proof

**D1.** “Take the least counterexample” without further explanation. Supply the justification.

<details>
<summary>Hint</summary>

Name the set.

</details>

[Worked solution](solutions/04B-solutions.md#d1)

**D2.** “Split n as $1\cdot n$ and use induction.” Repair.

<details>
<summary>Hint</summary>

Require strict decrease.

</details>

[Worked solution](solutions/04B-solutions.md#d2)

## Transfer the idea

**T1.** A task of size n splits into two positive smaller sizes until size one. Prove termination.

<details>
<summary>Hint</summary>

Induct on size.

</details>

[Worked solution](solutions/04B-solutions.md#t1)

**T2.** A stamp machine offers 3 and 4 units. Find the greatest unattainable positive amount.

<details>
<summary>Hint</summary>

Use the six-and-up result.

</details>

[Worked solution](solutions/04B-solutions.md#t2)

[04A · Mathematical induction](04A-mathematical-induction.md) · [Course map](00-course-map.md) · [04C · Recursion and structural induction](04C-recursion-and-structural-induction.md)
