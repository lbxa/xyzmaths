# The real spectral theorem

[Lecture 11](../../../README.md#lecture-11-photo-coverage) gives the
[necessary symmetry](01-orthogonal-diagonalization.tex) and
[triangularization](02-schur-decomposition.tex).
[Lecture 12](../../../README.md#lecture-12-photo-coverage) uses the
[Rayleigh quotient](03-rayleigh-quotient.tex) to prove the
[real spectral theorem](04-spectral-theorem.tex).

## Changelog

### 2026-12-17

- Use the criterion proved in §10.2 to pass between a self-adjoint map
  and its real symmetric matrix. In the spectral theorem the columns
  of the orthogonal matrix choose the axes. The diagonal entries give
  the factors by which the map scales those axes.

### 2026-12-16

- Reuse the [matrix hierarchy](../../../README.md#matrix-hierarchy) after
  the spectral theorem. Section 11.1 proves necessity. At this point the
  converse is available too, so the facing calculation can explain why
  only one of the two matrices with eigenvalues 1 and 3 admits an
  orthogonal diagonalization. Both figures use the same TikZ source.
- Keep the lower triangular convention. Putting the chosen eigenvector
  last makes the determinant expansion and the projection onto its
  complement use the same block. Lucas authorized the real splitting
  hypothesis and induction repair in blue. The final row must be
  expressed in the new basis.
- Separate the two arguments. The spectral proof needs no prior real
  eigenvalue. The calculation in a hypothetical eigenbasis motivates
  the maximum. The proof starts afresh on the unit sphere and includes
  the authorized quotient-rule calculation in blue. The earlier energy
  question in Chapter 7 retains its original status.
- Keep the Dirichlet example with the quotient. The unit-energy
  condition fixes a scale. No domain for a self-adjoint operator or
  infinite-dimensional eigenbasis theorem is supplied.
