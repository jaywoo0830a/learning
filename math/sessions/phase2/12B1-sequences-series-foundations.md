# Session 12B1 — From individual terms to running totals

**Phase 2 · Angles, maps and sequences · 70 min**

[← 12A2](12A2-matrices-vectors.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12B2 →](12B2-sequences-series-advanced.md)

A light emits a pulse of 8 joules, then 4, then 2, then 1. What does the sixth pulse carry? How much has the detector received by then? A term and a running total answer different questions.

*Before you start* · Use powers and logarithms from [10A](10A-exponents-logarithms-core.md). In this chapter the first term is $a_1$ and the total before it is $S_0=0$.

## 1. Count the gaps before writing the exponent

A second device emits 8, 11, 14, 17 joules. The first device halves the previous term. The second adds 3. To reach term 6 from term 1 there are five updates.

| Rule | General term | Sixth pulse |
|---|---|---|
| Fixed increment $d$ | $a_n=a_1+(n-1)d$ | $8+5(3)=23$ J |
| Fixed multiplier $r$ | $a_n=a_1r^{n-1}$ | $8(1/2)^5=1/4$ J |

A constant difference suggests an arithmetic model. A constant ratio suggests a geometric model when the preceding terms are nonzero. Three observations cannot prove that either rule must persist. In an experiment, check the proposed mechanism or test another reading.

## 2. Add a finite record in two ways

The expression $\sum_{k=1}^6(8+3(k-1))$ asks for six terms including both endpoints. Reverse the list and align it with the original. Every pair totals $8+23=31$. The two lists together give $6(31)$, so one totals 93 J. In general $S_n=n(a_1+a_n)/2$ for an arithmetic record.

For the fading pulses let $S_n=8+8r+\cdots+8r^{n-1}$. Shifting the sum by one power cancels the interior.

$$
S_n-rS_n=8-8r^n,\qquad S_n=\frac{8(1-r^n)}{1-r}\quad(r\ne1).
$$

If $r=1$ all $n$ pulses have size 8, giving $8n$. At $r=1/2$ the first six deliver $16(1-2^{-6})=15.75$ J. The sixth pulse itself was only 0.25 J.

![Fading pulse sizes and the growing accumulated energy for the same six readings]({{graph:12b1-pulses}})

*Read vertically at pulse 6.* The left point is the latest contribution. The right point includes all six contributions. The vertical change between successive points on the right recovers the corresponding term on the left.

## 3. Recover individual readings from totals

Suppose the logger stores only $S_n=n^2+2n$ for $n\ge0$. Subtracting adjacent records gives

$$
a_n=S_n-S_{n-1}=n^2+2n-((n-1)^2+2(n-1))=2n+1.
$$

At $n=1$ this gives 3, equal to $S_1$. If a formula for $S_n$ is supplied only for $n\ge1$, use $a_1=S_1$ separately. For example $S_n=n+5$ for $n\ge1$ has first term 6 and later terms 1.

This pair of operations anticipates [16C1](16C1-integral-interpretation.md). Subtracting totals recovers changes. Adding changes recovers the difference between two totals. A nonzero meter baseline must be subtracted to recover the amount received.

### Three useful sums

$$
\sum_{k=1}^n k=\frac{n(n+1)}2,\quad
\sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}6,\quad
\sum_{k=1}^n k^3=\left(\frac{n(n+1)}2\right)^2.
$$

The first follows from pairing. The next chapter derives the second from a difference. For the third, set $T_k=k(k+1)/2$. Then $T_k^2-T_{k-1}^2=(T_k-T_{k-1})(T_k+T_{k-1})=k\cdot k^2$. Summing cancels all but $T_n^2$.

## 4. How much energy is still missing?

For $|r|<1$, repeated multiplication makes $r^n$ approach zero. The partial sums of a geometric signal approach $a_1/(1-r)$. The total of the fading pulses is therefore 16 J. After $n$ pulses the unreceived part is $16/2^n$ J.

To leave less than $0.1$ J, require $2^n>160$. Since $128<160<256$, eight pulses suffice and seven do not.

![Positive and alternating geometric totals converge differently, with the same absolute ratio]({{graph:12b1-alternating}})

*Compare a signed signal.* With $a_1=8$ and $r=-1/2$ the successive totals are $8,4,6,5,\ldots$ and the limit is $16/3$. Negative readings can describe signed displacement or charge transfer. Energy delivered by a sequence of positive pulses cannot alternate this way.

### A bouncing ball counts most heights twice

Drop a ball from 10 m. Every rebound reaches 60% of the previous height. The initial fall counts once. Each rebound is traversed up and down. The total idealized path length is

