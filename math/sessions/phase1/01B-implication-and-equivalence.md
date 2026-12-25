# 01B — Implication and equivalence

**Phase 1 · Logic and arguments · Core · 90 min**

[01A · Statements and truth](01A-statements-and-truth.md) · [Course map](00-course-map.md) · [01C · Logical structure](01C-logical-structure.md)

> What single observation breaks a guarantee?

## 1. Test the promise

A machine promises that every sealed package has a label. Put $P=$ sealed and $Q=$ labelled. The promise $P\Rightarrow Q$ fails precisely at $P\land\neg Q$. It gives no instruction about open packages. In classical logic a false antecedent makes an implication true, called vacuous truth.

| P | Q | Forward | Converse | Both directions |

|---|---|---|---|---|

| T | T | T | T | T |

| T | F | F | T | F |

| F | T | T | F | F |

| F | F | T | T | T |

![The forward promise and its converse fail in different cells]({{graph:p1-01b-1}})

**Read both ways.** Sealing is sufficient for a label. A label is necessary for sealing under this policy. “P only if Q” puts Q after the arrow. “P if Q” puts Q before it.

## 2. Reverse carefully

**Multiples.** If $6\mid n$, write $n=6k=3(2k)$. Thus $3\mid n$. The converse fails at 9. The inverse $\neg P\Rightarrow\neg Q$ also fails there.

**Contrapositive.** If 3 does not divide $n$, neither can 6. The contrapositive $\neg Q\Rightarrow\neg P$ fails exactly when $\neg Q$ and $P$ hold. Those are precisely the original failure conditions.

![Multiples of six among multiples of three and a reverse implication broken at nine]({{graph:p1-01b-2}})

## 3. Budget for two proofs

**A reversible rule.** For real $x$, $x^2=0\Leftrightarrow x=0$. Forward, a nonzero real has a nonzero square. Backward, substitute zero. The symbol $\Leftrightarrow$ joins two implications.

**An irreversible step.** $x=3$ gives $x^2=9$. Returning from 9 permits $-3$ too. **Repair.** On $x\ge0$ the two conditions are equivalent. This is why candidate roots in algebra must be checked.

## Read the claim

**R1.** Translate “admit only if registered”.

<details>
<summary>Hint</summary>

Identify the requirement.

</details>

[Worked solution](solutions/01B-solutions.md#r1)

**R2.** Translate “admit if registered”.

<details>
<summary>Hint</summary>

Find the trigger.

</details>

[Worked solution](solutions/01B-solutions.md#r2)

**R3.** Name the necessary condition in $P\Rightarrow Q$.

<details>
<summary>Hint</summary>

Start from P.

</details>

[Worked solution](solutions/01B-solutions.md#r3)

## Check the reasoning

**V1.** Evaluate F implies F.

<details>
<summary>Hint</summary>

Look for T,F.

</details>

[Worked solution](solutions/01B-solutions.md#v1)

**V2.** Is $4\mid n$ sufficient for $2\mid n$?

<details>
<summary>Hint</summary>

Factor four.

</details>

[Worked solution](solutions/01B-solutions.md#v2)

**V3.** Is positivity necessary for a positive square?

<details>
<summary>Hint</summary>

Test a negative.

</details>

[Worked solution](solutions/01B-solutions.md#v3)

## Construct an argument

**P1.** Give the contrapositive of “rain implies wet”.

<details>
<summary>Hint</summary>

Reverse and negate.

</details>

[Worked solution](solutions/01B-solutions.md#p1)

**P2.** Give the inverse of $x>3\Rightarrow x>1$.

<details>
<summary>Hint</summary>

Negate each in place.

</details>

[Worked solution](solutions/01B-solutions.md#p2)

**P3.** Prove $5x=10\Leftrightarrow x=2$ over the reals.

<details>
<summary>Hint</summary>

Use a nonzero divisor.

</details>

[Worked solution](solutions/01B-solutions.md#p3)

**P4.** Prove $x^2=1$ iff $x=1$ or $x=-1$.

<details>
<summary>Hint</summary>

Factor a difference.

</details>

[Worked solution](solutions/01B-solutions.md#p4)

## Build a counterexample

**C1.** Break the converse of “square implies rectangle”.

<details>
<summary>Hint</summary>

Change side lengths.

</details>

[Worked solution](solutions/01B-solutions.md#c1)

**C2.** Break $a^2=b^2\Rightarrow a=b$.

<details>
<summary>Hint</summary>

Use opposite signs.

</details>

[Worked solution](solutions/01B-solutions.md#c2)

## Repair a proof

**D1.** “Only members enter, so every member enters.” Repair.

<details>
<summary>Hint</summary>

Track who must qualify.

</details>

[Worked solution](solutions/01B-solutions.md#d1)

**D2.** “A false premise makes the implication false.” Repair.

<details>
<summary>Hint</summary>

Inspect the table.

</details>

[Worked solution](solutions/01B-solutions.md#d2)

## Transfer the idea

**T1.** A function has an inverse on its codomain. Can two inputs share an output?

<details>
<summary>Hint</summary>

Apply the inverse.

</details>

[Worked solution](solutions/01B-solutions.md#t1)

**T2.** If a valid reading is positive, what follows from zero?

<details>
<summary>Hint</summary>

Use the contrapositive.

</details>

[Worked solution](solutions/01B-solutions.md#t2)

[01A · Statements and truth](01A-statements-and-truth.md) · [Course map](00-course-map.md) · [01C · Logical structure](01C-logical-structure.md)
