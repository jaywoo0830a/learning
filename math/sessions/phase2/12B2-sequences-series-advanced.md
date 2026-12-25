# Session 12B2 — Finding cancellations and proving patterns

**Phase 2 · Angles, maps and sequences · 80 min**

[← 12B1](12B1-sequences-series-foundations.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12B3 →](12B3-recurrences.md)

A storage log contains a million entries. Can two boundary readings replace the whole sum? Sometimes they can. The key is to recognize each entry as a difference of neighbouring values.

*Before you start* · Recall the distinction between $a_n$ and $S_n$ in [12B1](12B1-sequences-series-foundations.md).

## 1. Look for a difference hiding inside a fraction

Calculate the first four terms of $\sum_{k=1}^n 1/(k(k+1))$. The denominator suggests two fractions with consecutive denominators.

$$
\frac1{k(k+1)}=\frac1k-\frac1{k+1}.
$$

At four terms the sum is $(1-1/2)+(1/2-1/3)+(1/3-1/4)+(1/4-1/5)=4/5$. Every internal boundary is subtracted once and added once. For general $n$ the answer is $1-1/(n+1)$.

![Individual contributions shrink and the leftover gap to one equals the next reciprocal]({{graph:12b2-telescope}})

To leave a gap below 0.01, require $1/(n+1)<0.01$. At 99 terms the gap is exactly 0.01. The first acceptable count is 100.

A different disguise is $1/(\sqrt{k+1}+\sqrt k)$. Multiply by the conjugate. The denominator becomes 1 and the term becomes $\sqrt{k+1}-\sqrt k$. Summing from 1 to $n$ gives $\sqrt{n+1}-1$. The terms approach zero, yet this total grows without bound.

## 2. Manufacture a formula for squares

Start with a difference whose sum we know. Expanding cubes gives $(k+1)^3-k^3=3k^2+3k+1$. Summing over $k=1,\ldots,n$ gives

$$
(n+1)^3-1=3\sum_{k=1}^n k^2+3\frac{n(n+1)}2+n.
$$

Solving yields $n(n+1)(2n+1)/6$ for the square sum. A difference of cubes supplied a sum of squares. The same idea explains why the change in a polynomial of degree $d$ has degree $d-1$ for $d\ge1$.

Suppose a sensor has readings $2,5,10,17,26$. First differences are $3,5,7,9$ and second differences are 2. If the second difference stays 2, the next reading is $26+11=37$. The model $a_n=n^2+1$ fits. To infer that law for all $n$ we needed the assumption about later differences.

## 3. Count by blocks when individual terms repeat

A display writes 1 once, 2 twice, 3 three times and so on. Which number occupies position 100? The last position in block $m$ is $T_m=m(m+1)/2$. Since $T_{13}=91$ and $T_{14}=105$, position 100 is the ninth entry of block 14.

The sum through position 100 is $\sum_{j=1}^{13} j^2+9(14)=819+126=945$. Complete blocks and the unfinished block play different roles.

![Repeated block values and the staircase of the floor of the square root]({{graph:12b2-blocks}})

For $b_k=\lfloor\sqrt k\rfloor$, block $j$ runs from $j^2$ through $(j+1)^2-1$. It contains $2j+1$ terms. Through position 20 the first three full blocks contribute $3+10+21=34$. The last five entries contribute 20, giving 54.

## 4. Use grouping to disprove convergence

The numbers $1,1/2,1/3,\ldots$ are a harmonic progression because their reciprocals form an arithmetic progression. Their partial sums grow very slowly. Does the decreasing height guarantee a finite sum?

Group terms after the first into blocks ending at powers of 2. The block from $2^{j-1}+1$ to $2^j$ contains $2^{j-1}$ terms, each at least $1/2^j$. Each block adds at least $1/2$. Therefore

$$
\sum_{k=1}^{2^m}\frac1k\ge 1+\frac m2.
$$

This lower bound grows without limit. Compare with Example 1. Both lists of terms go to zero. Looking at the partial sums distinguishes the outcomes. [18A](18A-series-convergence.md) develops more tests.

For a sequence such as $(3n^2-1)/(2n^2+n)$, divide by $n^2$ to read the limiting value $3/2$. For $(-1)^n$ the even and odd subsequences approach different values, so the full sequence has no limit. These are questions about individual terms.

