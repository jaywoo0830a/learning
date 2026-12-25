# 06C — Diagonalization and self reference · Worked solutions

[Return to the chapter](../06C-diagonalization-and-self-reference.md)

## Read the claim

### R1

> What is a diagonal entry of table r?

**Approach** · Use the same index twice.

It is $r_i(i)$ in row i.

### R2

> What must a decider do on no instances?

**Approach** · Include termination.

It must halt and answer no correctly.

### R3

> What may a recognizer do on a no instance?

**Approach** · Exclude acceptance.

It may reject or continue forever.

## Check the reasoning

### V1

> Flip diagonal 1,0,1,1.

**Approach** · Complement each bit.

The result is 0,1,0,0.

### V2

> Does a finite failed search imply nonexistence in an unbounded list?

**Approach** · Consider a later entry.

No. The desired entry may appear next.

### V3

> Can a program receive its own description as ordinary data?

**Approach** · Separate code and input.

Yes. A finite description can be copied as input to the program it describes.

## Construct an argument

### P1

> Given rows 000,101,011 construct a differing word.

**Approach** · Read positions one through three.

The diagonal is 001. Its complement 110 differs at the corresponding positions.

### P2

> Explain why finite binary programs form a countable collection.

**Approach** · Order descriptions.

List strings by length then lexicographically and keep syntactically valid programs. Each description occurs at a finite index.

### P3

> Give a recognizer for halting pairs.

**Approach** · Simulate the computation.

Run p on x and accept when it stops. Nonhalting pairs never lead to acceptance.

### P4

> Show two complementary recognizers give a decider.

**Approach** · Share time fairly.

Alternate steps. One accepts after finitely many of its own steps. Return its side as the answer.

## Build a counterexample

### C1

> Refute “every program runs forever”.

**Approach** · Use a trivial command.

A program returning zero immediately halts.

### C2

> Refute “a finite diagonal excludes every binary word”.

**Approach** · Add a missing row.

For rows 00 and 11 the flipped word 10 is absent. It can itself be appended to the finite list.

## Repair a proof

### D1

> “Run the yes recognizer to completion before trying no.” Repair.

**Approach** · Avoid starvation.

Alternate single steps so an infinite first search cannot block the second.

### D2

> “The prediction was wrong once so every prediction is wrong.” Repair.

**Approach** · Track the quantifiers.

For each claimed universal predictor the construction produces a failing input. Other inputs can be predicted correctly.

## Transfer the idea

### T1

> Can a simulator decide whether a program halts within 100 steps?

**Approach** · Bound the experiment.

Yes. Check the initial state and simulate at most 100 steps, returning no if still running.

### T2

> Why does a time limit on proof search change the question?

**Approach** · Specify the new task.

It tests discovery within the budget. A longer valid proof may exist beyond it.
