# 02B — Order and dependence

**Phase 1 · Quantifiers and definitions · Core · 90 min**

[02A · Universal and existential claims](02A-universal-and-existential-claims.md) · [Course map](00-course-map.md) · [02C · Definitions and mathematical objects](02C-definitions-and-mathematical-objects.md)

> When must you commit to a choice before seeing the input?

## 1. Play both sides

For real numbers consider $\forall x\,\exists y\,(y>x)$. Someone supplies $x$ first. Answer with $x+1$. This strategy works without an upper bound. Reverse the order to $\exists y\,\forall x\,(y>x)$. Now any announced $y$ loses to $x=y$. The witness must be chosen with only the information available at that point.

![Three inputs receive separate larger replies while a fixed reply loses to a later input]({{graph:p1-02b-1}})

**A finite trial.** For $x,y\in\{1,2,3\}$ and $y=x$, each row of the matching table contains a mark. No column is full. These are the respective tests for a reply per row and a common reply.

## 2. Negate a strategy

**A service promise.** Every request has some server. Its failure is one request served by none, $\exists r\,\forall s\,\neg H(r,s)$. A different claim says one server handles all requests. It fails if each server misses at least one request, possibly a different one.

**Three moves.** Negating $\forall a\,\exists b\,\forall c\,P(a,b,c)$ gives $\exists a\,\forall b\,\exists c\,\neg P(a,b,c)$. Keep the order and switch each quantifier. Now $c$ may depend on both earlier moves.

## 3. An early look at continuity

**A straight line.** For $f(x)=2x$, request output error below $\varepsilon>0$. Choosing input error below $\delta=\varepsilon/2$ works everywhere because $|2x-2y|=2|x-y|$.

**A square.** For $f(x)=x^2$, first insist $|x-y|<1$. Then $|x+y|\le 2|x|+1$. Choose $\delta=\min(1,\varepsilon/(2|x|+1))$. The identity $|x^2-y^2|=|x-y||x+y|$ proves the guarantee at each fixed $x$.

![A fixed horizontal step on the line gives equal output changes but on the parabola the change grows]({{graph:p1-02b-2}})

Could a better choice work everywhere for the square? Fix $\varepsilon=1$. For any proposed $\delta>0$ let $h=\delta/2$ and $x=1/h$. The change to $x+h$ is $2xh+h^2>1$. This defeats every uniform choice. Session 20 returns to this order of play.

## Read the claim

**R1.** Who chooses first in $\exists y\,\forall x$?

<details>
<summary>Hint</summary>

Read from the left.

</details>

[Worked solution](solutions/02B-solutions.md#r1)

**R2.** In $\forall x\,\exists y\,\forall z$, may y depend on z?

<details>
<summary>Hint</summary>

List earlier information.

</details>

[Worked solution](solutions/02B-solutions.md#r2)

**R3.** Write “one tutor helps everyone”.

<details>
<summary>Hint</summary>

Choose once.

</details>

[Worked solution](solutions/02B-solutions.md#r3)

## Check the reasoning

**V1.** Check $\forall x\in\mathbb R\,\exists y\in\mathbb R,\ x+y=0$.

<details>
<summary>Hint</summary>

Cancel x.

</details>

[Worked solution](solutions/02B-solutions.md#v1)

**V2.** Check the reversed order for the same equation.

<details>
<summary>Hint</summary>

Test 0 and 1.

</details>

[Worked solution](solutions/02B-solutions.md#v2)

**V3.** Does exchanging two universal quantifiers change a claim over fixed domains?

<details>
<summary>Hint</summary>

List the pairs.

</details>

[Worked solution](solutions/02B-solutions.md#v3)

## Construct an argument

**P1.** Negate $\exists x\,\forall y,\ x\le y$.

<details>
<summary>Hint</summary>

Flip both quantifiers.

</details>

[Worked solution](solutions/02B-solutions.md#p1)

**P2.** Negate $\forall x\,\exists y,\ P(x)\Rightarrow Q(y)$ with the arrow inside both scopes.

<details>
<summary>Hint</summary>

Negate the arrow last.

</details>

[Worked solution](solutions/02B-solutions.md#p2)

**P3.** Find a single upper bound for every $x\in(0,1)$.

<details>
<summary>Hint</summary>

The bound may be real.

</details>

[Worked solution](solutions/02B-solutions.md#p3)

**P4.** Give a uniform input tolerance for $f(x)=5x+8$.

<details>
<summary>Hint</summary>

Subtract outputs.

</details>

[Worked solution](solutions/02B-solutions.md#p4)

## Build a counterexample

**C1.** Disprove $\exists n\in\mathbb N\,\forall m\in\mathbb N,\ n>m$.

<details>
<summary>Hint</summary>

Respond after n.

</details>

[Worked solution](solutions/02B-solutions.md#c1)

**C2.** Refute the exchange of mixed quantifiers on two elements.

<details>
<summary>Hint</summary>

Use equality.

</details>

[Worked solution](solutions/02B-solutions.md#c2)

## Repair a proof

**D1.** “I choose $y=x+1$ before seeing x.” Repair the statement.

<details>
<summary>Hint</summary>

Move the choice.

</details>

[Worked solution](solutions/02B-solutions.md#d1)

**D2.** “A formula for delta uses x, so uniform control is impossible.” Repair.

<details>
<summary>Hint</summary>

Consider alternative formulas.

</details>

[Worked solution](solutions/02B-solutions.md#d2)

## Transfer the idea

**T1.** Every file opens on some device. Must one device open all?

<details>
<summary>Hint</summary>

Separate compatibility.

</details>

[Worked solution](solutions/02B-solutions.md#t1)

**T2.** For $x,y\in[0,3]$ give one tolerance for the square.

<details>
<summary>Hint</summary>

Bound the sum.

</details>

[Worked solution](solutions/02B-solutions.md#t2)

[02A · Universal and existential claims](02A-universal-and-existential-claims.md) · [Course map](00-course-map.md) · [02C · Definitions and mathematical objects](02C-definitions-and-mathematical-objects.md)
