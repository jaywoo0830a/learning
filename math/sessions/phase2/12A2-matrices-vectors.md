# Session 12A2 — Vectors, projections and matrix maps

**Phase 2 · Angles, maps and sequences · 90 min**

[← 12A1](12A1-complex-numbers.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12B1 →](12B1-sequences-series-foundations.md)

A mapping robot takes one step east and ends up two screen units right and one up. A step north moves the image one right and two up. Where will the screen put a displacement of three east and one north? Can we reconstruct the original displacement from the screen alone?

*Before you start* · Use coordinates and the distance formula. [12A1](12A1-complex-numbers.md) provides a second description of planar rotation.

## 1. Two calibration steps determine an entire linear map

A displacement is a vector. From $P=(1,-2)$ to $Q=(4,-1)$ the vector is $Q-P=(3,1)$ and its length is $\sqrt{10}$. The same displacement can start anywhere. Its components say how much of each basic step to take.

Assume doubling a displacement doubles its image and adding two displacements adds their images. Then three east steps and one north step give $3(2,1)+(1,2)=(7,5)$. Store the calibration vectors as **columns**.

$$
A=\begin{pmatrix}2&1\\1&2\end{pmatrix},\qquad
A\begin{pmatrix}3\\1\end{pmatrix}
=\begin{pmatrix}2(3)+1(1)\\1(3)+2(1)\end{pmatrix}.
$$

Columns explain what each input does. Rows explain how each output is measured. A matrix with $m$ rows and $n$ columns maps an $n$-component input to an $m$-component output. To add two maps of the same shape or to multiply one by a scalar, add or scale their entries.

![A unit square and its image with the two calibration columns as edges]({{graph:12a2-columns}})

*Count the area.* The diagonal from $(0,0)$ to $(3,3)$ cuts the image into two equal triangles. Its length is $3\sqrt2$. Each of the other corners lies $1/\sqrt2$ from the line $y=x$, so the two triangles together have area $3\sqrt2\cdot 1/\sqrt2=3$. Equivalently, the signed area of the parallelogram with columns $(a,c)$ and $(b,d)$ is $ad-bc$, here $4-1=3$.

## 2. Which information survives?

Solve $2x+y=7$, $x+2y=5$. Twice the first equation minus the second gives $3x=9$, hence $x=3$, $y=1$. The same elimination with an arbitrary output $(u,v)$ gives $(x,y)=((2u-v)/3,(2v-u)/3)$.

For a general two by two matrix,

$$
A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\qquad
A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}
$$

when $ad-bc\ne0$. Multiplying in either order gives $I$, the identity with ones on the diagonal and zeros elsewhere. This check also gives Cramer's formulas $x=(du-bv)/(ad-bc)$ and $y=(av-cu)/(ad-bc)$.

If both calibration steps lead to the same point, all displacements with the same component sum have the same image. Area collapses to zero. An output off the image line has no preimage, while one on it has infinitely many. A negative determinant instead signals orientation reversal. The area factor is its absolute value.

## 3. Follow two operations in order

A quarter turn sends $(1,0)$ to $(0,1)$ and $(0,1)$ to $(-1,0)$. Its columns reproduce multiplication by $i$ from 12A1.

$$
J=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\quad
JA=\begin{pmatrix}-1&-2\\2&1\end{pmatrix},\quad
AJ=\begin{pmatrix}1&-2\\2&-1\end{pmatrix}.
$$

The first column of $JA$ is $J(2,1)=(-1,2)$. The rightmost map acts first. On the east step, reversing the order gives $(1,2)$. Applying $J$ twice gives $-I$ and four times gives $I$.

In general, $(AB)_{ij}$ is row $i$ of $A$ dotted with column $j$ of $B$. An $m$ by $n$ map after an $n$ by $p$ map gives an $m$ by $p$ map. For $z=a+bi$, the left multiplication map is $aI+bJ$. Its determinant $a^2+b^2$ agrees with the area factor of a length scaling by $|z|$.

## 4. Measure the part of a vector along a direction

A cart moves along $u=(2,1)$ while a push is $v=(3,4)$. The closest vector on that line is $cu$ with the leftover perpendicular to $u$. The dot product $v\cdot u=3(2)+4(1)=10$ measures alignment.

To see why, expand $\|v-u\|^2$ in components and compare with the cosine law in 11B. This gives $v\cdot u=\|v\|\|u\|\cos\theta$. With nonzero vectors a zero dot product means a right angle.

Solve $(v-cu)\cdot u=0$. The result is

$$
c=\frac{v\cdot u}{u\cdot u}=2,\qquad
\operatorname{proj}_u v=(4,2),\qquad v-(4,2)=(-1,2).
$$

