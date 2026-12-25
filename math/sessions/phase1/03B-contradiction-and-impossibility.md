# 03B — Contradiction and impossibility

**Phase 1 · Designing proofs · Core · 90 min**

[03A · Direct and contrapositive proof](03A-direct-and-contrapositive-proof.md) · [Course map](00-course-map.md) · [03C · Cases and counterexamples](03C-cases-and-counterexamples.md)

> When does assuming a conclusion false actually help?

## 1. Name the collision

To establish Q classically, assume $\neg Q$ within the given hypotheses and derive incompatible statements. Identify them explicitly. A surprising answer earns a second check. A contradiction requires something such as $P$ and $\neg P$.

**No largest integer.** Suppose M is largest. Then $M+1$ is an integer greater than M, yet maximality requires $M+1\le M$. The same construction directly gives a larger integer for every proposed M.

![Two candidates for largest integer each have a successor]({{graph:p1-03b-1}})

## 2. No rational square root of two

Suppose $\sqrt2=p/q$ with integers in lowest terms and $q>0$. Such a representation exists for any rational by cancelling common factors. Squaring gives $p^2=2q^2$. By 03A, $p=2k$. Substitution yields $q^2=2k^2$ so q is even too. Now 2 divides both numbers, contradicting lowest terms.

**Stress test.** Without lowest terms, two even numbers would be harmless. **Another target.** For $\sqrt3$ use the remainder argument from 03A to force both numerator and denominator divisible by 3.

![Twice the denominator square forces an even numerator and substitution forces an even denominator]({{graph:p1-03b-2}})

## 3. Build an object outside a complete list

**Primes.** Assume the primes form a finite list $p_1,\ldots,p_r$. Set $N=p_1\cdots p_r+1$. Every listed prime leaves remainder 1. Yet $N>1$ has a prime divisor since its smallest divisor greater than one cannot be composite. That prime is missing from the complete list.

**Check the trap.** $2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30031=59\cdot509$. The new number need only have a new prime factor. The proof survives a composite result.

## Read the claim

**R1.** What opens a contradiction proof of Q?

<details>
<summary>Hint</summary>

Keep the original premises.

</details>

[Worked solution](solutions/03B-solutions.md#r1)

**R2.** Negate “there is no least rational”.

<details>
<summary>Hint</summary>

Undo the negation.

</details>

[Worked solution](solutions/03B-solutions.md#r2)

**R3.** What two statements clash in the fraction proof?

<details>
<summary>Hint</summary>

Inspect common factors.

</details>

[Worked solution](solutions/03B-solutions.md#r3)

## Check the reasoning

**V1.** Is $p^2=2q^2$ enough to force p even?

<details>
<summary>Hint</summary>

Use 03A.

</details>

[Worked solution](solutions/03B-solutions.md#v1)

**V2.** Check 30031 has factor 59.

<details>
<summary>Hint</summary>

Multiply.

</details>

[Worked solution](solutions/03B-solutions.md#v2)

**V3.** Does a contradiction require a false original theorem?

<details>
<summary>Hint</summary>

Track the temporary assumption.

</details>

[Worked solution](solutions/03B-solutions.md#v3)

## Construct an argument

**P1.** Prove there is no least positive real.

<details>
<summary>Hint</summary>

Halve a candidate.

</details>

[Worked solution](solutions/03B-solutions.md#p1)

**P2.** Decide whether the integers strictly below $-1$ have a greatest member and justify your answer.

<details>
<summary>Hint</summary>

Inspect the boundary.

</details>

[Worked solution](solutions/03B-solutions.md#p2)

**P3.** Prove $\sqrt3$ is irrational.

<details>
<summary>Hint</summary>

Work modulo three.

</details>

[Worked solution](solutions/03B-solutions.md#p3)

**P4.** Prove rational plus irrational is irrational.

<details>
<summary>Hint</summary>

Isolate one term.

</details>

[Worked solution](solutions/03B-solutions.md#p4)

## Build a counterexample

**C1.** Disprove “two even entries already contradict a fraction”.

<details>
<summary>Hint</summary>

Allow unreduced form.

</details>

[Worked solution](solutions/03B-solutions.md#c1)

**C2.** Refute “product of listed primes plus one is always prime”.

<details>
<summary>Hint</summary>

Try six primes.

</details>

[Worked solution](solutions/03B-solutions.md#c2)

## Repair a proof

**D1.** “Assume Q and derive Q, proving Q.” Repair.

<details>
<summary>Hint</summary>

Check the starting point.

</details>

[Worked solution](solutions/03B-solutions.md#d1)

**D2.** “All divisors of N are new primes.” Repair.

<details>
<summary>Hint</summary>

Remember 1 and composites.

</details>

[Worked solution](solutions/03B-solutions.md#d2)

## Transfer the idea

**T1.** Can a finite list of distinct readings have no maximum if nonempty?

<details>
<summary>Hint</summary>

Compare in sequence.

</details>

[Worked solution](solutions/03B-solutions.md#t1)

**T2.** An exact length is $\sqrt2$ metres. Can an integer number of millimetres equal it?

<details>
<summary>Hint</summary>

Convert units.

</details>

[Worked solution](solutions/03B-solutions.md#t2)

[03A · Direct and contrapositive proof](03A-direct-and-contrapositive-proof.md) · [Course map](00-course-map.md) · [03C · Cases and counterexamples](03C-cases-and-counterexamples.md)
