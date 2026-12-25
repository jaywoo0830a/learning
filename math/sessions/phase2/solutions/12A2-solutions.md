# Solutions — 12A2 — Vectors, projections and matrix maps

[Return to the chapter](../12A2-matrices-vectors.md)

## Basic drills

### B1

> Find the displacement and distance from $(-1,2)$ to $(2,6)$.

The difference is $(3,4)$ and the length is $\sqrt{9+16}=5$.

### B2

> A map sends the east and north steps to $(1,3)$ and $(2,-1)$. Find the image of $(2,4)$.

$2(1,3)+4(2,-1)=(10,2)$.

### B3

> What shape results from multiplying a 3 by 2 matrix by a 2 by 4 matrix? Can the same pair be multiplied in reverse?

The product has 3 rows and 4 columns. In reverse the inner dimensions 4 and 3 disagree.

### B4

> For $u=(2,-1)$ and $v=(1,2)$ find their angle.

The dot product is $2-2=0$. Both are nonzero, so the angle is $\pi/2$.

## Intermediate drills

### I1

> Find the inverse of $\begin{pmatrix}1&2\\3&5\end{pmatrix}$ and describe its area effect.

The determinant is $-1$. The inverse is $\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$. Both maps preserve area and reverse orientation.

### I2

> With $A,J$ from the chapter compare $JA(1,1)$ and $AJ(1,1)$.

$A(1,1)=(3,3)$ gives $(-3,3)$ after $J$. Turning first gives $(-1,1)$, which $A$ leaves fixed.

### I3

> Project $(2,0)$ onto $(1,1)$ and compute the distance to its line.

The coefficient is $2/2=1$, giving $(1,1)$. The residual $(1,-1)$ has length $\sqrt2$.

### I4

> Find the area of a triangle with edges $(2,0,0)$ and $(0,3,4)$ from the same vertex.

The cross product is $(0,-8,6)$ of length 10. The triangle area is 5.

## Advanced drills

### A1

> For $A$ from Example 1 compute $A^5(1,0)$ without multiplying five matrices.

The first direction scales by 3 and the second by 1. The input is half their sum, so the output is $((243+1)/2,(243-1)/2)=(122,121)$.

### A2

> The map $F(x,y)=(x+2y,2x+4y)$ receives output $(3,6)$. Describe all inputs. What about $(3,5)$?

For $(3,6)$ take any $y=t$ and $x=3-2t$. The second output must be 6 when the first is 3, so $(3,5)$ is impossible.

### A3

> Find a matrix for projection onto $(2,1)$. Explain why applying it twice gives the same result.

The columns are $(4,2)/5$ and $(2,1)/5$, giving $P=\frac15\begin{pmatrix}4&2\\2&1\end{pmatrix}$. Every output lies on the target line, where $P$ acts as the identity. Thus $P^2=P$.

### A4

> Find the matrix for multiplication by $1+2i$ and its inverse. Check the inverse against complex division.

The matrix is $\begin{pmatrix}1&-2\\2&1\end{pmatrix}$ with inverse $\frac15\begin{pmatrix}1&2\\-2&1\end{pmatrix}$. This represents $(1-2i)/5=1/(1+2i)$.
