# Riemann integration

LEC09–LEC11 supply most of the chapter. The definitions of the partition
and integral precede the Darboux bounds and criterion. The fourth section
uses that criterion to calculate integrals and develop their properties.
The fundamental theorem and its applications in §7.5 prepare for improper
integrals and convergence tests in §7.6.

## Source coverage

The main photographs and converted JPEGs are under `images/LEC9-13/`.
Earlier material comes from `images/LEC06/` and `images/LEC07/`.
The following table records individual images containing Chapter 7 material.
The first four LEC09 images and the upper half of IMG_9618 concern polynomial
approximation and belong in Chapter 8. LEC10 does not contain IMG_9640 or
IMG_9641. IMG_9642 and IMG_9643 photograph the same writing.

| Source | Topics and destination |
| --- | --- |
| LEC06 IMG_9354 | §7.5 Secant slope as the average height of a continuous derivative. The original sketch now follows the fundamental theorem. |
| LEC07 IMG_9421–IMG_9424 | §7.4 Jensen's inequality for integral averages. Use the supporting tangent from §6.5 after establishing linearity and order. |
| LEC09 IMG_9618, lower half | §7.1 Local derivative, global average, partition, uniform spacing, partition sketch. |
| LEC09 IMG_9619 | §7.1 Sample points, arithmetic mean, Riemann sum, mesh, mesh-limit definition and quantifiers. |
| LEC09 IMG_9620 | §7.4 Integral of the identity function by uniform right-endpoint sums and trapezoidal area interpretation. Correct denominator in final finite sum and reversed sign in geometric calculation. |
| LEC09 IMG_9621 | §7.1 Boundedness of Riemann-integrable functions, proof with one variable sample, reciprocal and power examples, logarithm. §7.6 Improper power and logarithmic integrals. Correct use of absolute value in the bound on the integral. |
| LEC09 IMG_9622 | §§7.2–7.3 Infima and suprema, lower and upper sums and integrals, equivalent Darboux formulation. Correct the order of infimum and supremum over partitions. Dirichlet function example in §7.3. |
| LEC09 IMG_9623 | §7.3 Dirichlet nonintegrability, Thomae integrability, continuous and monotone integrability and the finite-discontinuity criterion. §7.4 Linearity, order and integral triangle inequality. The finite-discontinuity statement requires boundedness and was supplied without proof. |
| LEC09 IMG_9624 | §7.3 Proof of continuous integrability using uniform continuity and the extreme value theorem, and proof for monotone functions by telescoping. |
| LEC09 IMG_9625 | §7.5 Fundamental theorem for an integrable function with a continuous antiderivative differentiable on the interior. |
| LEC10 IMG_9626 | §7.5 Fundamental theorem proof using the mean value theorem and a telescoping Riemann sum. |
| LEC10 IMG_9627 | §7.5 End of the fundamental theorem proof. §7.4 Motivation, continuous composition theorem, observation about points of continuity. |
| LEC10 IMG_9628 | §7.3 Recalled Cauchy criterion. §7.4 Absolute value of a nonintegrable function example. |
| LEC10 IMG_9629 | §7.4 Composition proof by uniform continuity, splitting indices into those with small and large oscillation. |
| LEC10 IMG_9630 | §7.4 Composition proof continued, estimate of length of subintervals with large oscillation. |
| LEC10 IMG_9631 | §7.4 Completion of the composition estimate, product integrability by difference of squares, integral Cauchy–Schwarz stated without proof, weighted integral mean value theorem. |
| LEC10 IMG_9632 | §7.4 Proof of weighted mean value theorem. Repair zero integral case and justify an interior mean-value point. |
| LEC10 IMG_9633 | §7.4 Zero integral forces a nonnegative integrable function to vanish at points of continuity. The requested final implication for continuity everywhere is included. |
| LEC10 IMG_9634 | §7.4 Reversed and coincident integration limits. §7.5 Accumulated integral and endpoint values. |
| LEC10 IMG_9635 | §7.5 Antiderivative construction, endpoint continuity prompt, derivative at a point of continuity and chain rule. The source invokes an integral mean value theorem under insufficient continuity assumptions, so retain its argument for a continuous subinterval and add a direct local-integral estimate for the general case. |
| LEC10 IMG_9636 | §7.5 Integration by parts and change of variables. Add the regularity hypotheses needed by the proofs. |
| LEC10 IMG_9637 | §7.5 Change of variables proof via an accumulated integral and the chain rule. |
| LEC10 IMG_9638 | §7.6 Improper integral definitions, separate infinite limits and Cauchy principal value, example of integrating x over the real line, power singularity. Distinguish divergent integral from finite principal value. |
| LEC10 IMG_9639 | §7.6 Power singularity convergence regimes, exponential tail, comparison criterion for improper integrals. |
| LEC10 IMG_9642 | §7.6 Comparison proof by the Cauchy criterion, Gaussian and Dirichlet integral values stated without derivation, conditional convergence of the Dirichlet integral. |
| LEC10 IMG_9643 | Repetition of IMG_9642, same destination. |
| LEC10 IMG_9644 | §7.6 Convergence of sine and cosine integrals with decreasing amplitude, sine integral and gamma function. The general decreasing-amplitude assertion and convergence of the gamma integral are stated without proof. |
| LEC11 IMG_9649 | §7.6 Definition of the Euler–Mascheroni sequence, assertion of its decrease and positivity, integral representation of its limit, logarithm bound. Gaussian integral identity already introduced in the improper-integral discussion. |
| LEC11 IMG_9650 | §7.6 Mean value proof of the logarithm bound, proof of monotonic decrease and positivity using the integral of the reciprocal. Repair the inverted positivity sign and the partition's upper index. |
| LEC11 IMG_9651, upper half | §7.6 Existence of the Euler–Mascheroni limit by the monotone-bounded theorem. |
| LEC11 IMG_9651, lower half | §7.6 Dirichlet test for improper integrals and sine example on the tail. Correct the missing additive constant of its bounded primitive and distinguish the divergent cosine integral at zero from its convergent tail. |
| LEC11 IMG_9652 | §7.6 Dirichlet test proof by integration by parts and decreasing-amplitude corollary with the continuously differentiable hypothesis. |
| LEC11 IMG_9653, upper half | §7.6 Fresnel integral example via substitution. |
| LEC11 IMG_9653, lower half | §7.6 Harmonic sum notation and Euler and Ramanujan approximations, stated without proof. |

