# 03D — Discovery and proof design

**Phase 1 · Designing proofs · Core · 90 min**

[03C · Cases and counterexamples](03C-cases-and-counterexamples.md) · [Course map](00-course-map.md) · [04A · Mathematical induction](04A-mathematical-induction.md)

> How does someone think of the first line of a proof?

## 1. Work backward on scratch paper

Target $a^2+b^2\ge2ab$ for real numbers. Move the right side left. The pattern $a^2-2ab+b^2$ suggests a square. The end of the search supplies the beginning of the proof.

**Write forward.** Since $(a-b)^2\ge0$, expansion and addition of $2ab$ give the target. Equality occurs precisely when $a=b$. A backward search is safe when each earlier goal follows from the new one. Check the arrow at every step.

![The gap between two sides equals a square and vanishes exactly on the diagonal]({{graph:p1-03d-1}})

**Extend.** Apply the scalar result coordinate by coordinate and add. For vectors this gives $\sum u_i^2+\sum v_i^2\ge2\sum u_iv_i$. Equality requires equality in every coordinate because the gaps are nonnegative.

## 2. Proof gallery for a staircase

Let $S_n=1+\cdots+n$. **Pairing.** Write a second copy backward. Each of n pairs sums to $n+1$, so $2S_n=n(n+1)$ even when n is odd.

**Area.** The rows of lengths 1 through n form a staircase. A rotated copy fills the missing cells in an n by $n+1$ rectangle. Count the same cells by rows and by area.

![A staircase of five rows and its complementary copy fill a five by six rectangle]({{graph:p1-03d-2}})

**Counting.** Choose two numbers from 1 through $n+1$. If the larger is j, there are $j-1$ choices below it. Alternatively order two distinct choices in $(n+1)n$ ways and divide by two. Both count the same pairs.

**Cancellation.** Set $F(k)=k(k+1)/2$. Subtract to find $F(k)-F(k-1)=k$. Adding cancels all interior terms and leaves $F(n)-F(0)$. This is the discrete accumulation pattern in 12B2. The next chapter supplies an induction proof.

## 3. Audit the route

If your argument ends at $0\le1$, pause. A true consequence of a target gives no route back unless the steps reverse. Try deriving that same consequence from a false target such as $2=3$ by multiplying both sides by zero. Record a separate reason for every reversal.

## Read the claim

**R1.** What does an equality case identify?

<details>
<summary>Hint</summary>

Compare the two sides.

</details>

[Worked solution](solutions/03D-solutions.md#r1)

**R2.** What is the gap for $a^2+b^2\ge2ab$?

<details>
<summary>Hint</summary>

Subtract.

</details>

[Worked solution](solutions/03D-solutions.md#r2)

**R3.** Which way must a lemma point to prove a target?

<details>
<summary>Hint</summary>

Imagine the final inference.

</details>

[Worked solution](solutions/03D-solutions.md#r3)

## Check the reasoning

**V1.** Check the bound at $a=2,b=5$.

<details>
<summary>Hint</summary>

Compute the gap.

</details>

[Worked solution](solutions/03D-solutions.md#v1)

**V2.** Is $F(4)-F(3)=4$?

<details>
<summary>Hint</summary>

Evaluate both.

</details>

[Worked solution](solutions/03D-solutions.md#v2)

**V3.** How many pairs from five distinct objects?

<details>
<summary>Hint</summary>

Order then divide.

</details>

[Worked solution](solutions/03D-solutions.md#v3)

## Construct an argument

**P1.** Prove $a^2+4b^2\ge4ab$.

<details>
<summary>Hint</summary>

Choose a square.

</details>

[Worked solution](solutions/03D-solutions.md#p1)

**P2.** Prove $x+1/x\ge2$ for $x>0$.

<details>
<summary>Hint</summary>

Clear the positive denominator.

</details>

[Worked solution](solutions/03D-solutions.md#p2)

**P3.** Sum the first n odd numbers by cancellation.

<details>
<summary>Hint</summary>

Subtract adjacent squares.

</details>

[Worked solution](solutions/03D-solutions.md#p3)

**P4.** Show $1+2+\cdots+100=5050$ by pairing.

<details>
<summary>Hint</summary>

Use two copies.

</details>

[Worked solution](solutions/03D-solutions.md#p4)

## Build a counterexample

**C1.** Disprove the reciprocal bound for all nonzero reals.

<details>
<summary>Hint</summary>

Use a negative input.

</details>

[Worked solution](solutions/03D-solutions.md#c1)

**C2.** Break “equal squares imply equal numbers” with unequal nonzero inputs.

<details>
<summary>Hint</summary>

Change sign.

</details>

[Worked solution](solutions/03D-solutions.md#c2)

## Repair a proof

**D1.** “Squaring always preserves an inequality.” Repair.

<details>
<summary>Hint</summary>

Control signs.

</details>

[Worked solution](solutions/03D-solutions.md#d1)

**D2.** “Pairing requires even n.” Repair.

<details>
<summary>Hint</summary>

Use a second copy.

</details>

[Worked solution](solutions/03D-solutions.md#d2)

## Transfer the idea

**T1.** Minimize $x^2-6x+14$ over the reals.

<details>
<summary>Hint</summary>

Expose a nonnegative gap.

</details>

[Worked solution](solutions/03D-solutions.md#t1)

**T2.** A network joins each pair of n stations once. Count links.

<details>
<summary>Hint</summary>

Count ordered endpoints.

</details>

[Worked solution](solutions/03D-solutions.md#t2)

[03C · Cases and counterexamples](03C-cases-and-counterexamples.md) · [Course map](00-course-map.md) · [04A · Mathematical induction](04A-mathematical-induction.md)
