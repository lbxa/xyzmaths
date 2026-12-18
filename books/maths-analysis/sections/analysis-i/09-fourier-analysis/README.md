# Fourier analysis

The two syllabus sections contain the supplied harmonic-analysis
material. Finite orthogonal projection leads to completeness of
orthogonal systems, and polynomial approximation supplies the
trigonometric density argument. Convergence is studied through
Bessel's inequality, mean-square approximation, and Parseval's
identity. The original notes introduce Hölder continuity without
giving a pointwise convergence theorem.

The original photographs and working JPEG copies are under
`images/LEC9-13/`. The following table accounts for the portions
of that batch used in this chapter. The photographs are identified
by their original lecture folders and image numbers.

| Source page | Chapter destination and coverage |
| --- | --- |
| LEC09/IMG_9618, upper portion | [§9.1 Trigonometric polynomials](01-fourier-series.tex). Periodic endpoint identification and the trigonometric algebra. The preceding separation definition is in §8.6, and the integration material is in Chapter 7. |
| LEC11/IMG_9654, lower portion | §9.1 Inner products and orthogonal projection. Real inner product axioms, orthogonality and linear independence. The zeta-function material above it belongs to the earlier chapter. |
| LEC11/IMG_9655 | §9.1 Complete orthogonal systems. Definition and finite-dimensional basis criterion, with the short converse marked for review. |
| LEC11/IMG_9656 | §9.1 Complete systems of functions. Polynomial density, the integrated inner product and completeness of monomials. The monomials span the space of polynomials; they need not be a vector-space basis of all continuous functions. |
| LEC11/IMG_9657, upper portion | §9.1 Monomial completeness example. Keep the author's expansion of the squared difference, with the crossed term evaluated under the integral. The algebra definition at the end belongs to §8.6. |
| LEC11/IMG_9658 | §8.6, with links to §9.1. The interval Stone–Weierstrass theorem precedes the harmonic analysis. |
| LEC11/IMG_9659 | §9.1 Trigonometric polynomials. Circle coordinates and point separation, finite sine/cosine sums; redraw the unit circle. |
| LEC12/IMG_9660 | §9.1 Inner products and orthogonal projection. Repeated axioms are consolidated with IMG_9654, and norm convergence, the Pythagorean identity and finite orthogonal spans are retained. |
| LEC12/IMG_9661 | §9.1 Orthogonal projection. The infimum problem and the calculation of the Fourier coefficients; redraw the projection onto a plane. |
| LEC12/IMG_9662 | §9.1 Orthogonal projection. Verify optimality and uniqueness using the Pythagorean identity, restoring the missing exponent on the squared norm. |
| LEC12/IMG_9663 | §9.1 Fourier coefficients and [§9.2 Bessel's inequality](02-convergence-of-fourier-series.tex). Normalised finite expansion, Bessel's inequality and the transition to function spaces. |
| LEC12/IMG_9664 | §9.2 Bessel's inequality and Fourier partial sums. Convergence of squared coefficients and the Cauchy property of the partial sums. The polynomial completeness example repeats IMG_9656–IMG_9657. The claim that coefficients tend to zero follows directly from convergence of their squares. |
| LEC12/IMG_9665 | §9.1 Trigonometric completeness and §9.2 Legendre approximation. Complete trigonometric systems, Gram–Schmidt, the first four Legendre polynomials and Rodrigues' formula. |
| LEC12/IMG_9666 | §9.2 Legendre approximation. Orthogonality, squared norms, normalisation and the interpretation of the series in mean square. The general Rodrigues and norm formulas are stated without proof. |
| LEC12/IMG_9667 | §9.2 Square-integrable functions and Parseval's identity. Thomae's function, the orthogonal residual and equality in Bessel's inequality. The residual-limit argument explicitly assumes a complete inner product space. |
| LEC12/IMG_9668 | §9.1 Trigonometric Fourier coefficients and §9.2 Basel sum. Normalised sine/cosine basis and integral coefficients. The Basel identity itself is proved using the calculation on the next page. |
| LEC12/IMG_9669 | §9.2 Thomae square-integral example and Basel sum. The source reverses rational and irrational discontinuities and countability. The correction is marked for review and uses the existing continuity and integrability examples. Retain the Parseval calculation for the odd function `f(t)=t`. The source's question about Euler treating sine divided by its input as a polynomial requires historical verification and remains a source comment. The earlier Basel historical note in §1.4 already cites Euler's original paper. |
| LEC12/IMG_9670, upper portion | §9.2 Pointwise convergence and local regularity. Hölder continuity at a point, and the distinction between mean-square and pointwise convergence. No precise pointwise convergence theorem is supplied. The power-series material below is in §8.6. |
| LEC12/IMG_9671, lower portion | §9.2 Banach and Hilbert spaces. The general norm axioms are in Chapter 2. |
| LEC12/IMG_9672, first paragraph | §9.2 Banach and Hilbert spaces. The Banach completeness condition finishes the preceding page. The metric-space review below it and the subsequent pages are covered in Chapter 2. |

The compact-space form of Stone–Weierstrass used for the circle and
the L² density and completeness facts needed for Parseval's
application are explicitly identified as supporting facts awaiting
review, without attributing proofs of them to the source. In L²,
functions equal almost everywhere represent the same element, which
is illustrated by the supplied Thomae example.

## Changelog

### 2026-12-18

- Extend the circle and projection sketches with a second point for
  comparison. Plot the sum and products of modes, the change in squared
  projection error and the first four Legendre polynomials. Use the
  coefficients from the Basel example to plot each Fourier sum directly
  above its squared error. The fixed endpoint heights and shrinking areas
  distinguish pointwise from mean-square convergence.
- Transcribe the harmonic-analysis and inner-product pages from LEC09,
  LEC11 and LEC12 into the two existing chapter sections. Preserve the
  author’s projection proof and polynomial-completeness strategy.
- Add the finite completeness criterion, normalised Fourier coefficients,
  Bessel’s inequality, Cauchy partial sums, Parseval’s identity, the
  Legendre and Basel examples, and the supplied Hölder-continuity definition.
- Redraw the two supplied geometric diagrams as editable TikZ figures
  with the shared thin-stroke style. Their provenance is recorded
  in the corresponding topic source.
- Keep the compact-space approximation argument, Hilbert-space
  convergence caveat and L² qualifications pending review.
  Retain the distinction between the two completeness notions and
  the source's omissions about pointwise-convergence hypotheses.

### 2026-10-27

- Add pending historical margin context and compact credited portraits at the substantive topic treatments. Keep the syllabus order and mathematical statement/proof status; see the [book-wide history inventory](../../../docs/history-inventory.md) and [portrait ledger](../../../figures/portraits/README.md).
