# 05D — Infinity and cardinality · Worked solutions

[Return to the chapter](../05D-infinity-and-cardinality.md)

## Read the claim

### R1

> Define countably infinite.

**Approach** · Name a comparison set.

There is a bijection with the natural numbers.

### R2

> What is the index of $-4$ in our integer list?

**Approach** · Use even indices.

$2\cdot4=8$.

### R3

> Why skip nonreduced fractions?

**Approach** · Compare 1/2 and 2/4.

They represent the same rational. Skipping removes duplicates.

## Check the reasoning

### V1

> Which layer contains $3/5$ in the positive pair scan?

**Approach** · Add coordinates.

The sum is eight.

### V2

> How many positive pairs have sum 6?

**Approach** · Choose p.

p ranges from 1 to 5, giving five choices.

### V3

> Flip the diagonal bits 0,1,1,0.

**Approach** · Subtract each from one.

The new prefix is 1,0,0,1.

## Construct an argument

### P1

> Pair naturals with positive odd integers.

**Approach** · Scale and shift.

$n\mapsto2n+1$ has inverse $(m-1)/2$ on positive odds.

### P2

> List all pairs of naturals systematically.

**Approach** · Use finite layers from zero.

For each sum s list $(j,s-j)$ for $0\le j\le s$. Every pair appears once by its sum and first entry.

### P3

> Prove finite binary words of length n number $2^n$.

**Approach** · Append a final bit.

The empty word gives one at zero. Appending either bit doubles the count at every step.

### P4

> Prove the set of subsets of the naturals is uncountable.

**Approach** · Record membership bits.

Each subset gives one infinite binary sequence and each sequence determines its set of ones. The diagonal proof rules out enumeration.

## Build a counterexample

### C1

> Disprove “every proper subset has smaller cardinality”.

**Approach** · Pair adjacent natural numbers.

$n\mapsto n+1$ bijects the naturals with the positive integers.

### C2

> Refute “a table can be enumerated by finishing infinite row zero first”.

**Approach** · Ask when row one starts.

The entry $(1,0)$ would never receive a finite index.

## Repair a proof

### D1

> “Changing the first digit defeats every row.” Repair.

**Approach** · Assign one position per row.

Change digit n of row n. A first-digit change alone can miss rows with a different first digit.

### D2

> “Every real has a unique decimal expansion.” Repair.

**Approach** · Recall recurring nines.

$0.999\ldots=1$. Exclude tails of nines or use the restricted digits above.

## Transfer the idea

### T1

> Can finite text files encode every infinite binary stream exactly?

**Approach** · Compare cardinalities.

Files over a finite alphabet are countable by length. The streams are uncountable, so some stream has no file.

### T2

> Can every subset of a finite sensor set S be named by one sensor?

**Approach** · Compare sizes.

For $n$ sensors there are $2^n>n$ subsets by the power set argument. A map from sensors misses a subset.
