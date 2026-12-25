# Session 12C1 — Composing transformations

**Phase 2 · Angles, maps and sequences · 85 min**

[← 12B3](12B3-recurrences.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12C2 →](12C2-parametric-curves-surfaces.md)

A robot arm is mounted 3 m east of a room's origin. Its local tip is at $(2,1)$ m. The arm turns through $90^\circ$. Does the base turn around the room, or does the arm turn around its base? The two interpretations put the tip in different places.

*Before you start* · Recall the column rule and projections in [12A2](12A2-matrices-vectors.md). Points in this unit are column vectors, even when written inline as pairs.

## 1. Ask where the origin goes

Let $J(x,y)=(-y,x)$ be a quarter turn about the origin and $T(x,y)=(x+3,y)$ a translation. Turning the local tip first gives $(-1,2)$, then translating puts it at $(2,2)$. Translating first gives $(5,1)$ and turning puts it at $(-1,5)$.

![The same two operations move a triangular marker to different locations when their order changes]({{graph:12c1-order}})

*Track the base as well as the tip.* The first order places the base at $(3,0)$, the second at $(0,3)$. A fixed-base robot needs the first order. For an arbitrary world point $p$ already measured in room coordinates, rotating about a pivot $c$ requires $c+J(p-c)$.

Every linear map sends zero to zero. A nonzero translation fails this test. The more general rule $p\mapsto Ap+b$ is an affine transformation.

## 2. Build a small collection of maps

Use the images of the horizontal and vertical unit steps as columns. A rotation by $\theta$ takes these to $(\cos\theta,\sin\theta)$ and $(-\sin\theta,\cos\theta)$. The argument in 11B now fits into a single matrix.

| Operation | Matrix | Effect on signed area |
|---|---|---|
| Rotation | $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ | Factor 1 |
| Axis scaling | $\begin{pmatrix}a&0\\0&b\end{pmatrix}$ | Factor $ab$ |
| Horizontal shear | $\begin{pmatrix}1&k\\0&1\end{pmatrix}$ | Factor 1 |
| Reflection across the horizontal axis | $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ | Factor $-1$ |

A shear with $k=2$ takes $(0,1)$ to $(2,1)$. Its length changes from 1 to $\sqrt5$ even though areas stay fixed. To test distance preservation, check that the columns have length 1 and are perpendicular. In symbols $A^TA=I$, where the transpose swaps rows and columns.

### Reflect across a slanted mirror

Project $p$ onto the line through the origin in direction $u=(2,1)$. The foot is $Pp$ with $P=uu^T/(u^Tu)$. Reflection leaves the projected part alone and reverses the residual. Thus

$$
F=2P-I=\frac15\begin{pmatrix}3&4\\4&-3\end{pmatrix}.
$$

For $p=(3,4)$ the foot from 12A2 was $(4,2)$. The image is $2(4,2)-(3,4)=(5,0)$. The midpoint lies on the mirror and the joining segment is perpendicular to it. A mirror through $c$ instead uses $c+F(p-c)$.

## 3. Fold translation into the product

Append a final coordinate 1 to each point and 0 to each displacement. Translation then moves points and leaves differences unchanged.

$$
\begin{pmatrix}a&b&u\\c&d&v\\0&0&1\end{pmatrix}
\begin{pmatrix}x\\y\\1\end{pmatrix}
=\begin{pmatrix}ax+by+u\\cx+dy+v\\1\end{pmatrix}.
$$

The fixed-base robot uses $\begin{pmatrix}0&-1&3\\1&0&0\\0&0&1\end{pmatrix}$. Multiplying by $(2,1,1)^T$ gives $(2,2,1)^T$. The same matrix sends the direction $(2,1,0)^T$ to $(-1,2,0)^T$.

To undo $q=Ap+b$ with invertible $A$, subtract the offset first and apply $A^{-1}$ second. For a rotation, $A^{-1}=A^T$. The inverse sequence reverses the order of the original steps.

## 4. Carry the idea into three dimensions

For a right-handed coordinate system write $c=\cos\theta$, $s=\sin\theta$. Each rotation fixes one coordinate and rotates the other two.

$$
R_x=\begin{pmatrix}1&0&0\\0&c&-s\\0&s&c\end{pmatrix},\quad
R_y=\begin{pmatrix}c&0&s\\0&1&0\\-s&0&c\end{pmatrix},\quad
R_z=\begin{pmatrix}c&-s&0\\s&c&0\\0&0&1\end{pmatrix}.
$$

Apply positive quarter turns to $(1,0,0)$. Around $z$ then $x$ gives $(0,1,0)$ then $(0,0,1)$. Around $x$ then $z$ gives $(1,0,0)$ then $(0,1,0)$. Stating the order is part of specifying an orientation.

## 5. Which directions reveal the map?

For the calibration map $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, test $u=(1,1)$ and $v=(1,-1)$. Multiplication gives $Au=3u$ and $Av=v$. Starting in either direction keeps the point on the same line. These are eigenvectors with multipliers 3 and 1.

