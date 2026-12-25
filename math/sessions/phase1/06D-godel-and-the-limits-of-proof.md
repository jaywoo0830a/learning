# 06D — Gödel and the limits of proof

**Phase 1 · Formal systems and their limits · Seminar · 110 min**

[06C · Diagonalization and self reference](06C-diagonalization-and-self-reference.md) · [Course map](00-course-map.md)

> How can complete logical rules coexist with incomplete arithmetic theories?

## 1. Specify the theory

Work with a consistent, effectively axiomatized classical theory T containing enough arithmetic, for example an extension of Robinson arithmetic Q. Effective axiomatization permits enumeration of axioms. We can include evidence of enumeration in certificates so proof checking is mechanical. The intended interpretation here is the standard natural numbers.

**First incompleteness theorem, Rosser form.** There is a sentence R of this arithmetic language for which $T\nvdash R$ and $T\nvdash\neg R$. The claim is relative to T. The discussion below outlines the machinery. A complete formal derivation requires arithmetic representation and the diagonal lemma.

## 2. Turn syntax into arithmetic

**A miniature code.** Give two tokens numbers 1 and 2. Encode a list using successive primes with the token numbers as exponents. The list 1,2,1 becomes $2^1 3^2 5^1=90$. Unique prime factorization recovers the list. Positive exponents preserve the length. This illustrates coding. A full encoding also handles variables, substitution and lists of proof lines.

![Three token positions become prime powers and factoring the code recovers the tokens]({{graph:p1-06d-1}})

Let $\mathrm{Prf}_T(p,q)$ express that p codes a valid proof of the sentence coded by q. Write $\mathrm{Prov}_T(q)$ for $\exists p\,\mathrm{Prf}_T(p,q)$. The notation $\ulcorner A\urcorner$ inside arithmetic denotes a numeral naming the code of A.

**Diagonal lemma.** For a suitable one-variable formula $F(x)$ there is a sentence G with $T\vdash G\leftrightarrow F(\ulcorner G\urcorner)$. The key operation substitutes the numeral for a formula's own code into its free variable. Applying this to a formula that first performs that substitution and then tests F produces the fixed point. This is an equivalence proved inside arithmetic.

## 3. Separate the two directions

Take $F(x)=\neg\mathrm{Prov}_T(x)$. **If T proved G**, an actual finite proof would have a code. T could verify that particular certificate and prove $\mathrm{Prov}_T(\ulcorner G\urcorner)$. But the equivalence and G yield its negation. Consistency rules out such a proof. In the standard natural numbers the usual Gödel sentence therefore expresses a true absence of a proof.

**If T proved the negation of G**, it would prove an existential claim asserting a proof code exists. Extracting a genuine standard witness from that claim needs additional justification. Gödel used a stronger assumption, omega-consistency, for this direction. It forbids proving $\exists n\,P(n)$ while proving $\neg P(\bar k)$ separately for every standard numeral $\bar k$. Here each specific candidate can be checked and rejected if no genuine proof exists. Mere consistency does not license that extraction for the original argument.

![An actual proof yields a checkable numeral while an existential assertion alone supplies no external certificate]({{graph:p1-06d-2}})

**Rosser's change.** Compare proof codes for a sentence and its negation. The modified sentence says that each proof of it has an earlier opposing proof. A hypothetical proof on either side now permits a finite check of smaller codes. If R had a proof with code m, consistency would exclude every opposing proof. T could check the finitely many codes below m and refute what R says about m. Conversely, if its negation had a proof with code n, T could rule out proofs of R through n by finite checks. Every larger candidate already has the earlier opposing proof n, so T could establish R. Either path contradicts consistency. This sketch uses the ability of arithmetic to formalize those bounded checks.

## 4. Keep three questions separate

**Logic.** First-order completeness says a sentence true in every model of T is derivable. **Theory.** An independent sentence has models of T on both sides by that very completeness theorem. **Intended structure.** Only one side holds in the standard naturals. Other models need not have only standard numbers.

