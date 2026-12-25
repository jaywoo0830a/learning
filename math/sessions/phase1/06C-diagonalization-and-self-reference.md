# 06C — Diagonalization and self reference

**Phase 1 · Formal systems and their limits · Seminar · 110 min**

[06B · Semantics and models](06B-semantics-and-models.md) · [Course map](00-course-map.md) · [06D · Gödel and the limits of proof](06D-godel-and-the-limits-of-proof.md)

> How can feeding a description back into a rule defeat a universal predictor?

## 1. Return to the missing row

Let row i encode a yes or no answer for each column j. A proposed master list of all binary sequences fails because the sequence $d(i)=1-r_i(i)$ differs from row i in its own column. Assuming $d=r_k$ gives $d(k)=1-d(k)$, impossible for a bit.

**A finite check.** If the first three rows start 100, 011 and 110, their diagonal reads 110. The new prefix 001 disagrees with each row at the designated position. This finite calculation alone rules out only those three rows.

![Three selected diagonal entries determine a complementary row]({{graph:p1-06c-1}})

## 2. Distinguish recognition from decision

A decision procedure must stop with a correct yes or no on every allowed input. A recognizer for yes instances must eventually accept each yes instance and never accept a no instance. It may run indefinitely on a no instance.

**Proof search.** If proof certificates are effectively checkable finite strings over a finite alphabet, enumerate by length, checking each. A proof of a given sentence will eventually appear if one exists. Its absence at a finite time usually tells us little.

**Two searches.** If both a property and its complement have recognizers, alternate one step of each. Exactly one side must eventually accept. This produces a decision.

## 3. Reverse the prediction

Assume an algorithm H always decides whether a program with description p halts on input x. Programs may receive descriptions as data. Define D on valid descriptions p by asking $H(p,p)$. If H predicts halting, D runs forever. Otherwise D stops immediately.

![Both possible predictions about the diagonal program lead to the opposite behavior]({{graph:p1-06c-2}})

Let d describe D. **Prediction one.** If $H(d,d)$ says halt, then D on d runs forever. **Prediction two.** If it says run forever, D on d stops. Either prediction contradicts the promised specification. Thus no total correct predictor exists for all programs and inputs.

**Scope.** A particular program containing just a return instruction clearly halts. The theorem excludes one uniform decision procedure covering every pair. The diagonal argument here concerns computations. In 06D the question becomes whether a formal system can prove a sentence about proof codes.

## Read the claim

**R1.** What is a diagonal entry of table r?

<details>
<summary>Hint</summary>

Use the same index twice.

</details>

[Worked solution](solutions/06C-solutions.md#r1)

**R2.** What must a decider do on no instances?

<details>
<summary>Hint</summary>

Include termination.

</details>

[Worked solution](solutions/06C-solutions.md#r2)

**R3.** What may a recognizer do on a no instance?

<details>
<summary>Hint</summary>

Exclude acceptance.

</details>

[Worked solution](solutions/06C-solutions.md#r3)

## Check the reasoning

**V1.** Flip diagonal 1,0,1,1.

<details>
<summary>Hint</summary>

Complement each bit.

</details>

[Worked solution](solutions/06C-solutions.md#v1)

**V2.** Does a finite failed search imply nonexistence in an unbounded list?

<details>
<summary>Hint</summary>

Consider a later entry.

</details>

[Worked solution](solutions/06C-solutions.md#v2)

**V3.** Can a program receive its own description as ordinary data?

<details>
<summary>Hint</summary>

Separate code and input.

</details>

[Worked solution](solutions/06C-solutions.md#v3)

## Construct an argument

**P1.** Given rows 000,101,011 construct a differing word.

<details>
<summary>Hint</summary>

Read positions one through three.

</details>

[Worked solution](solutions/06C-solutions.md#p1)

**P2.** Explain why finite binary programs form a countable collection.

<details>
<summary>Hint</summary>

Order descriptions.

</details>

[Worked solution](solutions/06C-solutions.md#p2)

**P3.** Give a recognizer for halting pairs.

<details>
<summary>Hint</summary>

Simulate the computation.

</details>

[Worked solution](solutions/06C-solutions.md#p3)

**P4.** Show two complementary recognizers give a decider.

<details>
<summary>Hint</summary>

Share time fairly.

</details>

[Worked solution](solutions/06C-solutions.md#p4)

## Build a counterexample

**C1.** Refute “every program runs forever”.

<details>
<summary>Hint</summary>

Use a trivial command.

</details>

[Worked solution](solutions/06C-solutions.md#c1)

**C2.** Refute “a finite diagonal excludes every binary word”.

<details>
<summary>Hint</summary>

Add a missing row.

</details>

[Worked solution](solutions/06C-solutions.md#c2)

## Repair a proof

**D1.** “Run the yes recognizer to completion before trying no.” Repair.

<details>
<summary>Hint</summary>

Avoid starvation.

</details>

[Worked solution](solutions/06C-solutions.md#d1)

**D2.** “The prediction was wrong once so every prediction is wrong.” Repair.

<details>
<summary>Hint</summary>

Track the quantifiers.

</details>

[Worked solution](solutions/06C-solutions.md#d2)

## Transfer the idea

**T1.** Can a simulator decide whether a program halts within 100 steps?

<details>
<summary>Hint</summary>

Bound the experiment.

</details>

[Worked solution](solutions/06C-solutions.md#t1)

**T2.** Why does a time limit on proof search change the question?

<details>
<summary>Hint</summary>

Specify the new task.

</details>

[Worked solution](solutions/06C-solutions.md#t2)

[06B · Semantics and models](06B-semantics-and-models.md) · [Course map](00-course-map.md) · [06D · Gödel and the limits of proof](06D-godel-and-the-limits-of-proof.md)