Normalize the two directions and use them as columns of $Q$. Since they are perpendicular, $Q^TQ=I$. We can read the transformation as

$$
A=Q\begin{pmatrix}3&0\\0&1\end{pmatrix}Q^T.
$$

![A circle becomes a tilted ellipse along the calibration directions and unequal stretching followed by a quarter turn changes the axes]({{graph:12c1-ellipse}})

*Compare two ways to describe stretching.* A different matrix $B=\begin{pmatrix}0&-1\\3&0\end{pmatrix}$ takes the horizontal unit vector to $(0,3)$ and the vertical one to $(-1,0)$. It scales by 3 and 1 along perpendicular input directions before turning the result. No real input line is preserved because $B^2=-3I$.

This is the distinction behind the singular value decomposition $B=U\Sigma V^T$. The columns of $V$ give perpendicular unit input directions. The diagonal of $\Sigma$ gives nonnegative stretches. The columns of $U$ give the corresponding output directions. For this $B$, $V=I$, $\Sigma=\operatorname{diag}(3,1)$ and $U=J$. In general the two orthogonal maps may include reflections. Singular values describe the image of a circle even when real eigenvectors are absent.

## What we just did

Identify the frame, the pivot and whether the input is a point or a direction. Write the steps in physical order, then multiply with the first action on the right. Check the origin, a basis vector and the signed area. For repeated maps look for invariant lines. For distortion look at a circle.

## Basic drills

**B1.** Where does $(3,-2)$ go under a positive quarter turn about zero?

<details>
<summary>Hint</summary>

Use $J(x,y)=(-y,x)$.

</details>

[Worked solution](solutions/12C1-solutions.md#b1)

**B2.** A horizontal shear has $k=-2$. Find the image of $(3,4)$ and its area multiplier.

<details>
<summary>Hint</summary>

Add $ky$ to the first coordinate.

</details>

[Worked solution](solutions/12C1-solutions.md#b2)

**B3.** Scale horizontally by 3 and vertically by $-2$. What happens to a region of area 5 and its orientation?

<details>
<summary>Hint</summary>

Separate the magnitude and sign of the determinant.

</details>

[Worked solution](solutions/12C1-solutions.md#b3)

**B4.** Write homogeneous coordinates for the point and displacement both represented by $(2,3)$.

<details>
<summary>Hint</summary>

Translation should affect only the point.

</details>

[Worked solution](solutions/12C1-solutions.md#b4)

## Intermediate drills

**I1.** Rotate $(4,3)$ by $90^\circ$ counterclockwise about $(2,1)$.

<details>
<summary>Hint</summary>

Translate to the pivot, rotate and restore.

</details>

[Worked solution](solutions/12C1-solutions.md#i1)

**I2.** Reflect $(4,-1)$ across $y=x$.

<details>
<summary>Hint</summary>

The diagonal reflection exchanges coordinates.

</details>

[Worked solution](solutions/12C1-solutions.md#i2)

**I3.** Undo $q=(2x+3,3y-1)$ for $q=(9,5)$.

<details>
<summary>Hint</summary>

Remove the translation before scaling back.

</details>

[Worked solution](solutions/12C1-solutions.md#i3)

**I4.** Find the result of a positive quarter turn around $y$ applied to $(1,2,3)$.

<details>
<summary>Hint</summary>

Set $c=0,s=1$ in $R_y$.

</details>

[Worked solution](solutions/12C1-solutions.md#i4)

## Advanced drills

**A1.** Which translations commute with a quarter turn about the origin?

<details>
<summary>Hint</summary>

Compare $Jp+b$ with $J(p+b)$.

</details>

[Worked solution](solutions/12C1-solutions.md#a1)

**A2.** Find the reflection matrix across the line spanned by $(1,2)$ and test it on a normal.

<details>
<summary>Hint</summary>

Use $2P-I$.

</details>

[Worked solution](solutions/12C1-solutions.md#a2)

**A3.** For the map $A$ in Example 5, find $A^n(2,0)$ for nonnegative integers $n$.

<details>
<summary>Hint</summary>

Resolve the input along the two invariant lines.

</details>

[Worked solution](solutions/12C1-solutions.md#a3)

**A4.** For $B$ from Example 5 find the largest and smallest output lengths among unit inputs. Does a length-preserving input have to stay on its own line?

<details>
<summary>Hint</summary>

Compute $\|B(x,y)\|^2$ with $x^2+y^2=1$.

</details>

[Worked solution](solutions/12C1-solutions.md#a4)

## Vocabulary

- **Affine map** · a linear map followed by a translation.
- **Homogeneous coordinates** · an extra coordinate allowing translations to join matrix products.
- **Eigenvector** · a nonzero vector mapped to a scalar multiple of itself.
- **Singular values** · the nonnegative stretch factors along orthogonal input directions.

[← 12B3](12B3-recurrences.md) · [Unit map](12D-sampling-and-rotation.md#unit-map) · [12C2 →](12C2-parametric-curves-surfaces.md)
