# 03C — Cases and counterexamples

**Phase 1 · Designing proofs · Core · 90 min**

[03B · Contradiction and impossibility](03B-contradiction-and-impossibility.md) · [Course map](00-course-map.md) · [03D · Discovery and proof design](03D-discovery-and-proof-design.md)

> How can a single example change the statement we should prove?

## 1. Cover the domain

For real x, prove $|x|\ge x$. If $x\ge0$, equality holds. If $x<0$, then $|x|=-x>0>x$. These branches cover every real. Cases may overlap provided they are exhaustive.

**An equality boundary.** To solve $|x-2|=3$, split at 2. The upper branch gives 5. The lower gives $-1$. Check both against their branch and the original equation.

![The absolute value graph compared with the line and two solutions to a shifted distance equation]({{graph:p1-03c-1}})

## 2. Design an adversary

**Claim.** $a<b$ implies $a^2<b^2$. Factor $b^2-a^2=(b-a)(b+a)$. The first factor is positive. To break the conclusion force the second nonpositive. Choose $a=-3,b=1$. The correct strict comparison for $a<b$ requires $a+b>0$.

**Boundary.** With $a=-1,b=1$ the squares tie. Changing the conclusion to a weak inequality still leaves the first counterexample.

![Increasing inputs on opposite sides of zero can reverse or preserve square order]({{graph:p1-03c-2}})

## 3. Test the necessity of assumptions

**A maximum.** On $[0,1]$ the function $f(x)=x$ reaches 1. Remove the endpoint and any $x<1$ loses to $(x+1)/2$. On $[0,\infty)$ the same function grows without bound.

**Keep the interval but change the function.** Set $g(0)=0$ and $g(x)=1/x$ for $0<x\le1$. The values $g(1/n)=n$ grow without bound. These tests motivate the closed, bounded interval and continuity hypotheses of the extreme value theorem in 13C. Particular functions can still have maxima without those hypotheses.

## 4. Proof debugging lab · Can one equal two?

Let $a=b=1$. Audit these steps before reading on.

| Line | Claim | Operation |

|---|---|---|

| 1 | $a^2=ab$ | Multiply by a |

| 2 | $a^2-b^2=ab-b^2$ | Subtract the same square |

| 3 | $(a-b)(a+b)=b(a-b)$ | Factor |

| 4 | $a+b=b$ | Cancel the common factor |

| 5 | $2=1$ | Substitute |

**First failed step.** At line 3 both sides are zero. The move to line 4 divides by $a-b=0$. A valid general rule from $cu=cv$ is $c=0$ or $u=v$. Here only the first branch applies. Write the nonzero condition next to every cancellation in 07A.

## Read the claim

**R1.** What makes a split exhaustive?

<details>
<summary>Hint</summary>

Look for leftovers.

</details>

[Worked solution](solutions/03C-solutions.md#r1)

**R2.** Negate $a<b\Rightarrow f(a)<f(b)$.

<details>
<summary>Hint</summary>

Break only the output test.

</details>

[Worked solution](solutions/03C-solutions.md#r2)

**R3.** Where should $|x+4|$ change formula?

<details>
<summary>Hint</summary>

Find the zero.

</details>

[Worked solution](solutions/03C-solutions.md#r3)

## Check the reasoning

**V1.** Do $x<1$ and $x>1$ cover the reals?

<details>
<summary>Hint</summary>

Test equality.

</details>

[Worked solution](solutions/03C-solutions.md#v1)

**V2.** Do $x\le1$ and $x\ge0$ cover the reals?

<details>
<summary>Hint</summary>

Inspect the overlap.

</details>

[Worked solution](solutions/03C-solutions.md#v2)

**V3.** Solve $|x|=0$.

<details>
<summary>Hint</summary>

Join both branches.

</details>

[Worked solution](solutions/03C-solutions.md#v3)

## Construct an argument

**P1.** Prove $|x|^2=x^2$.

<details>
<summary>Hint</summary>

Split by sign.

</details>

[Worked solution](solutions/03C-solutions.md#p1)

**P2.** Show $n(n+1)$ is even.

<details>
<summary>Hint</summary>

Split by parity.

</details>

[Worked solution](solutions/03C-solutions.md#p2)

**P3.** Solve $|2x-1|=5$.

<details>
<summary>Hint</summary>

Allow either sign.

</details>

[Worked solution](solutions/03C-solutions.md#p3)

**P4.** Show $x^2\ge x$ outside $(0,1)$.

<details>
<summary>Hint</summary>

Factor the difference.

</details>

[Worked solution](solutions/03C-solutions.md#p4)

## Build a counterexample

**C1.** Refute $|a+b|=|a|+|b|$ universally.

<details>
<summary>Hint</summary>

Choose cancellation.

</details>

[Worked solution](solutions/03C-solutions.md#c1)

**C2.** Refute “every bounded nonempty set has a greatest member”.

<details>
<summary>Hint</summary>

Open a boundary.

</details>

[Worked solution](solutions/03C-solutions.md#c2)

## Repair a proof

**D1.** “Checking positive x covers all nonzero x.” Repair.

<details>
<summary>Hint</summary>

Add a branch.

</details>

[Worked solution](solutions/03C-solutions.md#d1)

**D2.** “An example with $a=b$ disproves a claim assuming $a<b$.” Repair.

<details>
<summary>Hint</summary>

Keep the premise true.

</details>

[Worked solution](solutions/03C-solutions.md#d2)

## Transfer the idea

**T1.** A sensor returns distance to 4. Which inputs produce 2?

<details>
<summary>Hint</summary>

Go in both directions.

</details>

[Worked solution](solutions/03C-solutions.md#t1)

**T2.** A capacity policy covers less than 10 and greater than 10. Repair it without overlap.

<details>
<summary>Hint</summary>

Assign the boundary once.

</details>

[Worked solution](solutions/03C-solutions.md#t2)

[03B · Contradiction and impossibility](03B-contradiction-and-impossibility.md) · [Course map](00-course-map.md) · [03D · Discovery and proof design](03D-discovery-and-proof-design.md)