![A perpendicular projection and the growing squared error away from the best coefficient]({{graph:12a2-shadow}})

For any $c$, $\|v-cu\|^2=5(c-2)^2+5$. The minimum distance is $\sqrt5$. Notice the three different readings. The coefficient is 2, the signed component along the unit direction is $10/\sqrt5$, and the projection vector is $(4,2)$.

## 5. Build a normal to a plane

Two edges $a=(1,0,1)$ and $b=(0,2,1)$ span a sloping panel. In three dimensions form

$$
a\times b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)=(-2,-1,2).
$$

Each edge has zero dot product with this result. The length is 3, equal to the parallelogram area $\|a\|\|b\|\sin\theta$. The triangle formed by the edges has area $3/2$. Swapping the edges reverses the normal. Parallel edges give zero and fail to specify a plane.

## What we just did

Use columns for the action of a map and rows for measurements. A determinant tests reversibility for a square map. A dot product extracts a component. A cross product gives an oriented area vector. In [12C3](12C3-coordinate-systems-optimization.md) these same operations locate nearest points.

## Basic drills

**B1.** Find the displacement and distance from $(-1,2)$ to $(2,6)$.

<details>
<summary>Hint</summary>

Subtract the starting position.

</details>

[Worked solution](solutions/12A2-solutions.md#b1)

**B2.** A map sends the east and north steps to $(1,3)$ and $(2,-1)$. Find the image of $(2,4)$.

<details>
<summary>Hint</summary>

Use a weighted sum of the columns.

</details>

[Worked solution](solutions/12A2-solutions.md#b2)

**B3.** What shape results from multiplying a 3 by 2 matrix by a 2 by 4 matrix? Can the same pair be multiplied in reverse?

<details>
<summary>Hint</summary>

Compare the inner dimensions.

</details>

[Worked solution](solutions/12A2-solutions.md#b3)

**B4.** For $u=(2,-1)$ and $v=(1,2)$ find their angle.

<details>
<summary>Hint</summary>

Compute the dot product.

</details>

[Worked solution](solutions/12A2-solutions.md#b4)

## Intermediate drills

**I1.** Find the inverse of $\begin{pmatrix}1&2\\3&5\end{pmatrix}$ and describe its area effect.

<details>
<summary>Hint</summary>

Keep the sign of the determinant in the formula.

</details>

[Worked solution](solutions/12A2-solutions.md#i1)

**I2.** With $A,J$ from the chapter compare $JA(1,1)$ and $AJ(1,1)$.

<details>
<summary>Hint</summary>

Apply the rightmost map first.

</details>

[Worked solution](solutions/12A2-solutions.md#i2)

**I3.** Project $(2,0)$ onto $(1,1)$ and compute the distance to its line.

<details>
<summary>Hint</summary>

The projection coefficient divides by squared length.

</details>

[Worked solution](solutions/12A2-solutions.md#i3)

**I4.** Find the area of a triangle with edges $(2,0,0)$ and $(0,3,4)$ from the same vertex.

<details>
<summary>Hint</summary>

Halve the cross product magnitude.

</details>

[Worked solution](solutions/12A2-solutions.md#i4)

## Advanced drills

**A1.** For $A$ from Example 1 compute $A^5(1,0)$ without multiplying five matrices.

<details>
<summary>Hint</summary>

Test $(1,1)$ and $(1,-1)$ and split the input.

</details>

[Worked solution](solutions/12A2-solutions.md#a1)

**A2.** The map $F(x,y)=(x+2y,2x+4y)$ receives output $(3,6)$. Describe all inputs. What about $(3,5)$?

<details>
<summary>Hint</summary>

The second row is twice the first.

</details>

[Worked solution](solutions/12A2-solutions.md#a2)

**A3.** Find a matrix for projection onto $(2,1)$. Explain why applying it twice gives the same result.

<details>
<summary>Hint</summary>

Project both basis vectors.

</details>

[Worked solution](solutions/12A2-solutions.md#a3)

**A4.** Find the matrix for multiplication by $1+2i$ and its inverse. Check the inverse against complex division.

<details>
<summary>Hint</summary>

Apply the map to 1 and $i$.

</details>

[Worked solution](solutions/12A2-solutions.md#a4)

## Vocabulary

- **Linear map** · a map preserving vector addition and scalar multiplication.
- **Determinant** · the signed area multiplier in two dimensions.
- **Projection** · the component vector along a chosen subspace.
- **Normal** · a nonzero direction perpendicular to the object under study.

[← 12A1](12A1-complex-numbers.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12B1 →](12B1-sequences-series-foundations.md)
