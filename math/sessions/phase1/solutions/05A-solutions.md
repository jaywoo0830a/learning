# 05A — Sets and operations · Worked solutions

[Return to the chapter](../05A-sets-and-operations.md)

## Read the claim

### R1

> Read $x\in A$.

**Approach** · Identify the object.

The object x belongs to A.

### R2

> Define $A\subseteq B$.

**Approach** · Use one universal.

Every element of A belongs to B.

### R3

> What must be specified for a complement?

**Approach** · Ask what lies outside.

A universe U fixes the allowed outside elements.

## Check the reasoning

### V1

> Find $B\setminus A$ in the opening data.

**Approach** · Exclude the common entries.

Only 5 remains.

### V2

> Is $\varnothing\subseteq A$ always true?

**Approach** · Search for a violating member.

Yes. The empty set supplies none.

### V3

> Count subsets of a three-element set.

**Approach** · Choose three bits.

$2^3=8$ subsets.

## Construct an argument

### P1

> Prove $A\cap B\subseteq A$.

**Approach** · Unpack intersection.

Any member of the intersection lies in both sets and thus in A.

### P2

> Prove $A\cup(A\cap B)=A$.

**Approach** · Prove both inclusions.

Each branch lies in A. Conversely every member of A qualifies via the first branch.

### P3

> Show $A\setminus B=A\cap B^c$.

**Approach** · Test a member.

Being in A and outside B is exactly being in A and in the complement of B.

### P4

> List $\{a,b\}\times\{1,2\}$.

**Approach** · Keep coordinate order.

The four pairs are $(a,1),(a,2),(b,1),(b,2)$.

## Build a counterexample

### C1

> Refute $A\cup B=A\cap B$ in general.

**Approach** · Choose disjoint singletons.

For $\{1\},\{2\}$ the union contains both and the intersection is empty.

### C2

> Refute “every subset is an element”.

**Approach** · Use a set of numbers.

$\{2\}$ is a subset of $\{2,4\}$ but its elements are numbers, not the singleton.

## Repair a proof

### D1

> “An empty set has no subsets.” Repair.

**Approach** · Consider itself.

Its only subset is the empty set. Its power set has one element.

### D2

> “Union sizes always add.” Repair for finite sets.

**Approach** · Track overlap.

Subtract the intersection size once because those elements were counted twice.

## Transfer the idea

### T1

> Of 40 students, 22 study art, 19 music and 8 both. How many study neither?

**Approach** · Compute the union first.

$22+19-8=33$ study at least one, leaving seven.

### T2

> A camera has four lenses and three filters. Count one-lens one-filter settings.

**Approach** · Use a product.

Each lens pairs with three filters, yielding twelve settings.
