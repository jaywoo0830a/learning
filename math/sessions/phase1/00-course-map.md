# Phase 1 — The architecture of mathematical reasoning

Start with a statement you can test. End with a decision about what a proof system can establish. The first five parts prepare you for algebra and analysis. Part VI is an optional seminar.

**How to work** · Read the opening problem, cover the solution and sketch your own argument. Redraw each pair of figures from the assumptions. Try the sixteen exercises on paper. After using a hint, mark the first line you could not supply and try it again tomorrow.

**Notation** · $\mathbb N=\{0,1,2,\ldots\}$, $\mathbb Z$ denotes the integers, $\mathbb Q$ the rationals and $\mathbb R$ the reals. A set lists distinct objects inside braces. Read $x\in A$ as “x belongs to A”. For integers, $d\mid n$ means $n=dk$ for some integer $k$. Classical logic is used throughout.


## 1 · Logic and arguments

- [01A · Statements and truth](01A-statements-and-truth.md) — Can a sentence be a statement before we know its answer?
- [01B · Implication and equivalence](01B-implication-and-equivalence.md) — What single observation breaks a guarantee?
- [01C · Logical structure](01C-logical-structure.md) — How can two differently written rules accept precisely the same records?
- [01D · Valid and invalid arguments](01D-valid-and-invalid-arguments.md) — Can a correct conclusion come from a faulty argument?

## 2 · Quantifiers and definitions

- [02A · Universal and existential claims](02A-universal-and-existential-claims.md) — How much evidence settles a claim about an entire population?
- [02B · Order and dependence](02B-order-and-dependence.md) — When must you commit to a choice before seeing the input?
- [02C · Definitions and mathematical objects](02C-definitions-and-mathematical-objects.md) — Which facts are fixed by a definition and which still need a proof?
- [02D · Existence and uniqueness](02D-existence-and-uniqueness.md) — How do we know a description names exactly one object?

## 3 · Designing proofs

- [03A · Direct and contrapositive proof](03A-direct-and-contrapositive-proof.md) — Which end of an implication gives you something you can calculate?
- [03B · Contradiction and impossibility](03B-contradiction-and-impossibility.md) — When does assuming a conclusion false actually help?
- [03C · Cases and counterexamples](03C-cases-and-counterexamples.md) — How can a single example change the statement we should prove?
- [03D · Discovery and proof design](03D-discovery-and-proof-design.md) — How does someone think of the first line of a proof?

## 4 · Discrete reasoning

- [04A · Mathematical induction](04A-mathematical-induction.md) — How can two finite arguments cover infinitely many inputs?
- [04B · Strong induction and well ordering](04B-strong-induction-and-well-ordering.md) — What if the next case needs two or more earlier results?
- [04C · Recursion and structural induction](04C-recursion-and-structural-induction.md) — How can the grammar that builds an object also tell us how to prove facts about it?
- [04D · Invariants and extremal arguments](04D-invariants-and-extremal-arguments.md) — What can be proved about every possible sequence of moves without simulating it?

## 5 · Sets, relations and functions

- [05A · Sets and operations](05A-sets-and-operations.md) — How can a logical rule become a region in a picture?
- [05B · Relations and equivalence](05B-relations-and-equivalence.md) — When may we treat different descriptions as the same object?
- [05C · Functions and mappings](05C-functions-and-mappings.md) — What information must survive a transformation for the input to be recoverable?
- [05D · Infinity and cardinality](05D-infinity-and-cardinality.md) — How can a proper part match a whole while another collection escapes every list?

## 6 · Formal systems and their limits

- [06A · Formal systems and axioms](06A-formal-systems-and-axioms.md) — What would a proof look like to a checker that understands only rules?
- [06B · Semantics and models](06B-semantics-and-models.md) — How can one interpretation rule out a proof?
- [06C · Diagonalization and self reference](06C-diagonalization-and-self-reference.md) — How can feeding a description back into a rule defeat a universal predictor?
- [06D · Gödel and the limits of proof](06D-godel-and-the-limits-of-proof.md) — How can complete logical rules coexist with incomplete arithmetic theories?

## Core synthesis · A rotating instrument

A wheel moves in quarter turns. At time zero it points right. The four positions in order are right, up, left and down. After four steps it starts repeating. A camera records the horizontal coordinate only. The first readings are $1,0,-1,0,1$. Work through the questions before reading the key.

1. A technician says “If the wheel points up, the camera reads zero.” Is this true? Is the converse true?
2. Write “every recorded value has exactly one possible position” using quantifiers. Negate it in words and exhibit a witness.
3. Give a necessary and sufficient condition on the step number for a zero reading. Prove both directions.
4. Let $h_n$ denote the horizontal reading. Prove $h_{n+2}=-h_n$ and deduce by induction that $h_{2k}=(-1)^k$.
5. Treat two positions as equivalent when their readings agree. List the classes. Can the original sensor have an inverse on the four positions?
6. A second channel records the vertical coordinate. Prove that the pair of readings now determines the position. Can the pair identify the number of completed turns?

## Worked diagnostic and review routes

**1 · Revisit 01B and 01D.** Up has horizontal coordinate zero. Down has the same reading, so the reverse implication fails. A sufficient condition need not be necessary.

**2 · Revisit 02A–02D.** With $S$ the four positions and $h$ the reading map, the claim is $\forall r\in\{-1,0,1\}\,\exists!s\in S,\ h(s)=r$. Failure means a listed value has no matching position or at least two. Zero has two.

**3 · Revisit 03A and 03C.** Every step number has exactly one remainder among 0, 1, 2 and 3 on division by four. The readings for these remainders are respectively $1,0,-1,0$. A zero therefore forces an odd remainder. Conversely either odd remainder gives zero. The step number is odd exactly in those two cases.

**4 · Revisit 04A.** A half turn reverses the horizontal component, including when it is zero. At $k=0$ the formula gives 1. If it holds at k, then $h_{2(k+1)}=-h_{2k}=-(-1)^k=(-1)^{k+1}$.

**5 · Revisit 05B–05C.** The classes are the singleton right, the pair up and down, and the singleton left. The middle class prevents injectivity. On the set of classes each reading instead identifies exactly one class.

**6 · Transfer to Phase 2.** The pairs $(1,0),(0,1),(-1,0),(0,-1)$ are distinct. Each position is recoverable. Steps n and $n+4$ give the same pair, so a single snapshot cannot count completed turns. Return to this distinction in 11A and 12D.

Proceed to 07A for the algebra sequence. For the optional seminar, first explain why a failed search for an input differs from a proof that no input exists.
