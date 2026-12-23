# Infinite series of numbers

Week 4 introduces partial sums, geometric and harmonic series, absolute
convergence, comparison, and the ratio and root tests. The four syllabus
sections remain in their original order.

## Changelog

### 2026-12-23

- Complete the [p-series test](02-comparison-tests.tex) in §4.2 immediately
  after the rational case. Taking the supremum of rational powers gives
  the comparison needed for real exponents using only Chapter 1. This also
  gives the real domain of the zeta series here.
- Treat all positive real exponents in the [alternating example](04-conditional-convergence.tex)
  in §4.4. A rational exponent between zero and the given exponent
  bounds the terms by a sequence tending to zero. The two endpoints
  in [§8.4](../08-sequences-and-series-of-functions/04-power-series.tex)
  now point to their respective tests.

### 2026-12-21

- Keep the comparison exercises, ratio test and root test together.
  Prove the ordinary and alternating p-series tests for rational exponents.
  Complete both tests in §5.5 once real powers and their order laws exist.
- Move the [Basel problem](02-basel-sum.tex) from the iteration examples
  into §4.2 after convergence has been established. Introduce zeta at
  the argument 2. Put the [complex extension](../08-sequences-and-series-of-functions/04-complex-zeta.tex)
  and its half-plane figure after Euler's formula and the exponential
  addition law in Chapter 8. Return to sign cancellation in
  the harmonic series for Dirichlet's test and conditional convergence.

### 2026-12-18

- Plot the first eight alternating harmonic sums in pairs. Use a square
  and its index triangle to locate both tails in the Cauchy product proof.
  In the zeta figure the shading belongs to the series and the marked
  zeros belong to the continuation.
- Import the zeta-function discussion in `images/LEC9-13/LEC11/IMG_9654`
  (upper half) after the p-series in §4.2. The Dirichlet series converges
  absolutely for Re(s)>1. The trivial zeros and the Riemann hypothesis
  concern the meromorphic continuation. The source gives the series
  outside its domain of convergence and omits the qualification
  “nontrivial” on the conjectured zeros. Both corrected statements
  remain pending review. No continuation or zero-location proof is supplied.
- Complete the syllabus's Dirichlet-test section with a marked editorial
  discrete theorem and finite summation-by-parts proof, using the same
  bounded-primitive and decay mechanism as the improper-integral test
  supplied in LEC11 IMG_9651--IMG_9652. No numerical-series proof has
  been located in the earlier lecture photographs.

### 2026-10-30

- Add the Cauchy product after conditional convergence, where the role of
  absolute convergence can be made explicit before power-series products.
  The pending proof compares finite triangular and square index sets;
  a conditional-convergence counterexample shows why convergence of both
  factors alone is insufficient. This completes an expressly requested
  HW06 background topic without changing the syllabus or exercise order.

### 2026-10-27

- Add pending historical margin context and compact credited portraits at the substantive topic treatments. Keep the syllabus order and mathematical statement/proof status; see the [book-wide history inventory](../../../docs/history-inventory.md) and [portrait ledger](../../../figures/portraits/README.md).

### 2026-10-09

- Derive the Cauchy tail sum by splitting the longer partial sum at
  index n before cancelling its shared prefix. Explain the first index
  n+1, the last index m, and the one-term case so the index arithmetic
  is visible rather than left implicit for the sake of brevity.
- Place Homework 04 Q3 in §4.1 after the Cauchy criterion and basic
  series examples. Place Q4--Q5 in §4.2 after comparison and the p-series,
  so the arbitrary positive real shift can be estimated and the lower
  and upper limits can supply eventual comparisons. Place Q6 after both
  ratio and root tests, retaining its two divergence claims as exercises.
  Q3 has an approved audited solution retaining the author's two pairings
  and accounting for both tail parities. Q4--Q6 now have transcribed
  author solutions with approved edits to finite-tail comparisons
  and the divergence arguments, shared with the handout and appendix
  in normal text colour.
- Replace specimens using `LEC04/IMG_9234` through `IMG_9241`.
  Put the Cauchy criterion and necessary term condition before examples,
  then introduce absolute convergence before using geometric majorants.
- Preserve the dyadic proof for the p-series and the harmonic block
  estimate. Correct tail indices and use non-strict inequalities where
  the first block can attain equality.
- Make the real-exponent prerequisite explicit. Chapter 1 constructs
  rational powers; the arguments for irrational exponents assume their
  existence and usual order and exponent laws, rather than establishing
  that construction through the series tests.
- In the ratio and root proofs choose `limsup < rho < 1`. The source's
  `limsup - epsilon` would not be an eventual upper bound. The root test
  retains the convergence criterion supplied in the lecture.
- Present the alternating-series question as a worked example. Its even
  and odd partial sums are monotone, bounded, and separated by a term
  tending to zero, so the existing sequence tools suffice without a later
  alternating-series theorem. The power-series endpoint discussion links
  to this proof. Retain the question about Gabriel's horn as an optional
  reminder for integration. No assignment was fetched or imported.
  Dirichlet's test is reserved because it does not appear in these pages.
