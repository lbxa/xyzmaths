---
title: "Solutions to exercises"
group: "Appendices"
order: 22
page: "181"
outline: [{"id": "vector-spaces-and-bases", "title": "C.1 Vector spaces and bases", "level": 2}, {"id": "matrices-and-vector-coordinates", "title": "C.2 Matrices and vector coordinates", "level": 2}, {"id": "linear-equations-and-maps", "title": "C.3 Linear equations and maps", "level": 2}, {"id": "kernel-image-and-rank", "title": "C.4 Kernel, image, and rank", "level": 2}, {"id": "multilinear-algebra-and-determinants", "title": "C.5 Multilinear algebra and determinants", "level": 2}, {"id": "determinants-of-linear-maps", "title": "C.6 Determinants of linear maps", "level": 2}, {"id": "eigenvalues-and-diagonalization", "title": "C.7 Eigenvalues and diagonalization", "level": 2}, {"id": "inner-products-and-norms", "title": "C.8 Inner products and norms", "level": 2}, {"id": "orthogonal-projections", "title": "C.9 Orthogonal projections", "level": 2}, {"id": "adjoints-and-isometries", "title": "C.10 Adjoints and isometries", "level": 2}, {"id": "the-real-spectral-theorem", "title": "C.11 The real spectral theorem", "level": 2}, {"id": "singular-value-decomposition", "title": "C.12 Singular value decomposition", "level": 2}]
---

# Appendix C. Solutions to exercises {id="ch:appendix:exercise-solutions"}

The exercises are restated in main-text order. Each exercise number links back to its original statement.

## C.1 Vector spaces and bases {id="vector-spaces-and-bases"}

::solution{key="ps01:axiom-consequences"}

::solution{key="ps01:positive-real-vector-space"}

::solution{key="ps01:span-and-containing-subspaces"}

::solution{key="ps01:parameter-dependent-span"}

::solution{key="ps01:affine-solution-set"}

::solution{key="ps01:polynomial-interpolation"}

::solution{key="ps01:recursive-sequences"}

::solution{key="ps01:intersections-and-sums"}

::solution{key="ps01:basis-extension"}

::solution{key="ps01:span-and-independence-assertions"}

::solution{key="ps03:modified-bases-and-dependence"}

::solution{key="ps03:continuous-functions-infinite-dimension"}

## C.2 Matrices and vector coordinates {id="matrices-and-vector-coordinates"}

::solution{key="ps02:matrix-product-entries"}

::solution{key="ps02:matrix-product-associativity"}

::solution{key="ps02:block-shear-inverses"}

::solution{key="ps02:characterizing-the-identity"}

::solution{key="ps02:matrix-commutation"}

::solution{key="ps02:zero-products"}

::solution{key="ps02:upper-triangular-subspace"}

::solution{key="ps02:two-by-two-matrix-identities"}

## C.3 Linear equations and maps {id="linear-equations-and-maps"}

::solution{key="ps02:inconsistent-system"}

::solution{key="ps02:matrix-product-bilinearity"}

::solution{key="ps03:shift-map-powers"}

::solution{key="ps03:prescribed-nilpotence-index"}

::solution{key="lec03:inverse-is-linear"}

::solution{key="ps02:inverse-uniqueness-and-products"}

::solution{key="ps02:one-sided-inverses"}

::solution{key="ps09:nilpotent-inverse"}

## C.4 Kernel, image, and rank {id="kernel-image-and-rank"}

::solution{key="ps04:kernel-image-and-rank"}

::solution{key="ps04:rank-nullity"}

::solution{key="ps04:prescribed-kernel-and-image"}

::solution{key="ps04:adapted-bases"}

::solution{key="ps03:kernel-image-and-adapted-bases"}

::solution{key="ps03:polynomial-differentiation-powers"}

::solution{key="ps04:polynomial-differentiation"}

## C.5 Multilinear algebra and determinants {id="multilinear-algebra-and-determinants"}

