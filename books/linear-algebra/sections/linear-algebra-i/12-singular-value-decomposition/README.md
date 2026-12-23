# Singular value decomposition

The last seven [Lecture 12 photographs](../../../README.md#lecture-12-photo-coverage)
start with [nonnegative square roots](01-nonnegative-square-roots.tex).
The [singular values](02-singular-values.tex) give the lengths needed
to construct the [two orthonormal bases](03-singular-vectors.tex).
[Least squares](04-least-squares.tex) uses those bases to reverse the
map on its image after projecting the target.

## Changelog

### 2026-12-21

- Relate the kernel equality in §12.2 to the squared-length identity.
  Link the image basis in §12.3 to the adapted-basis argument in §4.3
  and use that basis correspondence for least squares. The two Problem
  Set 8 solutions remain pending.

### 2026-12-16

- Keep *m* for the domain dimension and *n* for the target. The absolute
  value of the map has *m* eigenvalues with multiplicity. The notebook
  calls only the *r* positive values singular values. Normalization
  therefore stops at the rank, before the kernel directions.
- Use the [subspaces](../../../figures/singular-subspaces.tex) from
  IMG_9609 to show the action of the rectangular factor. Use the
  [projection](../../../figures/nearest-output.tex) from IMG_9581
  for the residual and the [inverse diagram](../../../figures/pseudoinverse.tex)
  from IMG_9611 for the affine family of solutions.
- Lucas authorized spelling out the two minima in review blue. Choose
  the nearest output first, then the shortest input mapping to it.
  Express the result in singular coordinates to show which components
  to divide by the positive values. Use the dagger for the pseudoinverse
  and a star for the adjoint.
