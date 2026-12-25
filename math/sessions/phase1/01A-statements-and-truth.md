# 01A — Statements and truth

**Phase 1 · Logic and arguments · Core · 90 min**

[Course map](00-course-map.md) · [01B · Implication and equivalence](01B-implication-and-equivalence.md)

> Can a sentence be a statement before we know its answer?

## 1. A reading, a question and a rule

A logger reports 18 degrees. “The reading is below 20” has a truth value. “Is the room comfortable?” asks a question. “Close the window” requests an action. A **proposition** makes a claim that is true or false under a fixed interpretation. Knowing which value it has is a separate matter.

**An unopened file.** “The file contains exactly 300 rows” is already a proposition if the file and counting rule are fixed. Opening it changes our knowledge.

**A missing input.** $P(x)$ meaning $x<20$ is a predicate. Substituting 18 makes it true. Substituting 20 makes it false. Mark the strict boundary before testing a reading.

![Readings below twenty pass while a reading exactly at twenty fails the strict test]({{graph:p1-01a-1}})

## 2. Two switches, four possible records

Let $A$ mean the sensor is powered and $B$ mean its clock is synchronized. Negation $\neg A$ reverses the truth value. Conjunction $A\land B$ requires both. Inclusive disjunction $A\lor B$ accepts either or both.

| A | B | Both | Either | Exactly one |

|---|---|---|---|---|

| T | T | T | T | F |

| T | F | F | T | T |

| F | T | F | T | T |

| F | F | F | F | F |

**A recording rule.** Require both signals to record data. **A diagnostic rule.** Allow inspection if either is active. With both active, the two rules agree. Requiring exactly one would reject that row.

The following grids call the switches P and Q. Read P by row and Q by column.

![Two truth grids compare conjunction with inclusive disjunction]({{graph:p1-01a-2}})

## 3. Choose a unit before testing a statement

**A conversion.** “18 is less than 20” is true. “18 degrees Celsius is colder than 20 degrees Fahrenheit” is false since 18 Celsius equals 64.4 Fahrenheit. Numerical comparisons need a shared scale.

**A boundary check.** A device that rejects $x>20$ accepts $x=20$. A device that accepts only $x<20$ rejects it. A single measurement can reveal a difference between two specifications.

## Read the claim

**R1.** Is “measure again” a proposition?

<details>
<summary>Hint</summary>

Look for an assertion.

</details>

[Worked solution](solutions/01A-solutions.md#r1)

**R2.** Classify $n+1=5$ with $n$ unspecified.

<details>
<summary>Hint</summary>

Identify the missing input.

</details>

[Worked solution](solutions/01A-solutions.md#r2)

**R3.** Translate “neither A nor B”.

<details>
<summary>Hint</summary>

Exclude each separately.

</details>

[Worked solution](solutions/01A-solutions.md#r3)

## Check the reasoning

**V1.** Evaluate $A\lor\neg B$ for F,T.

<details>
<summary>Hint</summary>

Negate first.

</details>

[Worked solution](solutions/01A-solutions.md#v1)

**V2.** How many input rows for three independent switches?

<details>
<summary>Hint</summary>

Double the count per switch.

</details>

[Worked solution](solutions/01A-solutions.md#v2)

**V3.** Do both and exactly one agree at F,F?

<details>
<summary>Hint</summary>

Count active signals.

</details>

[Worked solution](solutions/01A-solutions.md#v3)

## Construct an argument

**P1.** Give a predicate true at 3 and false at 4.

<details>
<summary>Hint</summary>

Put a boundary between them.

</details>

[Worked solution](solutions/01A-solutions.md#p1)

**P2.** Write exactly one using the three connectors.

<details>
<summary>Hint</summary>

Require at least one and exclude two.

</details>

[Worked solution](solutions/01A-solutions.md#p2)

**P3.** Express at least two of A,B,C.

<details>
<summary>Hint</summary>

List pairs.

</details>

[Worked solution](solutions/01A-solutions.md#p3)

**P4.** Explain why $A\land\neg A$ always fails.

<details>
<summary>Hint</summary>

Split on A.

</details>

[Worked solution](solutions/01A-solutions.md#p4)

## Build a counterexample

**C1.** Refute “either implies exactly one”.

<details>
<summary>Hint</summary>

Try two successes.

</details>

[Worked solution](solutions/01A-solutions.md#c1)

**C2.** Refute “unknown means false”.

<details>
<summary>Hint</summary>

Hide a true record.

</details>

[Worked solution](solutions/01A-solutions.md#c2)

## Repair a proof

**D1.** Repair “$x>2$ is true because 3 works”.

<details>
<summary>Hint</summary>

Specify the input.

</details>

[Worked solution](solutions/01A-solutions.md#d1)

**D2.** A table lists TT,TF,FT,TF. Fix it.

<details>
<summary>Hint</summary>

Find the repetition.

</details>

[Worked solution](solutions/01A-solutions.md#d2)

## Transfer the idea

**T1.** Write the test for a temperature in $[2,8)$.

<details>
<summary>Hint</summary>

Read the endpoints.

</details>

[Worked solution](solutions/01A-solutions.md#t1)

**T2.** Two backups suffice individually. Model availability.

<details>
<summary>Hint</summary>

Check simultaneous operation.

</details>

[Worked solution](solutions/01A-solutions.md#t2)

[Course map](00-course-map.md) · [01B · Implication and equivalence](01B-implication-and-equivalence.md)
