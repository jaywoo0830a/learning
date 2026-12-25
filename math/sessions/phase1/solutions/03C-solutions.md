# 03C — Cases and counterexamples · Worked solutions

[Return to the chapter](../03C-cases-and-counterexamples.md)

## Read the claim

### R1

> What makes a split exhaustive?

**Approach** · Look for leftovers.

Each allowed input belongs to at least one branch.

### R2

> Negate $a<b\Rightarrow f(a)<f(b)$.

**Approach** · Break only the output test.

$a<b$ and $f(a)\ge f(b)$.

### R3

> Where should $|x+4|$ change formula?

**Approach** · Find the zero.

At $x=-4$ the inside changes sign.

## Check the reasoning

### V1

> Do $x<1$ and $x>1$ cover the reals?

**Approach** · Test equality.

They omit 1.

### V2

> Do $x\le1$ and $x\ge0$ cover the reals?

**Approach** · Inspect the overlap.

Yes. They overlap on $[0,1]$ without leaving a gap.

### V3

> Solve $|x|=0$.

**Approach** · Join both branches.

Both force zero and zero works.

## Construct an argument

### P1

> Prove $|x|^2=x^2$.

**Approach** · Split by sign.

For nonnegative x square x. For negative x square $-x$, again obtaining $x^2$.

### P2

> Show $n(n+1)$ is even.

**Approach** · Split by parity.

If n is even use n. Otherwise $n+1$ is even. Either gives an even product.

### P3

> Solve $|2x-1|=5$.

**Approach** · Allow either sign.

$2x-1=5$ gives 3 and $2x-1=-5$ gives $-2$. Both check.

### P4

> Show $x^2\ge x$ outside $(0,1)$.

**Approach** · Factor the difference.

For $x\le0$ both factors of $x(x-1)$ are nonpositive. For $x\ge1$ both are nonnegative.

## Build a counterexample

### C1

> Refute $|a+b|=|a|+|b|$ universally.

**Approach** · Choose cancellation.

At $1,-1$ the sides are 0 and 2.

### C2

> Refute “every bounded nonempty set has a greatest member”.

**Approach** · Open a boundary.

$(0,1)$ is bounded and every member x loses to $(1+x)/2$.

## Repair a proof

### D1

> “Checking positive x covers all nonzero x.” Repair.

**Approach** · Add a branch.

Prove the negative case too or justify symmetry under sign reversal.

### D2

> “An example with $a=b$ disproves a claim assuming $a<b$.” Repair.

**Approach** · Keep the premise true.

Use $a=-2,b=-1$ for the increasing-square claim. Equality violates the premise.

## Transfer the idea

### T1

> A sensor returns distance to 4. Which inputs produce 2?

**Approach** · Go in both directions.

$|x-4|=2$ gives 2 and 6.

### T2

> A capacity policy covers less than 10 and greater than 10. Repair it without overlap.

**Approach** · Assign the boundary once.

Use $x<10$ and $x\ge10$. Exactly one applies.
