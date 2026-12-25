# Solutions — 12C1 — Composing transformations

[Return to the chapter](../12C1-geometric-transformations.md)

## Basic drills

### B1

> Where does $(3,-2)$ go under a positive quarter turn about zero?

The image is $(2,3)$.

### B2

> A horizontal shear has $k=-2$. Find the image of $(3,4)$ and its area multiplier.

$(3-8,4)=(-5,4)$. The determinant is 1.

### B3

> Scale horizontally by 3 and vertically by $-2$. What happens to a region of area 5 and its orientation?

The determinant is $-6$, so the new area is 30 and orientation reverses.

### B4

> Write homogeneous coordinates for the point and displacement both represented by $(2,3)$.

Use $(2,3,1)^T$ for the point and $(2,3,0)^T$ for the displacement.

## Intermediate drills

### I1

> Rotate $(4,3)$ by $90^\circ$ counterclockwise about $(2,1)$.

$(4,3)-(2,1)=(2,2)$. Turning gives $(-2,2)$ and restoring gives $(0,3)$.

### I2

> Reflect $(4,-1)$ across $y=x$.

The image is $(-1,4)$. The midpoint $(3/2,3/2)$ lies on the mirror.

### I3

> Undo $q=(2x+3,3y-1)$ for $q=(9,5)$.

Subtract $(3,-1)$ to obtain $(6,6)$. Division by the two scale factors gives $(3,2)$.

### I4

> Find the result of a positive quarter turn around $y$ applied to $(1,2,3)$.

The map is $(x,y,z)\mapsto(z,y,-x)$, giving $(3,2,-1)$.

## Advanced drills

### A1

> Which translations commute with a quarter turn about the origin?

Equality for every $p$ requires $Jb=b$. Writing $b=(u,v)$ gives $-v=u$ and $u=v$. Hence only the zero translation works.

### A2

> Find the reflection matrix across the line spanned by $(1,2)$ and test it on a normal.

The matrix is $\frac15\begin{pmatrix}-3&4\\4&3\end{pmatrix}$. It sends the normal $(2,-1)$ to $(-2,1)$ and fixes $(1,2)$.

### A3

> For the map $A$ in Example 5, find $A^n(2,0)$ for nonnegative integers $n$.

$(2,0)=(1,1)+(1,-1)$, so the output is $(3^n+1,3^n-1)$.

### A4

> For $B$ from Example 5 find the largest and smallest output lengths among unit inputs. Does a length-preserving input have to stay on its own line?

The square is $9x^2+y^2=1+8x^2$. Lengths range from 1 to 3. The input $(0,1)$ keeps length 1 but turns to $(-1,0)$.
