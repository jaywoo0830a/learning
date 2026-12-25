# 05C — Functions and mappings

**Phase 1 · Sets, relations and functions · Core · 90 min**

[05B · Relations and equivalence](05B-relations-and-equivalence.md) · [Course map](00-course-map.md) · [05D · Infinity and cardinality](05D-infinity-and-cardinality.md)

> What information must survive a transformation for the input to be recoverable?

## 1. Specify both ends

A function $f:A\to B$ assigns exactly one output in B to each input in A. The image $f(A)$ is the set actually reached. A function is injective if $f(x)=f(y)$ forces $x=y$, surjective if every target in B is reached, and bijective if both hold.

**Three devices.** A assigns 1,2 to a,b in a three-letter target, leaving c unused. B assigns 1,2,3 to a,a,b in a two-letter target, causing a collision. C assigns 1,2 to b,a in a two-letter target. Only C supplies a unique input for every target.

![An injection misses a target while a surjection combines two inputs]({{graph:p1-05c-1}})

## 2. Repair a square sensor

**Start.** $f:\mathbb R\to\mathbb R$ with $f(x)=x^2$ misses negative outputs and identifies opposite inputs. Changing the codomain to $[0,\infty)$ fixes coverage. Restricting the domain to $[0,\infty)$ as well fixes collisions.

**Verify both routes.** The inverse $g(y)=\sqrt y$ gives $f(g(y))=y$ for every target, and $g(f(x))=|x|=x$ for every permitted input. Extending back to negative inputs breaks the second check.

![The full parabola duplicates positive readings while its right half has a unique inverse]({{graph:p1-05c-2}})

## 3. Trace a composition

Let $f(x)=2x+1$ and $g(x)=x^2$. Then $(g\circ f)(x)=(2x+1)^2$ while $(f\circ g)(x)=2x^2+1$. At 1 these give 9 and 3.

**Preservation.** If both functions are injective, equality of final outputs first yields equality of intermediate outputs by g, then equality of inputs by f. For bijections undo g first, then f. Thus $(g\circ f)^{-1}=f^{-1}\circ g^{-1}$.

**Preimage.** Even without an inverse function, $f^{-1}(S)=\{x:f(x)\in S\}$ is defined for a target set. Under squaring the preimage of $\{4\}$ is $\{-2,2\}$ on the full line.

## Read the claim

**R1.** What is a codomain?

<details>
<summary>Hint</summary>

Read the arrow.

</details>

[Worked solution](solutions/05C-solutions.md#r1)

**R2.** Write surjectivity using quantifiers.

<details>
<summary>Hint</summary>

Start at an output.

</details>

[Worked solution](solutions/05C-solutions.md#r2)

**R3.** What is a collision?

<details>
<summary>Hint</summary>

Compare inputs.

</details>

[Worked solution](solutions/05C-solutions.md#r3)

## Check the reasoning

**V1.** Is $x\mapsto x+1$ onto the naturals from the naturals?

<details>
<summary>Hint</summary>

Look at zero.

</details>

[Worked solution](solutions/05C-solutions.md#v1)

**V2.** Is $x\mapsto2x$ injective on integers?

<details>
<summary>Hint</summary>

Cancel a factor.

</details>

[Worked solution](solutions/05C-solutions.md#v2)

**V3.** Does a constant function on two inputs have an inverse?

<details>
<summary>Hint</summary>

Count preimages.

</details>

[Worked solution](solutions/05C-solutions.md#v3)

## Construct an argument

**P1.** Find the inverse of $3x-2$ on the reals.

<details>
<summary>Hint</summary>

Solve for x.

</details>

[Worked solution](solutions/05C-solutions.md#p1)

**P2.** Prove a composition of surjections is surjective.

<details>
<summary>Hint</summary>

Choose preimages backward.

</details>

[Worked solution](solutions/05C-solutions.md#p2)

**P3.** Show if $g\circ f$ is injective then f is injective.

<details>
<summary>Hint</summary>

Start with equal intermediate values.

</details>

[Worked solution](solutions/05C-solutions.md#p3)

**P4.** Compute the real preimage of $[1,4]$ under squaring.

<details>
<summary>Hint</summary>

Bound the magnitude.

</details>

[Worked solution](solutions/05C-solutions.md#p4)

## Build a counterexample

**C1.** Refute “every injection is onto”.

<details>
<summary>Hint</summary>

Leave an unused target.

</details>

[Worked solution](solutions/05C-solutions.md#c1)

**C2.** Refute “functions commute under composition”.

<details>
<summary>Hint</summary>

Use a shift and doubling.

</details>

[Worked solution](solutions/05C-solutions.md#c2)

## Repair a proof

**D1.** “$\sqrt{x^2}=x$ for all reals.” Repair.

<details>
<summary>Hint</summary>

Check negative inputs.

</details>

[Worked solution](solutions/05C-solutions.md#d1)

**D2.** “A preimage requires a bijection.” Repair.

<details>
<summary>Hint</summary>

Distinguish sets from functions.

</details>

[Worked solution](solutions/05C-solutions.md#d2)

## Transfer the idea

**T1.** A projection discards the second coordinate. Can it be inverted on the plane?

<details>
<summary>Hint</summary>

Change only the discarded coordinate.

</details>

[Worked solution](solutions/05C-solutions.md#t1)

**T2.** A machine scales by 3 then adds 5. Decode an output of 17.

<details>
<summary>Hint</summary>

Undo the final step first.

</details>

[Worked solution](solutions/05C-solutions.md#t2)

[05B · Relations and equivalence](05B-relations-and-equivalence.md) · [Course map](00-course-map.md) · [05D · Infinity and cardinality](05D-infinity-and-cardinality.md)
