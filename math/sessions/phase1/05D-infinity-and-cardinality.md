# 05D — Infinity and cardinality

**Phase 1 · Sets, relations and functions · Core · 90 min**

[05C · Functions and mappings](05C-functions-and-mappings.md) · [Course map](00-course-map.md) · [06A · Formal systems and axioms](06A-formal-systems-and-axioms.md)

> How can a proper part match a whole while another collection escapes every list?

## 1. Replace counting by pairing

Two sets have the same cardinality when a bijection connects them. A set is countably infinite if it pairs with the naturals. Countable includes finite sets.

**Evens.** $n\mapsto2n$ maps the naturals onto the nonnegative evens and division by two recovers each input. **Integers.** List $0,1,-1,2,-2,\ldots$. Each positive k occurs at index $2k-1$, each negative $-k$ at $2k$, starting at zero.

![Natural numbers pair with even numbers and integer signs alternate in a complete enumeration]({{graph:p1-05d-1}})

## 2. List by finite layers

**Positive fractions.** Arrange $p/q$ at positive integer coordinates $(p,q)$. Scan by increasing $p+q$, and within a layer increase p. Every pair lies in a finite layer after finitely many earlier pairs. Skip nonreduced entries so each rational appears once. Add zero and alternate signs to capture all rationals.

**Binary strings.** Finite strings can also be listed by length and then dictionary order within each length. An infinite string has no finite length layer.

## 3. Build a missing row

Suppose all infinite binary sequences were listed as rows $s_0,s_1,\ldots$. Define $d_n=1-s_n(n)$. The sequence d differs from row n at position n, for every n. No proposed list is complete.

![Scan pairs by finite diagonals to include every fraction but flip a diagonal to escape a sequence list]({{graph:p1-05d-2}})

**Real numbers.** To avoid decimal ambiguity encode each binary sequence with decimal digits 1 and 2. A first difference at position k contributes $10^{-k}$ while every later difference together is at most $10^{-k}/9$. Distinct strings give distinct reals. An enumeration of all reals would therefore list this subset by retaining its entries, impossible.

**Power sets.** Given $f:S\to\mathcal P(S)$ take $D=\{x\in S:x\notin f(x)\}$. If $f(a)=D$, then $a\in D$ iff $a\notin D$. Thus no such map is onto. Singletons inject S into its power set, so the latter is strictly larger.

## Read the claim

**R1.** Define countably infinite.

<details>
<summary>Hint</summary>

Name a comparison set.

</details>

[Worked solution](solutions/05D-solutions.md#r1)

**R2.** What is the index of $-4$ in our integer list?

<details>
<summary>Hint</summary>

Use even indices.

</details>

[Worked solution](solutions/05D-solutions.md#r2)

**R3.** Why skip nonreduced fractions?

<details>
<summary>Hint</summary>

Compare 1/2 and 2/4.

</details>

[Worked solution](solutions/05D-solutions.md#r3)

## Check the reasoning

**V1.** Which layer contains $3/5$ in the positive pair scan?

<details>
<summary>Hint</summary>

Add coordinates.

</details>

[Worked solution](solutions/05D-solutions.md#v1)

**V2.** How many positive pairs have sum 6?

<details>
<summary>Hint</summary>

Choose p.

</details>

[Worked solution](solutions/05D-solutions.md#v2)

**V3.** Flip the diagonal bits 0,1,1,0.

<details>
<summary>Hint</summary>

Subtract each from one.

</details>

[Worked solution](solutions/05D-solutions.md#v3)

## Construct an argument

**P1.** Pair naturals with positive odd integers.

<details>
<summary>Hint</summary>

Scale and shift.

</details>

[Worked solution](solutions/05D-solutions.md#p1)

**P2.** List all pairs of naturals systematically.

<details>
<summary>Hint</summary>

Use finite layers from zero.

</details>

[Worked solution](solutions/05D-solutions.md#p2)

**P3.** Prove finite binary words of length n number $2^n$.

<details>
<summary>Hint</summary>

Append a final bit.

</details>

[Worked solution](solutions/05D-solutions.md#p3)

**P4.** Prove the set of subsets of the naturals is uncountable.

<details>
<summary>Hint</summary>

Record membership bits.

</details>

[Worked solution](solutions/05D-solutions.md#p4)

## Build a counterexample

**C1.** Disprove “every proper subset has smaller cardinality”.

<details>
<summary>Hint</summary>

Pair adjacent natural numbers.

</details>

[Worked solution](solutions/05D-solutions.md#c1)

**C2.** Refute “a table can be enumerated by finishing infinite row zero first”.

<details>
<summary>Hint</summary>

Ask when row one starts.

</details>

[Worked solution](solutions/05D-solutions.md#c2)

## Repair a proof

**D1.** “Changing the first digit defeats every row.” Repair.

<details>
<summary>Hint</summary>

Assign one position per row.

</details>

[Worked solution](solutions/05D-solutions.md#d1)

**D2.** “Every real has a unique decimal expansion.” Repair.

<details>
<summary>Hint</summary>

Recall recurring nines.

</details>

[Worked solution](solutions/05D-solutions.md#d2)

## Transfer the idea

**T1.** Can finite text files encode every infinite binary stream exactly?

<details>
<summary>Hint</summary>

Compare cardinalities.

</details>

[Worked solution](solutions/05D-solutions.md#t1)

**T2.** Can every subset of a finite sensor set S be named by one sensor?

<details>
<summary>Hint</summary>

Compare sizes.

</details>

[Worked solution](solutions/05D-solutions.md#t2)

[05C · Functions and mappings](05C-functions-and-mappings.md) · [Course map](00-course-map.md) · [06A · Formal systems and axioms](06A-formal-systems-and-axioms.md)
