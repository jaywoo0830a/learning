# 02A — Universal and existential claims

**Phase 1 · Quantifiers and definitions · Core · 90 min**

[01D · Valid and invalid arguments](01D-valid-and-invalid-arguments.md) · [Course map](00-course-map.md) · [02B · Order and dependence](02B-order-and-dependence.md)

> How much evidence settles a claim about an entire population?

## 1. Write the population first

Let $D=\{2,3,5,9\}$ and $P(x)$ mean “x is prime”, meaning an integer greater than one with exactly two positive divisors. Record T,T,T,F. The universal claim $\forall x\in D,\ P(x)$ requires every entry. One composite, 9, defeats it. The existential claim $\exists x\in D,\ P(x)$ needs a **witness**. Two works.

![All four candidates are inspected for a universal claim and a single prime witnesses existence]({{graph:p1-02a-1}})

**A changed universe.** $x^2\ge x$ holds for integers since $x(x-1)$ has factors of matching weak sign. In the reals $x=1/2$ breaks it. A domain is part of the claim.

## 2. Negate the whole sentence

**A failed inspection.** “Every part passes” fails if some part fails. Thus $\neg\forall x\,P(x)\equiv\exists x\,\neg P(x)$. Saying no part passes would require more evidence.

**An empty search.** “Some part passes” fails only when every part fails. Hence $\neg\exists x\,P(x)\equiv\forall x\,\neg P(x)$.

![A mixed batch defeats all while an empty batch has neither a witness nor a counterexample]({{graph:p1-02a-2}})

## 3. Restrict the search

**Every red part passes.** Over all parts write $\forall x(R(x)\Rightarrow P(x))$. If there are no red parts, no counterexample exists. The claim holds vacuously.

**Some red part passes.** Write $\exists x(R(x)\land P(x))$. A blue part would satisfy the implication automatically and cannot serve as a red witness. Over an empty domain a universal restriction holds and an existential restriction fails.

## Read the claim

**R1.** Read $\exists n\in\mathbb Z,\ n<0$.

<details>
<summary>Hint</summary>

Name the population.

</details>

[Worked solution](solutions/02A-solutions.md#r1)

**R2.** What does a witness establish?

<details>
<summary>Hint</summary>

Distinguish one from all.

</details>

[Worked solution](solutions/02A-solutions.md#r2)

**R3.** Write “no sample is wet”.

<details>
<summary>Hint</summary>

Negate a search.

</details>

[Worked solution](solutions/02A-solutions.md#r3)

## Check the reasoning

**V1.** Test $\forall n\in\mathbb N,\ n>0$.

<details>
<summary>Hint</summary>

Check our convention.

</details>

[Worked solution](solutions/02A-solutions.md#v1)

**V2.** Does $\exists x\in\mathbb R,\ x^2=2$ hold?

<details>
<summary>Hint</summary>

Use a positive root.

</details>

[Worked solution](solutions/02A-solutions.md#v2)

**V3.** Evaluate “all elements of the empty set are blue”.

<details>
<summary>Hint</summary>

Seek a failure.

</details>

[Worked solution](solutions/02A-solutions.md#v3)

## Construct an argument

**P1.** Negate “every integer has property P”.

<details>
<summary>Hint</summary>

Find one failure.

</details>

[Worked solution](solutions/02A-solutions.md#p1)

**P2.** Prove some multiple of 7 is even.

<details>
<summary>Hint</summary>

Choose an even multiplier.

</details>

[Worked solution](solutions/02A-solutions.md#p2)

**P3.** Show every real square is nonnegative.

<details>
<summary>Hint</summary>

Use signs.

</details>

[Worked solution](solutions/02A-solutions.md#p3)

**P4.** Express “some student solved both tasks”.

<details>
<summary>Hint</summary>

Keep one variable.

</details>

[Worked solution](solutions/02A-solutions.md#p4)

## Build a counterexample

**C1.** Refute “all odd integers are prime”.

<details>
<summary>Hint</summary>

Try a square.

</details>

[Worked solution](solutions/02A-solutions.md#c1)

**C2.** Refute “all positive reals exceed their squares”.

<details>
<summary>Hint</summary>

Try a number above one.

</details>

[Worked solution](solutions/02A-solutions.md#c2)

## Repair a proof

**D1.** “Each group has a winner because some group won.” Repair.

<details>
<summary>Hint</summary>

Separate the groups.

</details>

[Worked solution](solutions/02A-solutions.md#d1)

**D2.** Fix “some red ball is large” written with implication.

<details>
<summary>Hint</summary>

Exclude blue witnesses.

</details>

[Worked solution](solutions/02A-solutions.md#d2)

## Transfer the idea

**T1.** Translate “every valid file opens”.

<details>
<summary>Hint</summary>

Restrict with an arrow.

</details>

[Worked solution](solutions/02A-solutions.md#t1)

**T2.** What record disproves a guarantee for all positive inputs?

<details>
<summary>Hint</summary>

Preserve the restriction.

</details>

[Worked solution](solutions/02A-solutions.md#t2)

[01D · Valid and invalid arguments](01D-valid-and-invalid-arguments.md) · [Course map](00-course-map.md) · [02B · Order and dependence](02B-order-and-dependence.md)
