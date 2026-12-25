# 02D — Existence and uniqueness

**Phase 1 · Quantifiers and definitions · Core · 90 min**

[02C · Definitions and mathematical objects](02C-definitions-and-mathematical-objects.md) · [Course map](00-course-map.md) · [03A · Direct and contrapositive proof](03A-direct-and-contrapositive-proof.md)

> How do we know a description names exactly one object?

## 1. Two independent obligations

Write $\exists!x\,P(x)$ when exactly one object qualifies. First produce $a$ satisfying $P(a)$. Then show any $b$ satisfying $P(b)$ equals $a$. Equivalently prove existence and show any two candidates coincide.

**A linear calibration.** For $3x+1=10$, $x=3$ works. If $u,v$ both work, subtracting gives $3(u-v)=0$ and hence $u=v$. The second argument alone did not produce a solution.

![A horizontal target meets a line once and a parabola twice]({{graph:p1-02d-1}})

**A square sensor.** $x^2=4$ has two real solutions. Restrict to $x\ge0$ and only 2 remains. At target $-1$ there is no real solution. A uniqueness argument comparing hypothetical roots could still hold vacuously there.

## 2. Prove existence without naming the object

**A collision.** Choose four integers. Dividing each by 3 leaves one of three remainders. If no two shared a remainder, there would be room for only three integers. Some pair has difference divisible by 3. The proof guarantees a pair before the data arrive.

**Find it.** With $7,11,13,18$ the remainders are $1,2,1,0$. Taking 7 and 13 gives difference 6. A construction adds specific information.

![Four inputs share three remainder classes and one class supplies a pair]({{graph:p1-02d-2}})

## 3. Decide which condition failed

**A fixed point.** Solve $ax+b=x$. For $a\ne1$ the candidate $b/(1-a)$ works and division by a nonzero number makes it forced. For $a=1$ every input works when $b=0$ and none works otherwise.

**An optimization check.** A minimum value is unique because two minimum values each bound the other. Minimizing inputs can differ. For $(x^2-1)^2$ the unique minimum value 0 occurs at both $-1$ and 1.

## Read the claim

**R1.** Read $\exists!x$.

<details>
<summary>Hint</summary>

Count witnesses.

</details>

[Worked solution](solutions/02D-solutions.md#r1)

**R2.** Write “at most one” for P.

<details>
<summary>Hint</summary>

Compare any two.

</details>

[Worked solution](solutions/02D-solutions.md#r2)

**R3.** What extra claim upgrades at most one to exactly one?

<details>
<summary>Hint</summary>

Supply a candidate.

</details>

[Worked solution](solutions/02D-solutions.md#r3)

## Check the reasoning

**V1.** Count real roots of $x^2=0$.

<details>
<summary>Hint</summary>

Factor.

</details>

[Worked solution](solutions/02D-solutions.md#v1)

**V2.** Count real roots of $x^2+1=0$.

<details>
<summary>Hint</summary>

Use a lower bound.

</details>

[Worked solution](solutions/02D-solutions.md#v2)

**V3.** Does $x=x$ have a unique integer solution?

<details>
<summary>Hint</summary>

Try two integers.

</details>

[Worked solution](solutions/02D-solutions.md#v3)

## Construct an argument

**P1.** Prove $2x-7=1$ has exactly one real solution.

<details>
<summary>Hint</summary>

Find and force.

</details>

[Worked solution](solutions/02D-solutions.md#p1)

**P2.** Prove a set has at most one maximum.

<details>
<summary>Hint</summary>

Compare candidates.

</details>

[Worked solution](solutions/02D-solutions.md#p2)

**P3.** Show three integers contain two of the same parity.

<details>
<summary>Hint</summary>

Count classes.

</details>

[Worked solution](solutions/02D-solutions.md#p3)

**P4.** Give a constructive witness for a rational between real numbers 1 and 2.

<details>
<summary>Hint</summary>

Use a midpoint.

</details>

[Worked solution](solutions/02D-solutions.md#p4)

## Build a counterexample

**C1.** Refute “at most one implies existence”.

<details>
<summary>Hint</summary>

Use an impossible predicate.

</details>

[Worked solution](solutions/02D-solutions.md#c1)

**C2.** Refute “a unique minimum value forces one input”.

<details>
<summary>Hint</summary>

Square a quantity with two zeros.

</details>

[Worked solution](solutions/02D-solutions.md#c2)

## Repair a proof

**D1.** “I found 3, so it is unique.” Repair for $x^2=9$.

<details>
<summary>Hint</summary>

Look across zero.

</details>

[Worked solution](solutions/02D-solutions.md#d1)

**D2.** Fix division by $1-a$ in a fixed point proof.

<details>
<summary>Hint</summary>

Separate the zero divisor.

</details>

[Worked solution](solutions/02D-solutions.md#d2)

## Transfer the idea

**T1.** Can a device with output $|x|$ recover the input from 5?

<details>
<summary>Hint</summary>

List preimages.

</details>

[Worked solution](solutions/02D-solutions.md#t1)

**T2.** A reservoir updates by $x\mapsto0.8x+6$. Find the unique steady volume.

<details>
<summary>Hint</summary>

Set output equal to input.

</details>

[Worked solution](solutions/02D-solutions.md#t2)

[02C · Definitions and mathematical objects](02C-definitions-and-mathematical-objects.md) · [Course map](00-course-map.md) · [03A · Direct and contrapositive proof](03A-direct-and-contrapositive-proof.md)