$$
10+2(6+3.6+\cdots)=10+\frac{12}{1-0.6}=40\ \mathrm m.
$$

Do not confuse rebound **height** ratio with speed ratio. The geometric sum uses whatever quantity the model says repeats by a fixed factor.

## 5. The same multiplier can describe growth

A balance of 100 units grows by 2% per period, with no deposits. At the end of period $n$ it is $100(1.02)^n$ because the starting balance is at time zero. If a nominal rate $r$ is split evenly into $m$ compounding periods per year, a starting amount $B_0$ becomes $B_0(1+r/m)^{mt}$ after $mt$ whole periods.

At a nominal 6% over one year, annual compounding multiplies by 1.06. Two periods give $(1.03)^2=1.0609$. The gain from the first period also participates in the second. In [13B](13B-limits-at-infinity.md) the same expression leads to continuous growth as $m$ increases.

## What we just did

Write the first and last indices before counting updates. Test differences or ratios. Name the requested quantity as a term, a partial sum, a limiting sum or the remaining tail. Expand a few terms to check how many times each event occurs.

## Basic drills

**B1.** Find term 12 of $7,11,15,\ldots$ under a constant-increment rule.

<details>
<summary>Hint</summary>

Count the gaps from term 1.

</details>

[Worked solution](solutions/12B1-solutions.md#b1)

**B2.** Find the fifth term of $81,-27,9,\ldots$ under a fixed ratio.

<details>
<summary>Hint</summary>

Keep the sign of the multiplier.

</details>

[Worked solution](solutions/12B1-solutions.md#b2)

**B3.** Expand $\sum_{k=0}^3 2^k$ and count the terms.

<details>
<summary>Hint</summary>

Both endpoints count.

</details>

[Worked solution](solutions/12B1-solutions.md#b3)

**B4.** A meter reads 47 after step 9 and 58 after step 10. Find the tenth contribution.

<details>
<summary>Hint</summary>

Subtract adjacent totals.

</details>

[Worked solution](solutions/12B1-solutions.md#b4)

## Intermediate drills

**I1.** An arithmetic sequence has $a_3=11$ and $a_8=31$. Find the first term and $S_8$.

<details>
<summary>Hint</summary>

Five steps add 20.

</details>

[Worked solution](solutions/12B1-solutions.md#i1)

**I2.** Compute $\sum_{k=2}^6 3^k$.

<details>
<summary>Hint</summary>

Factor out the first term.

</details>

[Worked solution](solutions/12B1-solutions.md#i2)

**I3.** If $S_n=3n^2+4$ for $n\ge1$, find $a_1$ and $a_n$ for $n\ge2$.

<details>
<summary>Hint</summary>

The supplied formula need not apply at zero.

</details>

[Worked solution](solutions/12B1-solutions.md#i3)

**I4.** A signal starts at 12 and has ratio $-1/3$. Find its limiting signed sum and its sum of magnitudes.

<details>
<summary>Hint</summary>

Use two different ratios.

</details>

[Worked solution](solutions/12B1-solutions.md#i4)

## Advanced drills

**A1.** Starting with 5 J and halving each time, how many pulses leave at most 0.01 J undelivered?

<details>
<summary>Hint</summary>

Compare the missing tail with the tolerance.

</details>

[Worked solution](solutions/12B1-solutions.md#a1)

**A2.** A ball dropped from 12 m travels 36 m in the idealized infinite rebound model. Find the constant rebound height ratio.

<details>
<summary>Hint</summary>

Count each rebound twice.

</details>

[Worked solution](solutions/12B1-solutions.md#a2)

**A3.** Evaluate $\sum_{k=1}^{10}(2k^2-3k+1)$.

<details>
<summary>Hint</summary>

Apply the formulas to each part.

</details>

[Worked solution](solutions/12B1-solutions.md#a3)

**A4.** A meter reads $B_n=50+4(1-2^{-n})$ from $n=0$. Find the first three increments, the eventual meter reading and the total change.

<details>
<summary>Hint</summary>

Remove the initial reading before interpreting the sum.

</details>

[Worked solution](solutions/12B1-solutions.md#a4)

## Vocabulary

- **Sequence** · an ordered list of terms indexed by integers.
- **Partial sum** · the total through a specified term.
- **Series** · an indicated sum of a sequence, interpreted through partial sums when infinite.
- **Tail** · the part of a convergent series remaining after a chosen index.

[← 12A2](12A2-matrices-vectors.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12B2 →](12B2-sequences-series-advanced.md)