## Changelog

### 2026-12-21

- Start the applications of the criterion with continuous and monotone
  functions. In §7.4 use positivity before weighted averages and place
  Jensen's inequality after the integral properties its proof requires.
- Define an antiderivative before the fundamental theorem. Interpret the
  average slope once the theorem is available. Separate exercises on
  jumps from those on variable endpoints and the chain rule. State
  substitution with general endpoint values for PS10 Q3, Q6 and PS11 Q1.
- Give [improper integrals](06-improper-integrals.tex) a separate section.
  Explain the Cauchy argument using integer truncations and the harmonic
  lower bound on the absolute sine integral before PS11 Q4. Connect
  [Euler's constant](06-euler-constant.tex) to the harmonic sum comparison.

### 2026-12-18

- Keep the sample points and widths visible in the two lecture sketches.
  Compare the Darboux gaps and the exceptional intervals for Thomae's
  function at two mesh sizes. Use signed areas for weighted means,
  principal values and the Dirichlet integral. Isolate the excess area
  in the derivative of an integral and in the Euler constant estimate.
- Transcribe the supplied Riemann integration sequence, building on the
  existing historical introductions and the five syllabus sections. Draw the
  two supplied diagrams in TikZ. State the finite-discontinuity criterion,
  integral Cauchy–Schwarz, the exact Gaussian and Dirichlet integral values,
  and the general decreasing-amplitude result without their omitted proofs.
- Preserve the source's Darboux estimates, Cauchy criterion, continuous
  composition proof, weighted mean value proof and both fundamental theorem
  arguments. Mark substantive proof repairs and supporting completions for
  review. The source table records the corrections and exact split pages.

### 2026-11-04

- Remove the unrelated section-numbering prose, heading-level table, and
  sample text. Keep all five syllabus sections with explicit pending notices
  where mathematics is incomplete. Historical motivation and forward integral
  assumptions in Chapter 6 are not treated as a completed integration theory.

### 2026-10-27

- Add pending historical margin context and compact credited portraits at the substantive topic treatments. Keep the syllabus order and mathematical statement/proof status; see the [book-wide history inventory](../../../docs/history-inventory.md) and [portrait ledger](../../../figures/portraits/README.md).
