# 03A — Direct and contrapositive proof

**Phase 1 · Designing proofs · Core · 90 min**

[02D · Existence and uniqueness](02D-existence-and-uniqueness.md) · [Course map](00-course-map.md) · [03B · Contradiction and impossibility](03B-contradiction-and-impossibility.md)

> Which end of an implication gives you something you can calculate?

## 1. Start with an arbitrary object

To prove $\forall n\in\mathbb Z,\ P(n)\Rightarrow Q(n)$, choose an arbitrary integer n satisfying P. Unpack P, derive Q and check you never narrowed the choice. A direct proof often ends by exhibiting a witness for the definition of Q.

**Square an even integer.** Write $n=2k$. Then $n^2=2(2k^2)$ with integer witness $2k^2$. **Multiply by any integer.** For $m\in\mathbb Z$, $mn=2(mk)$ works by the same route.

![Even inputs land on even squares and odd inputs land on odd squares]({{graph:p1-03a-1}})

## 2. Reverse the information

**If the square is even, the input is even.** Starting with $n^2=2k$ gives $n=\pm\sqrt{2k}$. This leaves a new problem about the square root. Try the contrapositive. Every integer is even or odd by division by 2. For $n=2j+1$, $n^2=2(2j^2+2j)+1$ is odd. The forbidden combination of odd input and even square is impossible.

**Second route.** Every even square comes from an even integer, so it is divisible by 4. This stronger conclusion was hidden in the first calculation.

## 3. Choose a direction by cost

**Product test.** If $ab$ is odd then both factors are odd. The negation of “both odd” says at least one is even. An even factor makes the product even by our first result. This one calculation handles either factor.

![A parity grid for products and another for sums]({{graph:p1-03a-2}})

**Sum test.** For odd $a,b$, $a+b=2(u+v+1)$ is even. The same input information leads to different conclusions under addition and multiplication. Check the operation before reusing an argument.

## Read the claim

**R1.** What may an arbitrary even integer be assumed to satisfy?

<details>
<summary>Hint</summary>

Use the definition.

</details>

[Worked solution](solutions/03A-solutions.md#r1)

**R2.** Negate “both are even”.

<details>
<summary>Hint</summary>

Use De Morgan.

</details>

[Worked solution](solutions/03A-solutions.md#r2)

**R3.** Give the contrapositive of $a>b\Rightarrow a+c>b+c$.

<details>
<summary>Hint</summary>

Negate strict inequalities.

</details>

[Worked solution](solutions/03A-solutions.md#r3)

## Check the reasoning

**V1.** Check $n=2k$ implies $n^3=2(4k^3)$.

<details>
<summary>Hint</summary>

Expand.

</details>

[Worked solution](solutions/03A-solutions.md#v1)

**V2.** Is odd times odd odd?

<details>
<summary>Hint</summary>

Expand two witnesses.

</details>

[Worked solution](solutions/03A-solutions.md#v2)

**V3.** Does $n^2$ even imply $4\mid n^2$?

<details>
<summary>Hint</summary>

Use parity first.

</details>

[Worked solution](solutions/03A-solutions.md#v3)

## Construct an argument

**P1.** Prove a multiple of 12 is a multiple of 4.

<details>
<summary>Hint</summary>

Regroup.

</details>

[Worked solution](solutions/03A-solutions.md#p1)

**P2.** Prove the difference of two odd integers is even.

<details>
<summary>Hint</summary>

Cancel the ones.

</details>

[Worked solution](solutions/03A-solutions.md#p2)

**P3.** If $n^3$ is odd prove n is odd.

<details>
<summary>Hint</summary>

Assume even instead.

</details>

[Worked solution](solutions/03A-solutions.md#p3)

**P4.** Show $3\mid n^2$ implies $3\mid n$.

<details>
<summary>Hint</summary>

Square the nonzero remainders.

</details>

[Worked solution](solutions/03A-solutions.md#p4)

## Build a counterexample

**C1.** Refute $4\mid n^2\Rightarrow4\mid n$.

<details>
<summary>Hint</summary>

Try the smallest positive even input.

</details>

[Worked solution](solutions/03A-solutions.md#c1)

**C2.** Refute “even product implies both even”.

<details>
<summary>Hint</summary>

Use different parities.

</details>

[Worked solution](solutions/03A-solutions.md#c2)

## Repair a proof

**D1.** “Let odd a and b both equal $2k+1$.” Repair.

<details>
<summary>Hint</summary>

Allow independent choices.

</details>

[Worked solution](solutions/03A-solutions.md#d1)

**D2.** “Take the square root of $2k$ to get twice an integer.” Repair.

<details>
<summary>Hint</summary>

Eliminate odd candidates.

</details>

[Worked solution](solutions/03A-solutions.md#d2)

## Transfer the idea

**T1.** A map preserves distances. Show different inputs stay different.

<details>
<summary>Hint</summary>

Use positive separation.

</details>

[Worked solution](solutions/03A-solutions.md#t1)

**T2.** A process always conserves total mass. How could two readings rule out this model in exact arithmetic?

<details>
<summary>Hint</summary>

Negate the consequence.

</details>

[Worked solution](solutions/03A-solutions.md#t2)

[02D · Existence and uniqueness](02D-existence-and-uniqueness.md) · [Course map](00-course-map.md) · [03B · Contradiction and impossibility](03B-contradiction-and-impossibility.md)
