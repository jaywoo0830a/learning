# 05A — Sets and operations

**Phase 1 · Sets, relations and functions · Core · 90 min**

[04D · Invariants and extremal arguments](04D-invariants-and-extremal-arguments.md) · [Course map](00-course-map.md) · [05B · Relations and equivalence](05B-relations-and-equivalence.md)

> How can a logical rule become a region in a picture?

## 1. Switch from objects to membership

In a universe $U=\{1,2,3,4,5,6\}$ let $A=\{2,4,6\}$ and $B=\{4,5,6\}$. A set records membership. Reordering or repeating entries changes nothing. Distinguish $2\in A$ from $\{2\}\subseteq A$. The second claim tests every member of a set.

**Combine.** The union $A\cup B=\{2,4,5,6\}$ accepts either test. The intersection $A\cap B=\{4,6\}$ requires both. The difference $A\setminus B=\{2\}$ keeps A and rejects B. The complement $A^c=\{1,3,5\}$ depends on U.

![Membership in the union and intersection of two subsets of six objects]({{graph:p1-05a-1}})

## 2. Prove equality by following one object

**Claim.** $(A\cup B)^c=A^c\cap B^c$. Take arbitrary $x\in U$. Membership on the left means $x$ belongs to neither set. This is equivalent to $x\in A^c$ and $x\in B^c$, precisely membership on the right. Every step reverses, proving both inclusions.

**Check.** In our universe both sides give $\{1,3\}$. This calculation illustrates the theorem. The arbitrary-element argument proves it.

## 3. Choose or pair

**Power set.** $\mathcal P(\{a,b\})=\{\varnothing,\{a\},\{b\},\{a,b\}\}$. Each element is either included or excluded. Independent choices give $2^n$ subsets of an n-element set.

**Cartesian product.** $X\times Y$ contains ordered pairs $(x,y)$ with $x\in X,y\in Y$. Two sizes and three colors allow six combinations. On a grid a relation can be drawn by selecting some cells of this product.

![Four subsets obtained from two independent choices and six pairs from a two by three product]({{graph:p1-05a-2}})

**Count a union.** Adding the sizes of A and B counts every common element twice. Subtract one copy of the intersection to get $3+3-2=4$.

## Read the claim

**R1.** Read $x\in A$.

<details>
<summary>Hint</summary>

Identify the object.

</details>

[Worked solution](solutions/05A-solutions.md#r1)

**R2.** Define $A\subseteq B$.

<details>
<summary>Hint</summary>

Use one universal.

</details>

[Worked solution](solutions/05A-solutions.md#r2)

**R3.** What must be specified for a complement?

<details>
<summary>Hint</summary>

Ask what lies outside.

</details>

[Worked solution](solutions/05A-solutions.md#r3)

## Check the reasoning

**V1.** Find $B\setminus A$ in the opening data.

<details>
<summary>Hint</summary>

Exclude the common entries.

</details>

[Worked solution](solutions/05A-solutions.md#v1)

**V2.** Is $\varnothing\subseteq A$ always true?

<details>
<summary>Hint</summary>

Search for a violating member.

</details>

[Worked solution](solutions/05A-solutions.md#v2)

**V3.** Count subsets of a three-element set.

<details>
<summary>Hint</summary>

Choose three bits.

</details>

[Worked solution](solutions/05A-solutions.md#v3)

## Construct an argument

**P1.** Prove $A\cap B\subseteq A$.

<details>
<summary>Hint</summary>

Unpack intersection.

</details>

[Worked solution](solutions/05A-solutions.md#p1)

**P2.** Prove $A\cup(A\cap B)=A$.

<details>
<summary>Hint</summary>

Prove both inclusions.

</details>

[Worked solution](solutions/05A-solutions.md#p2)

**P3.** Show $A\setminus B=A\cap B^c$.

<details>
<summary>Hint</summary>

Test a member.

</details>

[Worked solution](solutions/05A-solutions.md#p3)

**P4.** List $\{a,b\}\times\{1,2\}$.

<details>
<summary>Hint</summary>

Keep coordinate order.

</details>

[Worked solution](solutions/05A-solutions.md#p4)

## Build a counterexample

**C1.** Refute $A\cup B=A\cap B$ in general.

<details>
<summary>Hint</summary>

Choose disjoint singletons.

</details>

[Worked solution](solutions/05A-solutions.md#c1)

**C2.** Refute “every subset is an element”.

<details>
<summary>Hint</summary>

Use a set of numbers.

</details>

[Worked solution](solutions/05A-solutions.md#c2)

## Repair a proof

**D1.** “An empty set has no subsets.” Repair.

<details>
<summary>Hint</summary>

Consider itself.

</details>

[Worked solution](solutions/05A-solutions.md#d1)

**D2.** “Union sizes always add.” Repair for finite sets.

<details>
<summary>Hint</summary>

Track overlap.

</details>

[Worked solution](solutions/05A-solutions.md#d2)

## Transfer the idea

**T1.** Of 40 students, 22 study art, 19 music and 8 both. How many study neither?

<details>
<summary>Hint</summary>

Compute the union first.

</details>

[Worked solution](solutions/05A-solutions.md#t1)

**T2.** A camera has four lenses and three filters. Count one-lens one-filter settings.

<details>
<summary>Hint</summary>

Use a product.

</details>

[Worked solution](solutions/05A-solutions.md#t2)

[04D · Invariants and extremal arguments](04D-invariants-and-extremal-arguments.md) · [Course map](00-course-map.md) · [05B · Relations and equivalence](05B-relations-and-equivalence.md)