## 5. Prove a rule beyond the observed data

Claim that $1+3+\cdots+(2n-1)=n^2$ for all positive integers. At $n=1$ both sides are 1. Assume the equality for some arbitrary $n=k\ge1$. The next term is $2k+1$. Adding it to the assumed total gives $k^2+2k+1=(k+1)^2$. The initial case and this implication establish the identity for every positive index.

The same reasoning proves a divisibility statement. At $n=1$, $4^1-1=3$. If $4^k-1$ is divisible by 3, then $4^{k+1}-1=4(4^k-1)+3$ is also divisible by 3. Here the useful change was subtracting four times the previous expression.

## What we just did

Expand enough terms to see the boundaries. Try an adjacent difference, a repeated block or a comparison. For a claim about every index, prove a starting case and the step from an arbitrary index. For an infinite sum, inspect what happens to the running total.

## Basic drills

**B1.** Write $1/(5\cdot6)$ as a difference of unit fractions.

<details>
<summary>Hint</summary>

Try consecutive denominators.

</details>

[Worked solution](solutions/12B2-solutions.md#b1)

**B2.** Find $\sum_{k=3}^9(1/k-1/(k+1))$.

<details>
<summary>Hint</summary>

Keep the first and last boundaries.

</details>

[Worked solution](solutions/12B2-solutions.md#b2)

**B3.** Find the next term of $4,9,16,25$ assuming constant second differences.

<details>
<summary>Hint</summary>

The first differences are 5, 7 and 9.

</details>

[Worked solution](solutions/12B2-solutions.md#b3)

**B4.** Which block contains entry 21 in the repeated-number display?

<details>
<summary>Hint</summary>

Equality with the last position still belongs to the current block.

</details>

[Worked solution](solutions/12B2-solutions.md#b4)

## Intermediate drills

**I1.** Sum $1/(k(k+2))$ from 1 to $n$ for $n\ge2$.

<details>
<summary>Hint</summary>

Cancellation is two places apart.

</details>

[Worked solution](solutions/12B2-solutions.md#i1)

**I2.** Sum $1/(\sqrt{k+1}+\sqrt k)$ from 4 to 24.

<details>
<summary>Hint</summary>

Rationalize each term.

</details>

[Worked solution](solutions/12B2-solutions.md#i2)

**I3.** Evaluate $\sum_{k=1}^{15}\lfloor\sqrt k\rfloor$.

<details>
<summary>Hint</summary>

End just before the next square.

</details>

[Worked solution](solutions/12B2-solutions.md#i3)

**I4.** Find the limit of $(5n^2+7)/(n^2-2n)$ for $n\ge3$. Can its terms form a convergent infinite sum?

<details>
<summary>Hint</summary>

Divide by the leading power.

</details>

[Worked solution](solutions/12B2-solutions.md#i4)

## Advanced drills

**A1.** Prove by induction that $7^n-1$ is divisible by 6 for positive integers.

<details>
<summary>Hint</summary>

Isolate seven times the previous expression.

</details>

[Worked solution](solutions/12B2-solutions.md#a1)

**A2.** A sequence has $a_1=2$ and $a_{n+1}-a_n=3n+1$. Find $a_n$.

<details>
<summary>Hint</summary>

Sum the first $n-1$ increments.

</details>

[Worked solution](solutions/12B2-solutions.md#a2)

**A3.** How many full power-of-two blocks after the first term suffice to guarantee a harmonic partial sum of at least 11 by the bound in Example 4?

<details>
<summary>Hint</summary>

Solve the inequality for the exponent.

</details>

[Worked solution](solutions/12B2-solutions.md#a3)

**A4.** Show that a nonconstant quadratic cannot fit $1,4,9,16,26$ at consecutive indices. Can finitely many matching values prove a sequence is quadratic?

<details>
<summary>Hint</summary>

Compare second differences.

</details>

[Worked solution](solutions/12B2-solutions.md#a4)

## Vocabulary

- **Telescoping sum** · a sum whose internal boundary terms cancel.
- **Floor** · the greatest integer at most the given value.
- **Induction** · a proof from initial cases and a step that propagates the claim.
- **Convergence** · approach to a finite limit in the setting of this chapter.

[← 12B1](12B1-sequences-series-foundations.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12B3 →](12B3-recurrences.md)