**Second incompleteness theorem.** For a standard example such as Peano arithmetic, assuming consistency, the theory cannot prove its own usual arithmetized consistency statement $\neg\mathrm{Prov}_T(\ulcorner 0=1\urcorner)$. More generally one needs adequate strength and appropriate derivability conditions on the proof predicate. This does not forbid a stronger theory from proving consistency of a weaker one.

**Further reading** · [Gödel’s incompleteness theorems, sections 2 and 3](https://plato.stanford.edu/entries/goedel-incompleteness/).

## Read the claim

**R1.** What does effective axiomatization provide?

<details>
<summary>Hint</summary>

Think of listing starting formulas.

</details>

[Worked solution](solutions/06D-solutions.md#r1)

**R2.** What does $T\nvdash A$ assert?

<details>
<summary>Hint</summary>

Distinguish a proof from its absence.

</details>

[Worked solution](solutions/06D-solutions.md#r2)

**R3.** What is independence of A from T?

<details>
<summary>Hint</summary>

Check both polarities.

</details>

[Worked solution](solutions/06D-solutions.md#r3)

## Check the reasoning

**V1.** Decode 18 using the toy scheme.

<details>
<summary>Hint</summary>

Factor into successive primes.

</details>

[Worked solution](solutions/06D-solutions.md#v1)

**V2.** Is consistency identical to standard-model soundness?

<details>
<summary>Hint</summary>

Recall 06B.

</details>

[Worked solution](solutions/06D-solutions.md#v2)

**V3.** Does first-order completeness promise a proof of A whenever A holds in just one model of T?

<details>
<summary>Hint</summary>

Count models.

</details>

[Worked solution](solutions/06D-solutions.md#v3)

## Construct an argument

**P1.** Encode the list 2,1,2.

<details>
<summary>Hint</summary>

Use three primes.

</details>

[Worked solution](solutions/06D-solutions.md#p1)

**P2.** Express provability using the proof-check relation.

<details>
<summary>Hint</summary>

Quantify the certificate.

</details>

[Worked solution](solutions/06D-solutions.md#p2)

**P3.** Explain why an actual proof of the usual G contradicts consistency.

<details>
<summary>Hint</summary>

Verify the specific code.

</details>

[Worked solution](solutions/06D-solutions.md#p3)

**P4.** Assuming completeness of the calculus, show an independent A has models on both sides.

<details>
<summary>Hint</summary>

Use each missing derivation.

</details>

[Worked solution](solutions/06D-solutions.md#p4)

## Build a counterexample

**C1.** Refute “every theory leaves some sentence unsettled” without any hypotheses.

<details>
<summary>Hint</summary>

Drop consistency.

</details>

[Worked solution](solutions/06D-solutions.md#c1)

**C2.** Refute “unprovable in one theory means unprovable in all extensions”.

<details>
<summary>Hint</summary>

Add an axiom.

</details>

[Worked solution](solutions/06D-solutions.md#c2)

## Repair a proof

**D1.** “Consistency makes every arithmetic theorem true.” Repair.

<details>
<summary>Hint</summary>

Name the stronger property.

</details>

[Worked solution](solutions/06D-solutions.md#d1)

**D2.** “The original proof can extract a standard integer from any proved existential.” Repair.

<details>
<summary>Hint</summary>

Check the second direction.

</details>

[Worked solution](solutions/06D-solutions.md#d2)

## Transfer the idea

**T1.** Would adding a single independent sentence settle all arithmetic for an otherwise qualifying theory?

<details>
<summary>Hint</summary>

Apply the theorem again.

</details>

[Worked solution](solutions/06D-solutions.md#t1)

**T2.** Why does checking a proof file differ from proving the consistency of T?

<details>
<summary>Hint</summary>

Compare one input to a universal claim.

</details>

[Worked solution](solutions/06D-solutions.md#t2)

[06C · Diagonalization and self reference](06C-diagonalization-and-self-reference.md) · [Course map](00-course-map.md)
