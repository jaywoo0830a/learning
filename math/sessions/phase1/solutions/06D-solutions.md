# 06D — Gödel and the limits of proof · Worked solutions

[Return to the chapter](../06D-godel-and-the-limits-of-proof.md)

## Read the claim

### R1

> What does effective axiomatization provide?

**Approach** · Think of listing starting formulas.

An algorithm can enumerate the axioms.

### R2

> What does $T\nvdash A$ assert?

**Approach** · Distinguish a proof from its absence.

No derivation of A exists in T.

### R3

> What is independence of A from T?

**Approach** · Check both polarities.

Neither A nor its negation is derivable in T.

## Check the reasoning

### V1

> Decode 18 using the toy scheme.

**Approach** · Factor into successive primes.

$18=2^1 3^2$ codes tokens 1,2.

### V2

> Is consistency identical to standard-model soundness?

**Approach** · Recall 06B.

No. Consistency excludes a contradictory pair. Soundness requires every theorem to be true in the intended structure.

### V3

> Does first-order completeness promise a proof of A whenever A holds in just one model of T?

**Approach** · Count models.

No. It requires truth in every model of T.

## Construct an argument

### P1

> Encode the list 2,1,2.

**Approach** · Use three primes.

$2^2 3^1 5^2=300$.

### P2

> Express provability using the proof-check relation.

**Approach** · Quantify the certificate.

$\mathrm{Prov}_T(q)\equiv\exists p\,\mathrm{Prf}_T(p,q)$ asserts that some certificate passes.

### P3

> Explain why an actual proof of the usual G contradicts consistency.

**Approach** · Verify the specific code.

The code yields a proof of provability inside T. The proved G and fixed point yield its negation. Both would be theorems.

### P4

> Assuming completeness of the calculus, show an independent A has models on both sides.

**Approach** · Use each missing derivation.

Failure to derive A yields a model of T falsifying A. Failure to derive its negation gives a model satisfying A.

## Build a counterexample

### C1

> Refute “every theory leaves some sentence unsettled” without any hypotheses.

**Approach** · Drop consistency.

An inconsistent classical theory derives every sentence by explosion, so none is unsettled.

### C2

> Refute “unprovable in one theory means unprovable in all extensions”.

**Approach** · Add an axiom.

For an independent A take T together with A. The extension proves A immediately and has a model by the preceding argument.

## Repair a proof

### D1

> “Consistency makes every arithmetic theorem true.” Repair.

**Approach** · Name the stronger property.

Truth of all theorems in the standard naturals is standard-model soundness. Consistency only rules out opposite proofs.

### D2

> “The original proof can extract a standard integer from any proved existential.” Repair.

**Approach** · Check the second direction.

That extraction is unjustified under consistency alone. Use the appropriate stronger hypothesis for the original argument or use Rosser’s modified sentence.

## Transfer the idea

### T1

> Would adding a single independent sentence settle all arithmetic for an otherwise qualifying theory?

**Approach** · Apply the theorem again.

Adding it preserves effective axiomatization and strength. The extension is consistent by the model argument, so another independent sentence exists.

### T2

> Why does checking a proof file differ from proving the consistency of T?

**Approach** · Compare one input to a universal claim.

Checking a file concerns one finite object. The usual consistency statement excludes every possible proof code for a contradiction.