Let $M$ be an $n\times n$ matrix with columns $c_1,\ldots,c_n$, and let $D$ be the normalized determinant function from [§ 5.4](/notes/linear-algebra/linear-algebra-i/determinants/#sec:linear-algebra-i:determinant). The following column expansion is used in [Exercise 5.4.5](/notes/linear-algebra/linear-algebra-i/determinants/#ex:ps05:four-by-four-determinant). Expanding column $k$ of $M$ in the standard basis gives

$$
c_k=e_1M^1_k+\cdots+e_nM^n_k.
$$

The determinant can be computed by applying the antisymmetric and multilinear properties of $D$ to

$$
\begin{aligned}
    \det(M)&=D(c_1,\ldots,c_n)\\
      &=D(e_1M^1_1+\cdots+e_nM^n_1,\ldots,
        e_1M^1_n+\cdots+e_nM^n_n).
  \end{aligned}
$$

::solution{key="ps05:bilinear-antisymmetry"}

::solution{key="ps05:two-by-two-determinant"}

::solution{key="ps05:three-by-three-triangular-determinant"}

::solution{key="ps05:upper-triangular-determinant"}

::solution{key="ps05:four-by-four-determinant"}

::solution{key="ps05:negating-a-matrix"}

::solution{key="ps05:column-addition"}

::solution{key="ps05:permutation-matrices"}

## C.6 Determinants of linear maps {id="determinants-of-linear-maps"}

::solution{key="ps09:invertible-composition"}

::solution{key="ps09:symmetric-products"}

## C.7 Eigenvalues and diagonalization {id="eigenvalues-and-diagonalization"}

::solution{key="ps06:sums-of-eigenvectors"}

::solution{key="ps06:triangular-matrix-eigenvectors"}

::solution{key="ps06:eigenvectors-in-a-basis"}

::solution{key="ps09:complex-matrix-isomorphism"}

::solution{key="ps09:powers-of-i"}

::solution{key="ps06:rotation-eigenvalues"}

::solution{key="ps06:eigenvalue-true-or-false"}

::solution{key="ps09:inverse-eigenvalues"}

::solution{key="ps06:nilpotent-eigenvalues"}

::solution{key="ps07:disjoint-subspaces-independence"}

## C.8 Inner products and norms {id="inner-products-and-norms"}

::solution{key="ps07:coordinate-inner-products"}

::solution{key="ps07:tensor-inner-products"}

::solution{key="review:complex-bilinear-pairing"}

::solution{key="review:hermitian-positivity"}

::solution{key="ps07:minimization-and-cauchy-schwarz"}

::solution{key="lec08:pythagorean-theorem"}

## C.9 Orthogonal projections {id="orthogonal-projections"}

::solution{key="review:unit-vector-decomposition"}

::solution{key="ps09:prescribed-unitary-basis"}

::solution{key="lec08:weighted-polynomial-pairing"}

## C.10 Adjoints and isometries {id="adjoints-and-isometries"}

::solution{key="lec09:adjoint-verification"}

::solution{key="ps08:skew-adjoint-quadratic-form"}

::solution{key="ps08:self-adjoint-idempotent"}

::solution{key="ps09:self-adjoint-composition"}

::solution{key="review:complex-adjoint-classification"}

::solution{key="ps08:hermitian-trace-product"}

::solution{key="ps08:self-adjoint-complex-matrices"}

::solution{key="ps08:real-spaces-of-complex-matrices"}

::solution{key="review:adjoint-orthogonal-complements"}

::solution{key="ps08:kernel-complement-restriction"}

::solution{key="ps08:kernel-of-adjoint-composition"}

::solution{key="ps09:orthogonal-composition"}

::solution{key="review:orthogonal-matrix-columns"}

## C.11 The real spectral theorem {id="the-real-spectral-theorem"}

::solution{key="ps09:self-adjoint-converse"}

## C.12 Singular value decomposition {id="singular-value-decomposition"}

::solution{key="ps09:positive-definite-eigenvalues"}
