# Linear Algebra

Lucas Barbosa's graduate course notes for **Linear Algebra I** and **Linear
Algebra II**, typeset as a Tufte-style LaTeX book with margin notes, figures,
and shared exercise statements and solutions.

## Table of contents

- [Book outline](#book-outline)
- [Repository structure](#repository-structure)
- [Problem set placement map](#problem-set-placement-map)
- [Lecture exercise placement map](#lecture-exercise-placement-map)
- [Review exercise placement map](#review-exercise-placement-map)
- [Proof coverage](#proof-coverage)
- [Supplied sources and editorial review](#supplied-sources-and-editorial-review)
- [Calendar lecture audit](#calendar-lecture-audit)
- [Import supplied material](#import-supplied-material)
- [Build the notes](#build-the-notes)
- [Published PDFs](#published-pdfs)
- [Local customisation](#local-customisation)
- [Contributing](#contributing)
- [License and attribution](#license-and-attribution)
- [Changelog](#changelog)

## Book outline

The [Introduction](sections/front-matter/introduction.tex) asks when one
measurement is worth more than two. A three-pixel camera gives a neural
network an impossible counting problem. The [review examples](#linear-i-review)
explain why through a shear, a matrix and its kernel. The
[matrix hierarchy](#matrix-hierarchy) asks how to apply a transformation
a hundred times. A magnet, a quantum gate and a step in training show how
the same ideas apply beyond the plane.

### Part I

The first four chapter headings follow completed sessions on the
[MA-GY 7033 Fall 2026 course calendar](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/MA-GY7033Fall2026Calendar.html),
checked on September 29, 2026. Chapters 5–12 follow the later supplied photos
and PDFs. The topic files hold the supplied material, with subsections for
its individual definitions, examples, and arguments.

| Session                                                                               | Chapter                                                                                                                  | Topic headings                                                                                                                                                    |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| September 3, 2026                                                                     | [1. Vector spaces and bases](sections/linear-algebra-i/01-vector-spaces-and-bases/chapter.tex)                           | Vector spaces; linear combinations and bases                                                                                                                      |
| September 10, 2026                                                                    | [2. Matrices and vector coordinates](sections/linear-algebra-i/02-matrices-and-vector-coordinates/chapter.tex)           | Matrix multiplication; change of basis formula for vectors                                                                                                        |
| September 17, 2026                                                                    | [3. Linear equations and maps](sections/linear-algebra-i/03-linear-equations-and-maps/chapter.tex)                       | Systems of linear equations; linear functions and maps; change of basis formula for functions and maps                                                            |
| September 24, 2026                                                                    | [4. Kernel, image, and rank](sections/linear-algebra-i/04-kernel-image-and-rank/chapter.tex)                             | Kernel; image; rank; differentiation as an application                                                                                                            |
| October 1, 2026 (Week 5 supplied sources)                                             | [5. Multilinear algebra and determinants](sections/linear-algebra-i/05-multilinear-algebra-and-determinants/chapter.tex) | Oriented area and volume, permutations, antisymmetric multilinear functions, determinant, multiplicativity, column operations and invertibility                     |
| October 8, 2026 (Week 6 supplied sources)                                             | [6. Determinants of linear maps](sections/linear-algebra-i/06-determinants-of-linear-maps/chapter.tex)                   | Pullbacks and volume functions; endomorphism determinants; multiplicativity and singularity; transposes and systems; maps between different spaces                |
| October 15, 2026 (Week 7 sources, with the LEC06 lead-in and October 22 continuation) | [7. Eigenvalues and diagonalization](sections/linear-algebra-i/07-eigenvalues-and-diagonalization/chapter.tex)           | Eigenvalues and eigenspaces; characteristic polynomials and similarity; computations; complex eigenvalues; diagonalization; direct sums and transversality proofs |
| October 22, 2026 (filename), Lectures 8–9 | [8. Inner products and norms](sections/linear-algebra-i/08-inner-products-and-norms/chapter.tex) | Real and Hermitian pairings of vectors, functions and matrices, nondegeneracy, norms, angles, orthogonality and coordinate products |
| Lectures 8–10 | [9. Orthogonal projections](sections/linear-algebra-i/09-orthogonal-projections/chapter.tex) | Distances, polarization, orthogonal complements, Gram–Schmidt, Legendre polynomials and finite Fourier sums |
| Lectures 9–11 and Lucas's camera example | [10. Adjoints and isometries](sections/linear-algebra-i/10-adjoints-and-isometries/chapter.tex) | Adjoint matrices, self-adjointness and symmetry, kernels and images, isometries, orthonormal bases and the orthogonal group |
| Lectures 11–12 | [11. The real spectral theorem](sections/linear-algebra-i/11-real-spectral-theorem/chapter.tex) | Orthogonal diagonalization, real triangularization under splitting, the Rayleigh quotient and the spectral theorem |
| Lecture 12 | [12. Singular value decomposition](sections/linear-algebra-i/12-singular-value-decomposition/chapter.tex) | Nonnegative square roots, singular values and vectors, rectangular factorization, least squares and the pseudoinverse |

Chapter 5 was added at Lucas's request from the Week 5 photos and supplied October 1 PDF;
its headings follow that material. Chapters 6--7 were imported on October 22
from the supplied LEC06/LEC07 photos and October 8/15 PDFs, without fetching
calendar links. The six-page handwritten eigenvalue/inner-product continuation
was imported on October 28, completing the supplied Chapter 7 arguments and
adding Chapter 8. It has no printed lecture date; October 22 comes from its
filename. The later undated notebooks overlap. Chapter 9 ends with
recovering Fourier coefficients by projection. Chapter 10 asks which
linear measurements of a photograph can be recovered from two readings.
The camera's adjoint gives the weights on the pixels. Composing the camera
with its adjoint recovers the symmetric matrix from the Introduction.
The spectral theorem then supplies the orthonormal basis used for the
SVD in Chapter 12. Do not infer future
chapters or fetch linked lectures and assignments as book content unless Lucas
asks for their import.

At Lucas's request, §4.4 groups the already supplied differentiation
material with the exercise on polynomial differentiation. The differentiation
linearity argument comes from the September 17 handout, page 21;
it is not an additional September 24 calendar topic.

### Part II

[Reserved](sections/linear-algebra-ii/part.tex), with no inferred chapters.
Its input in `main.tex` remains commented out until course material is supplied.

### Appendices

- [Notation](sections/appendices/notation.tex)
- [Assumed knowledge](sections/appendices/assumed-knowledge.tex)
- [Solutions to exercises](sections/appendices/exercise-solutions.tex)
- [Formula sheet](sections/appendices/formula-sheet.tex)

Notation explains the current symbols, matrix indices, coordinate conventions,
composition order, and context-dependent uses of letters. Assumed knowledge
begins with Set theory, including the two-inclusion set-equality template
and proof tree, followed by a recall of injectivity, surjectivity,
and bijectivity with finite-set TikZ diagrams
and visual examples in real two- and three-dimensional spaces.
Appendix C repeats 79 exercises in book order, including 69 from nine
problem sets, four lecture exercises and six [review exercises](#review-exercise-placement-map).
Problem Sets 1–3, 6 and 8 still await solutions. All eleven problems
in Set 9 have solutions based on Lucas's review. The new steps in his
sketches are marked in review blue.
Lucas supplied the solutions for Problem Sets 4 and 7 and for Problem Set 5
Problems 1–6 and 8. The requested solution to Problem 7 uses column
expansion to obtain 65. Problem 8 retains the red review marks on
parts (a)–(e).

The inverse-map and weighted-pairing lecture exercises have pending
notices. IMG_9530 supplies the Pythagorean proof. The Lecture 9 adjoint
verification and its authorized solution precede Problem Set 8 in the
Chapter 10 group.

The formula sheet summarizes the existing bases, coordinates, maps, kernel,
image, rank, and differentiation material, with section links and hypotheses.
Its second page summarizes the supplied oriented-area, permutation, and
determinant formulas from Chapter 5.
The third page summarizes the supplied determinant properties, pullbacks,
eigenvalue criteria, similarity, diagonalization, and direct-sum formulas.
The fourth page covers real and Hermitian pairings, nondegeneracy,
lengths, angles and orthogonality. The fifth page moves from projections
and Fourier coefficients to adjoints, self-adjointness, isometries and matrix groups.
The sixth pairs the real spectral theorem with its application to the
SVD and least squares.
The [appendix changelog](sections/appendices/README.md#changelog) records
its scope and layout decisions.

## Repository structure

```text
main.tex                       Book entry point
formula-sheet.tex              Standalone entry sharing the formula appendix
preamble.tex                   Packages, typography, and page layout
macros.tex                     Shared notation, environments, and exercise links
bibliography.bib               Sources actually used in the book
sections/
  front-matter/                Copyright, introduction, and acknowledgements
  linear-algebra-i/
    part.tex                   Explicit chapter order
    01-vector-spaces-and-bases/
      chapter.tex              Chapter heading and explicit topic order
      01-vector-spaces.tex
      02-linear-combinations-and-bases.tex
    02-matrices-and-vector-coordinates/
    03-linear-equations-and-maps/
    04-kernel-image-and-rank/
      chapter.tex
      01-kernel.tex
      02-image.tex
      03-rank.tex
      04-differentiation.tex
    05-multilinear-algebra-and-determinants/
      chapter.tex
      01-oriented-area-and-volume.tex
      02-permutations.tex
      03-antisymmetric-multilinear-functions.tex
      04-determinant.tex
      05-basic-properties-of-the-determinant.tex
    06-determinants-of-linear-maps/
      chapter.tex              Pullbacks, determinants, properties, and systems
      01-pullbacks-and-volume-functions.tex
      02-determinants-of-endomorphisms.tex
      03-multiplicativity-and-singularity.tex
      04-transposes-and-linear-systems.tex
      05-maps-between-different-spaces.tex
    07-eigenvalues-and-diagonalization/
      chapter.tex              Eigenvalues, similarity, and eigenbases
      01-eigenvalues-and-eigenspaces.tex
      02-characteristic-polynomials-and-similarity.tex
      03-computing-eigenspaces.tex
      04-complex-eigenvalues.tex
      05-diagonalization.tex
      06-direct-sums.tex
    08-inner-products-and-norms/
      chapter.tex              Real and Hermitian inner products
      01-real-inner-products.tex
      02-examples-of-inner-products.tex
      03-nondegeneracy.tex
      04-norms-and-angles.tex
      05-orthogonality-and-coordinate-products.tex
    09-orthogonal-projections/
      chapter.tex              Projections and orthogonal expansions
      01-distances-and-polarization.tex
      02-orthogonal-complements-and-projections.tex
      03-finite-fourier-sums.tex
    10-adjoints-and-isometries/
      chapter.tex              Adjoints, symmetry and inner-product preservation
      01-adjoints.tex
      02-self-adjoint-maps-and-symmetry.tex
      03-kernels-and-images-of-adjoints.tex
      04-isometries.tex
      05-unitary-maps.tex
      06-orthogonal-group.tex
    11-real-spectral-theorem/
      chapter.tex              Orthonormal eigenbases
      01-orthogonal-diagonalization.tex
      02-schur-decomposition.tex
      03-rayleigh-quotient.tex
      04-spectral-theorem.tex
    12-singular-value-decomposition/
      chapter.tex              Orthogonal bases in two spaces
      01-nonnegative-square-roots.tex
      02-singular-values.tex
      03-singular-vectors.tex
      04-least-squares.tex
  linear-algebra-ii/part.tex    Reserved second course
  appendices/                  Notation, assumed knowledge, solutions, formula sheet
problems/template.tex          Empty standalone handout template
problems/psNN.tex               Standalone problem set
problems/psNN/NN-topic/
  problem.tex                  Shared statement, exercise label, and inline link
  solution.tex                 Shared supplied solution
problems/lecNN/NN-topic/        Shared lecture exercises with the same file pair
problems/review/NN-topic/       Additional exercises from Lucas's review
figures/                       Editable diagrams for supplied content
styles/                        Shared AMS bibliography styles and licences
images/                        Local supplied lecture images (ignored by Git)
build/                         Generated output and review artifacts (ignored)
Makefile                       Build, watch, and cleanup commands
AGENTS.md                      Source policy and repository conventions
CONTRIBUTING.md                 Contribution and problem set workflow
CUSTOMISATION.md               Portable and local editor settings
LICENSE                        Apache License, Version 2.0
LICENSE-CC-BY-NC-ND-4.0.txt      Licence for original text and illustrations
THIRD_PARTY_NOTICES.md          Retained layout attribution
```

Problem Set 4 uses `problems/ps04.tex` and five topic directories
under `problems/ps04/`. Its questions-only variant is
`problems/ps04-questions.tex`, which inputs the same statements without
solutions. Both handouts share one set number.
Problem Set 5 uses `problems/ps05.tex` and eight adjacent statement/solution
pairs under `problems/ps05/`. Its original determinant introduction is kept
in the handout; the column-expansion passage is shared with the book and
appendix because Problem 7 refers to that procedure.
Problem Set 6 uses `problems/ps06.tex` and six shared statement/solution pairs
under `problems/ps06/`. Its Tufte handout retains question order 1--6 and
the complete four-part true-or-false question, labelled (i)–(iv).
Problem Set 7 uses `problems/ps07.tex` and four shared statement/solution pairs
under `problems/ps07/`. The handout uses the author-corrected Linear Algebra I
heading and retains question order 1--4 and all point values.
Problem Set 8 uses [ps08.tex](problems/ps08.tex) and seven shared pairs under
`problems/ps08/`. Parts (i)–(iv) of its last question correspond to 7.1–7.4 in the PDF.
Problem Set 9 uses [ps09.tex](problems/ps09.tex) and eleven shared pairs under
`problems/ps09/`. Problem 7 links back to the map defined in Problem 6.
Explicit `\input` lists determine reading order. Topic files remain small so
transcription and revisions can be made without editing the whole book.

## Problem set placement map

The proof review of 22 December 2026 shortened the solutions to Set 4
Q1 and Q4, Set 5 Q8, Set 7 Q4 and Set 9 Q1. The changes await review.
Earlier approvals still apply to the unchanged passages.

In the [reader](https://xyzmaths.org/notes/linear-algebra/problems/) and
standalone sets, problems follow the supplied order. In the chapters and
Appendix C they are exercises with section-based numbers. For instance,
Problem Set 9, Problem 7 appears as Exercise 7.4.2. Use
`\autoref{ex:ps09:powers-of-i}` to refer to it. The original homework
titles, course numbers and question labels below identify the sources.
Use the handout stem `psNN` as the first part of each key. Preserve the
topic when an exercise moves to another chapter.

**Homeworks 1--3 are imported from the supplied PDFs**, preserved as
`images/supplied/homework-01.pdf`, `homework-02.pdf`, and `homework-03.pdf`.
Their 10, 12, and 6 questions all have shared statements, complete appendix
restatements, and pending solutions. The original handouts contain no supplied
solutions. The source records below identify Lucas's approved corrections.

**Homework 4, Problems 1–5,
is imported from the supplied two-page PDF.** All 21 subparts are preserved in
their original order. The source's missing final punctuation in Problem 3(b)
is corrected in the shared statement. Mathematical statements retain their
source wording, with editorial punctuation corrections. Exercise labels and line wrapping follow
the book's layout. The original PDF is preserved locally as
`images/supplied/homework-04.pdf`. **Homework 5, Problems 1–8, is imported
from its supplied two-page PDF**, including all five subparts of Problem 8.
Its source is preserved as `images/supplied/homework-05.pdf`; Problems 1–6 have
Lucas's supplied solutions, Problem 7 has an explicitly authorized solution,
and Problem 8 has a complete supplied solution, reviewed in red.
**Homework 6, Problems 1--6, is imported from its supplied two-page PDF**,
preserved as `images/supplied/homework-06.pdf`. All four subparts of Problem 3
remain together. Its eigenvalue questions are placed in Chapter 7, and every
solution is pending.
**Homework 7, Problems 1--4, is imported from its supplied two-page PDF**,
preserved as `images/supplied/homework-07.pdf`. All seven numbered subparts
remain with their complete original questions; Lucas supplied all four
solutions on October 30, with an authorized completion of 4.3's converse.
The source's Linear Algebra II header is a typo, corrected to Linear Algebra I
at Lucas's direction; the original source PDF remains unchanged.
**Homework 8, Problems 1–7**, is imported from the supplied two-page
Linear Algebra I PDF. All seven solutions are pending.
**Homework 9, Problems 1–11**, appears in Part I. Lucas's
[December review](#review-exercise-placement-map) supplies proofs and
sketches for all eleven problems. He requested completion of the sketches.
The [source record](#homework-9-source-coverage) preserves the original
course heading and identifies the four changes in review blue.
Other assignments linked on the calendar
are not imported; their question counts, statements, and solutions are not assumed.

Keep one row for every supplied question, including unused and deferred ones.
Record its course, original set and question numbers, both shared files,
assessed topic, chapter and section/subsection, appendix order, stable key, and
status. Do not add guessed questions or invented source paths as data rows.

| Course / original set and question           | Problem source                                                                      | Content assessed                                                                               | Book chapter and section/subsection                                                                | Appendix order | Solution source                                                                       | Stable key                                     | Status / reason                                                                                                                                                                          |
| -------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Linear Algebra I / HW1, Problem 1(a–d)       | [problem.tex](problems/ps01/01-axiom-consequences/problem.tex)                      | Uniqueness of zero and inverses, zero scalar products, negation, and cancellation              | 1, §1.1, Vector spaces, after the axioms                                                           | 1 (HW1 #1)     | [solution.tex](problems/ps01/01-axiom-consequences/solution.tex)                      | `ps01:axiom-consequences`                      | **Awaiting solution**; all four axiom-based proof requests and the scalar/vector zero distinction retained                                                                               |
| Linear Algebra I / HW1, Problem 2(a–b)       | [problem.tex](problems/ps01/02-positive-real-vector-space/problem.tex)              | Nonstandard vector operations on positive reals, dimension, and bases                          | 1, §1.2, Exercises on span, bases, and subspaces                                                   | 2 (HW1 #2)     | [solution.tex](problems/ps01/02-positive-real-vector-space/solution.tex)              | `ps01:positive-real-vector-space`              | **Awaiting solution**; both parts and permission to use powers and logarithms retained                                                                                                   |
| Linear Algebra I / HW1, Problem 3(a–b)       | [problem.tex](problems/ps01/03-span-and-containing-subspaces/problem.tex)           | Span as a subspace and the intersection of all containing subspaces                            | 1, §1.2, Exercises on span, bases, and subspaces                                                   | 3 (HW1 #3)     | [solution.tex](problems/ps01/03-span-and-containing-subspaces/solution.tex)           | `ps01:span-and-containing-subspaces`           | **Awaiting solution**; arbitrary, possibly empty or infinite subsets and empty combinations preserved                                                                                    |
| Linear Algebra I / HW1, Problem 4(a–b)       | [problem.tex](problems/ps01/04-parameter-dependent-span/problem.tex)                | Parameter-dependent bases, dimensions, linear equations, and coordinates                       | 1, §1.2, Exercises on span, bases, and subspaces                                                   | 4 (HW1 #4)     | [solution.tex](problems/ps01/04-parameter-dependent-span/solution.tex)                | `ps01:parameter-dependent-span`                | **Awaiting solution**; all parameter cases and the coordinate request kept together                                                                                                      |
| Linear Algebra I / HW1, Problem 5(a–b)       | [problem.tex](problems/ps01/05-affine-solution-set/problem.tex)                     | Homogeneous subspace, affine translate, and differences of solutions                           | 1, §1.2, Exercises on span, bases, and subspaces                                                   | 5 (HW1 #5)     | [solution.tex](problems/ps01/05-affine-solution-set/solution.tex)                     | `ps01:affine-solution-set`                     | **Awaiting solution**; complete paired homogeneous and affine sets retained                                                                                                              |
| Linear Algebra I / HW1, Problem 6(a–c)       | [problem.tex](problems/ps01/06-polynomial-interpolation/problem.tex)                | Interpolation polynomials, basis, reconstruction, and prescribed values                        | 1, §1.2, Exercises on span, bases, and subspaces                                                   | 6 (HW1 #6)     | [solution.tex](problems/ps01/06-polynomial-interpolation/solution.tex)                | `ps01:polynomial-interpolation`                | **Awaiting solution**; all three subparts and polynomial-space conventions retained                                                                                                      |
| Linear Algebra I / HW1, Problem 7(a–b)       | [problem.tex](problems/ps01/07-recursive-sequences/problem.tex)                     | Vector space of recursive sequences, basis, dimension, and finite support                      | 1, §1.2, Exercises on span, bases, and subspaces                                                   | 7 (HW1 #7)     | [solution.tex](problems/ps01/07-recursive-sequences/solution.tex)                     | `ps01:recursive-sequences`                     | **Awaiting solution**; infinite-sequence domain, componentwise operations, and initial-value hint retained                                                                               |
| Linear Algebra I / HW1, Problem 8(a–b)       | [problem.tex](problems/ps01/08-intersections-and-sums/problem.tex)                  | Bases and dimensions of intersections and sums of concrete subspaces                           | 1, §1.2, Exercises on span, bases, and subspaces                                                   | 8 (HW1 #8)     | [solution.tex](problems/ps01/08-intersections-and-sums/solution.tex)                  | `ps01:intersections-and-sums`                  | **Awaiting solution**; direct proof requested without assuming a dimension formula for sums                                                                                              |
| Linear Algebra I / HW1, Problem 9(a–c)       | [problem.tex](problems/ps01/09-basis-extension/problem.tex)                         | Basis extension, finite-dimensional basis criteria, and equal-dimensional subspaces            | 1, §1.2, Exercises on span, bases, and subspaces                                                   | 9 (HW1 #9)     | [solution.tex](problems/ps01/09-basis-extension/solution.tex)                         | `ps01:basis-extension`                         | **Awaiting solution**; prerequisite comparison theorem stated with Lucas's authorization; infinite-dimensional counterexample request retained                                           |
| Linear Algebra I / HW1, Problem 10(a–e)      | [problem.tex](problems/ps01/10-span-and-independence-assertions/problem.tex)        | Independence, unions, intersections, cardinality, and span assertions                          | 1, §1.2, Exercises on span, bases, and subspaces                                                   | 10 (HW1 #10)   | [solution.tex](problems/ps01/10-span-and-independence-assertions/solution.tex)        | `ps01:span-and-independence-assertions`        | **Awaiting solution**; five true-or-false statements remain one exercise, with proofs or counterexamples pending                                                                         |
| Linear Algebra I / HW2, Problem 1            | [problem.tex](problems/ps02/01-matrix-product-entries/problem.tex)                  | Matrix-product entry formula, dimensions, and row/column indices                               | 2, §2.1, Exercises on matrix multiplication                                                        | 13 (HW2 #1)    | [solution.tex](problems/ps02/01-matrix-product-entries/solution.tex)                  | `ps02:matrix-product-entries`                  | **Awaiting solution**; follows the column-wise product definition authorized by Lucas                                                                                                    |
| Linear Algebra I / HW2, Problem 2            | [problem.tex](problems/ps02/02-matrix-product-associativity/problem.tex)            | Associativity from the matrix-product entry formula                                            | 2, §2.1, Exercises on matrix multiplication, after HW2 Problem 1                                   | 14 (HW2 #2)    | [solution.tex](problems/ps02/02-matrix-product-associativity/solution.tex)            | `ps02:matrix-product-associativity`            | **Awaiting solution**; internal exercise reference replaces the source's relative formula reference                                                                                      |
| Linear Algebra I / HW2, Problem 3(a–b)       | [problem.tex](problems/ps02/03-block-shear-inverses/problem.tex)                    | Block products and construction of a two-sided inverse                                         | 2, §2.1, Exercises on matrix multiplication                                                        | 15 (HW2 #3)    | [solution.tex](problems/ps02/03-block-shear-inverses/solution.tex)                    | `ps02:block-shear-inverses`                    | **Awaiting solution**; both block matrices and subparts preserved                                                                                                                        |
| Linear Algebra I / HW2, Problem 4(a–b)       | [problem.tex](problems/ps02/04-characterizing-the-identity/problem.tex)             | Universal identity action versus action on one nonzero matrix                                  | 2, §2.1, Exercises on matrix multiplication                                                        | 16 (HW2 #4)    | [solution.tex](problems/ps02/04-characterizing-the-identity/solution.tex)             | `ps02:characterizing-the-identity`             | **Awaiting solution**; all size hypotheses and the r=1 question retained                                                                                                                 |
| Linear Algebra I / HW2, Problem 5(a–b)       | [problem.tex](problems/ps02/05-matrix-product-bilinearity/problem.tex)              | Linearity of matrix multiplication in each factor                                              | 3, §3.2, The vector space of linear maps                                                           | 22 (HW2 #5)    | [solution.tex](problems/ps02/05-matrix-product-bilinearity/solution.tex)              | `ps02:matrix-product-bilinearity`              | **Awaiting solution**; Lucas approved correcting the fixed right factor in (b) to a q-by-r matrix                                                                                        |
| Linear Algebra I / HW2, Problem 6(a–f)       | [problem.tex](problems/ps02/06-matrix-commutation/problem.tex)                      | Compatible products, noncommutativity, matrix units, and universal/diagonal commutation        | 2, §2.1, Exercises on matrix multiplication                                                        | 17 (HW2 #6)    | [solution.tex](problems/ps02/06-matrix-commutation/solution.tex)                      | `ps02:matrix-commutation`                      | **Awaiting solution**; all six subparts and hint intact; Lucas approved the reference to (e) in (f)                                                                                      |
| Linear Algebra I / HW2, Problem 7(a–b)       | [problem.tex](problems/ps02/07-zero-products/problem.tex)                           | Square-zero matrices and order-sensitive zero products                                         | 2, §2.1, Exercises on matrix multiplication                                                        | 18 (HW2 #7)    | [solution.tex](problems/ps02/07-zero-products/solution.tex)                           | `ps02:zero-products`                           | **Awaiting solution**; both two-by-two matrix requests retained                                                                                                                          |
| Linear Algebra I / HW2, Problem 8            | [problem.tex](problems/ps02/08-upper-triangular-subspace/problem.tex)               | Upper triangular subspace, dimension, and multiplicative closure                               | 2, §2.1, Exercises on matrix multiplication                                                        | 19 (HW2 #8)    | [solution.tex](problems/ps02/08-upper-triangular-subspace/solution.tex)               | `ps02:upper-triangular-subspace`               | **Awaiting solution**; entire subspace/dimension/product question remains together                                                                                                       |
| Linear Algebra I / HW2, Problem 9(a–f)       | [problem.tex](problems/ps02/09-two-by-two-matrix-identities/problem.tex)            | Commutator, centralizer, intertwiner equation, powers, and inverse construction                | 2, §2.1, Exercises on matrix multiplication                                                        | 20 (HW2 #9)    | [solution.tex](problems/ps02/09-two-by-two-matrix-identities/solution.tex)            | `ps02:two-by-two-matrix-identities`            | **Awaiting solution**; all six parts preserved; Lucas approved the real/complex field restriction                                                                                        |
| Linear Algebra I / HW2, Problem 10           | [problem.tex](problems/ps02/10-inverse-uniqueness-and-products/problem.tex)         | Uniqueness of inverses and inversion of a product                                              | 3, §3.3, Invertible maps and inverse matrices                                                      | 26 (HW2 #10)   | [solution.tex](problems/ps02/10-inverse-uniqueness-and-products/solution.tex)         | `ps02:inverse-uniqueness-and-products`         | **Awaiting solution**; full definition and both proof requests retained                                                                                                                  |
| Linear Algebra I / HW2, Problem 11(a–c)      | [problem.tex](problems/ps02/11-one-sided-inverses/problem.tex)                      | Independent columns, square bases, and one-sided inverses                                      | 3, §3.3, Invertible maps and inverse matrices, after HW2 Problem 10                                | 27 (HW2 #11)   | [solution.tex](problems/ps02/11-one-sided-inverses/solution.tex)                      | `ps02:one-sided-inverses`                      | **Awaiting solution**; all three parts retained after basis and inverse prerequisites                                                                                                    |
| Linear Algebra I / HW2, Problem 12(a–c)      | [problem.tex](problems/ps02/12-inconsistent-system/problem.tex)                     | Inconsistency, matrix form, solvable right-hand sides, and uniqueness                          | 3, §3.1, Normalized systems                                                                        | 21 (HW2 #12)   | [solution.tex](problems/ps02/12-inconsistent-system/solution.tex)                     | `ps02:inconsistent-system`                     | **Awaiting solution**; same supplied system retained; Lucas approved the real/complex field restriction                                                                                  |
| Linear Algebra I / HW3, Problem 1(a–b)       | [problem.tex](problems/ps03/01-polynomial-differentiation-powers/problem.tex)       | Matrices of differentiation and its square on cubic polynomials                                | 4, §4.4, Polynomial differentiation, before HW4 Problem 5                                          | 34 (HW3 #1)    | [solution.tex](problems/ps03/01-polynomial-differentiation-powers/solution.tex)       | `ps03:polynomial-differentiation-powers`       | **Awaiting solution**; Lucas approved specializing the source's general polynomial basis to n=3                                                                                          |
| Linear Algebra I / HW3, Problem 2            | [problem.tex](problems/ps03/02-continuous-functions-infinite-dimension/problem.tex) | Infinite dimension of the space of continuous real functions                                   | 1, §1.2, Exercises on span, bases, and subspaces                                                   | 12 (HW3 #2)    | [solution.tex](problems/ps03/02-continuous-functions-infinite-dimension/solution.tex) | `ps03:continuous-functions-infinite-dimension` | **Awaiting solution**; statement included after bases beyond finite dimension                                                                                                            |
| Linear Algebra I / HW3, Problem 3            | [problem.tex](problems/ps03/03-shift-map-powers/problem.tex)                        | Basis-prescribed shift map and powers of its matrix                                            | 3, §3.3, Composition                                                                               | 23 (HW3 #3)    | [solution.tex](problems/ps03/03-shift-map-powers/solution.tex)                        | `ps03:shift-map-powers`                        | **Awaiting solution**; basis images and nonzero/zero power conditions retained                                                                                                           |
| Linear Algebra I / HW3, Problem 4            | [problem.tex](problems/ps03/04-prescribed-nilpotence-index/problem.tex)             | Construction of a matrix with prescribed nilpotence index                                      | 3, §3.3, Composition, after HW3 Problem 3                                                          | 24 (HW3 #4)    | [solution.tex](problems/ps03/04-prescribed-nilpotence-index/solution.tex)             | `ps03:prescribed-nilpotence-index`             | **Awaiting solution**; Lucas approved m≥2 to resolve the source's incompatible m=1 case                                                                                                  |
| Linear Algebra I / HW3, Problem 5(a–b)       | [problem.tex](problems/ps03/05-modified-bases-and-dependence/problem.tex)           | Bases formed by vector sums and preservation of dependence                                     | 1, §1.2, Exercises on span, bases, and subspaces                                                   | 11 (HW3 #5)    | [solution.tex](problems/ps03/05-modified-bases-and-dependence/solution.tex)           | `ps03:modified-bases-and-dependence`           | **Awaiting solution**; both real-vector-space subparts preserved                                                                                                                         |
| Linear Algebra I / HW3, Problem 6(a–e)       | [problem.tex](problems/ps03/06-kernel-image-and-adapted-bases/problem.tex)          | Kernel/image subspaces, adapted bases, rank–nullity, and block matrix                          | 4, §4.3, Using the identity L(E)=FM, after HW4 Problem 4                                           | 33 (HW3 #6)    | [solution.tex](problems/ps03/06-kernel-image-and-adapted-bases/solution.tex)          | `ps03:kernel-image-and-adapted-bases`          | **Awaiting solution**. Retain all five parts, the image-first order and Lucas's definition k=dim K. Review 18 asks for (v) without rank–nullity. |
| Linear Algebra I / HW4, Problem 1(a–d)       | [problem.tex](problems/ps04/01-kernel-image-and-rank/problem.tex)                   | Kernel/image bases, nullity, rank, injectivity, surjectivity                                   | 4, §4.3, Adapted bases and rank–nullity, after the theorem                                         | 29 (HW4 #1)    | [solution.tex](problems/ps04/01-kernel-image-and-rank/solution.tex)                   | `ps04:kernel-image-and-rank`                   | **Included**; supplied solution (a–d)                                                                                                                                                    |
| Linear Algebra I / HW4, Problem 2(a–d)       | [problem.tex](problems/ps04/02-rank-nullity/problem.tex)                            | Rank–nullity and dimension criteria                                                            | 4, §4.3, Isomorphisms                                                                              | 30 (HW4 #2)    | [solution.tex](problems/ps04/02-rank-nullity/solution.tex)                            | `ps04:rank-nullity`                            | **Included**; supplied solution (a–d)                                                                                                                                                    |
| Linear Algebra I / HW4, Problem 3(a–d)       | [problem.tex](problems/ps04/03-prescribed-kernel-and-image/problem.tex)             | Constructing a map with prescribed kernel and image                                            | 4, §4.3, A matrix adapted to the kernel and image, after the fundamental example                   | 31 (HW4 #3)    | [solution.tex](problems/ps04/03-prescribed-kernel-and-image/solution.tex)             | `ps04:prescribed-kernel-and-image`             | **Included**; supplied solution (a–d)                                                                                                                                                    |
| Linear Algebra I / HW4, Problem 4(a–e)       | [problem.tex](problems/ps04/04-adapted-bases/problem.tex)                           | Adapted bases and the identity L(E) = FM                                                       | 4, §4.3, Using the identity L(E) = FM, after the worked example                                    | 32 (HW4 #4)    | [solution.tex](problems/ps04/04-adapted-bases/solution.tex)                           | `ps04:adapted-bases`                           | **Included**; supplied solution (a–e)                                                                                                                                                    |
| Linear Algebra I / HW4, Problem 5(a–d)       | [problem.tex](problems/ps04/05-polynomial-differentiation/problem.tex)              | Polynomial differentiation, kernel/image, matrices, and adapted bases                          | 4, §4.4, Differentiation as a linear map → Polynomial differentiation                              | 35 (HW4 #5)    | [solution.tex](problems/ps04/05-polynomial-differentiation/solution.tex)              | `ps04:polynomial-differentiation`              | **Included**; supplied solution (a–d)                                                                                                                                                    |
| Linear Algebra I / HW5, Problem 1            | [problem.tex](problems/ps05/01-bilinear-antisymmetry/problem.tex)                   | Equal-input vanishing implies bilinear antisymmetry over R                                     | 5, §5.1, Oriented area and bilinearity, before the proposition on oriented area                    | 36 (HW5 #1)    | [solution.tex](problems/ps05/01-bilinear-antisymmetry/solution.tex)                   | `ps05:bilinear-antisymmetry`                   | **Included**; Lucas's supplied solution                                                                                                                                                  |
| Linear Algebra I / HW5, Problem 2            | [problem.tex](problems/ps05/02-two-by-two-determinant/problem.tex)                  | Two-by-two determinant from multilinearity                                                     | 5, §5.4, Computing a determinant                                                                   | 37 (HW5 #2)    | [solution.tex](problems/ps05/02-two-by-two-determinant/solution.tex)                  | `ps05:two-by-two-determinant`                  | **Included**; Lucas's supplied solution with the requested geometric interpretation; related calculation appears in §5.1                                                                 |
| Linear Algebra I / HW5, Problem 3            | [problem.tex](problems/ps05/03-negating-a-matrix/problem.tex)                       | Determinant under negation of all columns                                                      | 5, §5.4, Changing the columns                                                                      | 41 (HW5 #3)    | [solution.tex](problems/ps05/03-negating-a-matrix/solution.tex)                       | `ps05:negating-a-matrix`                       | **Included**; Lucas's supplied solution, reviewed October 7                                                                                                                              |
| Linear Algebra I / HW5, Problem 4            | [problem.tex](problems/ps05/04-three-by-three-triangular-determinant/problem.tex)   | Three-by-three upper triangular determinant                                                    | 5, §5.4, Computing a determinant                                                                   | 38 (HW5 #4)    | [solution.tex](problems/ps05/04-three-by-three-triangular-determinant/solution.tex)   | `ps05:three-by-three-triangular-determinant`   | **Included**; Lucas's supplied solution, reviewed October 7                                                                                                                              |
| Linear Algebra I / HW5, Problem 5            | [problem.tex](problems/ps05/05-upper-triangular-determinant/problem.tex)            | General upper triangular determinant and column-expansion process                              | 5, §5.4, Computing a determinant                                                                   | 39 (HW5 #5)    | [solution.tex](problems/ps05/05-upper-triangular-determinant/solution.tex)            | `ps05:upper-triangular-determinant`            | **Included**; Lucas's supplied solution with the diagonal-selection argument made explicit in the authorized review                                                                      |
| Linear Algebra I / HW5, Problem 6            | [problem.tex](problems/ps05/06-column-addition/problem.tex)                         | Adding a multiple of another column preserves the determinant                                  | 5, §5.4, Changing the columns                                                                      | 42 (HW5 #6)    | [solution.tex](problems/ps05/06-column-addition/solution.tex)                         | `ps05:column-addition`                         | **Included**; Lucas's supplied solution, corrected to cover all j ≠ k; original field F retained                                                                                         |
| Linear Algebra I / HW5, Problem 7            | [problem.tex](problems/ps05/07-four-by-four-determinant/problem.tex)                | Four-by-four determinant using the supplied computation procedure                              | 5, §5.4, Computing a determinant                                                                   | 40 (HW5 #7)    | [solution.tex](problems/ps05/07-four-by-four-determinant/solution.tex)                | `ps05:four-by-four-determinant`                | **Included**; adapted from Lucas's two supplied photos at his request, using successive column additions and the triangular diagonal product; arithmetic corrected and value 65 verified |
| Linear Algebra I / HW5, Problem 8(a–e)       | [problem.tex](problems/ps05/08-permutation-matrices/problem.tex)                    | Permutation matrices, column reordering, linear action, composition, and determinant sign      | 5, §5.4, Permutation matrices, after the determinant definition and §5.2 permutation prerequisites | 43 (HW5 #8)    | [solution.tex](problems/ps05/08-permutation-matrices/solution.tex)                    | `ps05:permutation-matrices`                    | **Included**; Lucas's complete supplied solution (a–e), reviewed with corrections and added justifications in red on October 8; all five question subparts remain together               |
| Linear Algebra I / HW6, Problem 1            | [problem.tex](problems/ps06/01-triangular-matrix-eigenvectors/problem.tex)          | Eigenvectors of an upper triangular matrix with a repeated eigenvalue                          | 7, §7.3, Diagonal and triangular matrices                                                          | 47 (HW6 #1)    | [solution.tex](problems/ps06/01-triangular-matrix-eigenvectors/solution.tex)          | `ps06:triangular-matrix-eigenvectors`          | **Awaiting solution**; complete statement included                                                                                                                                       |
| Linear Algebra I / HW6, Problem 2            | [problem.tex](problems/ps06/02-eigenvectors-in-a-basis/problem.tex)                 | Solving the eigenvector equation directly in basis coordinates                                 | 7, §7.3, Diagonal and triangular matrices, after HW6 Problem 1                                     | 48 (HW6 #2)    | [solution.tex](problems/ps06/02-eigenvectors-in-a-basis/solution.tex)                 | `ps06:eigenvectors-in-a-basis`                 | **Awaiting solution**; basis images and superscript coefficients preserved; implicit linearity flagged in the source record                                                              |
| Linear Algebra I / HW6, Problem 3 (3.1--3.4) | [problem.tex](problems/ps06/03-eigenvalue-true-or-false/problem.tex)                | Eigenvector scaling, field-dependent eigenvalue existence, similarity, and its converse        | 7, §7.4, Roots and multiplicities, after all four prerequisites                                    | 52 (HW6 #3)    | [solution.tex](problems/ps06/03-eigenvalue-true-or-false/solution.tex)                | `ps06:eigenvalue-true-or-false`                | **Awaiting solution**; all four true-or-false subparts remain one exercise; field qualifications are not silently changed                                                                |
| Linear Algebra I / HW6, Problem 4            | [problem.tex](problems/ps06/04-sums-of-eigenvectors/problem.tex)                    | Conditions for the sum of two eigenvectors to be an eigenvector                                | 7, §7.1, after the matrix eigenvector correspondence                                             | 46 (HW6 #4)    | [solution.tex](problems/ps06/04-sums-of-eigenvectors/solution.tex)                    | `ps06:sums-of-eigenvectors`                    | **Awaiting solution**; necessary and sufficient conditions and resulting eigenvalue retained                                                                                             |
| Linear Algebra I / HW6, Problem 5            | [problem.tex](problems/ps06/05-rotation-eigenvalues/problem.tex)                    | Real rotation matrices and possibly complex eigenvalues and eigenvectors                       | 7, §7.4, Returning to the rotation example, after the quarter-turn computation                     | 51 (HW6 #5)    | [solution.tex](problems/ps06/05-rotation-eigenvalues/solution.tex)                    | `ps06:rotation-eigenvalues`                    | **Awaiting solution**; arbitrary real angle and complex option preserved                                                                                                                 |
| Linear Algebra I / HW6, Problem 6            | [problem.tex](problems/ps06/06-nilpotent-eigenvalues/problem.tex)                   | Eigenvalues of nilpotent linear transformations                                                | 7, §7.5, Failure of diagonalization, after the supplied nilpotent examples                         | 54 (HW6 #6)    | [solution.tex](problems/ps06/06-nilpotent-eigenvalues/solution.tex)                   | `ps06:nilpotent-eigenvalues`                   | **Awaiting solution**; definition and proof request preserved, with source wording and missing nonzero-space hypothesis flagged                                                          |
| Linear Algebra I / HW7, Problem 1 (1.1--1.2) | [problem.tex](problems/ps07/01-coordinate-inner-products/problem.tex)               | Testing bilinearity, symmetry, and positive definiteness of coordinate formulas                | 8, §8.1, Testing the defining properties                                                           | 56 (HW7 #1)    | [solution.tex](problems/ps07/01-coordinate-inner-products/solution.tex)               | `ps07:coordinate-inner-products`               | **Included** with Lucas's supplied solutions; opposite-sign observation and linearity notation clarified                                                                                 |
| Linear Algebra I / HW7, Problem 2 (2.1--2.2) | [problem.tex](problems/ps07/02-tensor-inner-products/problem.tex)                   | Testing bilinear tensors from values on a basis                                                | 8, §8.1, Testing the defining properties                                                           | 57 (HW7 #2)    | [solution.tex](problems/ps07/02-tensor-inner-products/solution.tex)                   | `ps07:tensor-inner-products`                   | **Included** with Lucas's supplied solutions to both tensor tests                                                                                                                        |
| Linear Algebra I / HW7, Problem 3            | [problem.tex](problems/ps07/03-disjoint-subspaces-independence/problem.tex)         | Independence of nonzero vectors from two subspaces with zero intersection                      | 7, §7.6, Transversal subspaces, after the two-subspace argument                                    | 55 (HW7 #3)    | [solution.tex](problems/ps07/03-disjoint-subspaces-independence/solution.tex)         | `ps07:disjoint-subspaces-independence`         | **Included** with Lucas's supplied zero-intersection argument; both vectors are nonzero                                                                                                  |
| Linear Algebra I / HW7, Problem 4 (4.1--4.3) | [problem.tex](problems/ps07/04-minimization-and-cauchy-schwarz/problem.tex)         | Quadratic norm minimization and the squared Cauchy--Schwarz inequality with its equality cases | 8, §8.4, A minimization problem, before the Cauchy–Schwarz theorem                                 | 60 (HW7 #4)    | [solution.tex](problems/ps07/04-minimization-and-cauchy-schwarz/solution.tex)         | `ps07:minimization-and-cauchy-schwarz`         | **Included** with Lucas's supplied solutions to all three parts and his explicitly authorized completion for w=sv, including s=0                                                         |
| Linear Algebra I / HW8, Problem 1 | [problem.tex](problems/ps08/01-skew-adjoint-quadratic-form/problem.tex) | Skew-adjointness and the real quadratic form | 10, §10.2, A change of sign, a projection and a product | 66 (HW8 #1) | [solution.tex](problems/ps08/01-skew-adjoint-quadratic-form/solution.tex) | `ps08:skew-adjoint-quadratic-form` | **Awaiting solution** |
| Linear Algebra I / HW8, Problem 2 | [problem.tex](problems/ps08/02-self-adjoint-idempotent/problem.tex) | Orthogonality for a self-adjoint idempotent | 10, §10.2, A change of sign, a projection and a product | 67 (HW8 #2) | [solution.tex](problems/ps08/02-self-adjoint-idempotent/solution.tex) | `ps08:self-adjoint-idempotent` | **Awaiting solution** |
| Linear Algebra I / HW8, Problem 3 | [problem.tex](problems/ps08/03-kernel-complement-restriction/problem.tex) | Bijection from the kernel complement onto the image | 10, §10.3, Kernels and images of adjoints | 74 (HW8 #3) | [solution.tex](problems/ps08/03-kernel-complement-restriction/solution.tex) | `ps08:kernel-complement-restriction` | **Awaiting solution** |
| Linear Algebra I / HW8, Problem 4 | [problem.tex](problems/ps08/04-kernel-of-adjoint-composition/problem.tex) | Kernel of the composition of a map with its adjoint | 10, §10.3, Kernels and images of adjoints | 75 (HW8 #4) | [solution.tex](problems/ps08/04-kernel-of-adjoint-composition/solution.tex) | `ps08:kernel-of-adjoint-composition` | **Awaiting solution** |
| Linear Algebra I / HW8, Problem 5 | [problem.tex](problems/ps08/05-hermitian-trace-product/problem.tex) | Hermitian trace product on rectangular complex matrices | 10, §10.2, The complex case | 70 (HW8 #5) | [solution.tex](problems/ps08/05-hermitian-trace-product/solution.tex) | `ps08:hermitian-trace-product` | **Awaiting solution** |
| Linear Algebra I / HW8, Problem 6 | [problem.tex](problems/ps08/06-self-adjoint-complex-matrices/problem.tex) | Failure of self-adjoint matrices to form a complex vector space | 10, §10.2, The complex case | 71 (HW8 #6) | [solution.tex](problems/ps08/06-self-adjoint-complex-matrices/solution.tex) | `ps08:self-adjoint-complex-matrices` | **Awaiting solution** |
| Linear Algebra I / HW8, Problem 7 (7.1–7.4) | [problem.tex](problems/ps08/07-real-spaces-of-complex-matrices/problem.tex) | Real bases, subspaces, dimension, and multiplication by *i* | 10, §10.2, The complex case | 72 (HW8 #7) | [solution.tex](problems/ps08/07-real-spaces-of-complex-matrices/solution.tex) | `ps08:real-spaces-of-complex-matrices` | **Awaiting solution** |
| Linear Algebra I / HW9, Problem 1 | [problem.tex](problems/ps09/01-symmetric-products/problem.tex) | Products of noncommuting symmetric matrices | 6, §6.4, Transpose | 45 (HW9 #1) | [solution.tex](problems/ps09/01-symmetric-products/solution.tex) | `ps09:symmetric-products` | **Included**. Lucas's review Problems 4 and 5 supply the criterion and counterexample. |
| Linear Algebra I / HW9, Problem 2 | [problem.tex](problems/ps09/02-self-adjoint-composition/problem.tex) | Composition of self-adjoint maps | 10, §10.2, A change of sign, a projection and a product | 68 (HW9 #2) | [solution.tex](problems/ps09/02-self-adjoint-composition/solution.tex) | `ps09:self-adjoint-composition` | **Included**. Review 6 uses the matrices from Problem 1. The calculation is in review blue. |
| Linear Algebra I / HW9, Problem 3 | [problem.tex](problems/ps09/03-orthogonal-composition/problem.tex) | Composition of orthogonal maps | 10, §10.5, Orthonormal bases and linear isometries | 76 (HW9 #3) | [solution.tex](problems/ps09/03-orthogonal-composition/solution.tex) | `ps09:orthogonal-composition` | **Included**. Review 7 completed in blue with the adjoint calculation and a dimension-free verification. |
| Linear Algebra I / HW9, Problem 4 | [problem.tex](problems/ps09/04-invertible-composition/problem.tex) | Invertibility of a composition and its factors | 6, §6.3, Invertibility and zero determinant | 44 (HW9 #4) | [solution.tex](problems/ps09/04-invertible-composition/solution.tex) | `ps09:invertible-composition` | **Included**. Lucas's review Problem 8 uses multiplicativity of the determinant. Finite dimension in review blue. |
| Linear Algebra I / HW9, Problem 5 (5.1–5.2) | [problem.tex](problems/ps09/05-nilpotent-inverse/problem.tex) | Geometric sum for a nilpotent matrix and a triangular inverse | 3, §3.3, Invertible maps and inverse matrices | 28 (HW9 #5) | [solution.tex](problems/ps09/05-nilpotent-inverse/solution.tex) | `ps09:nilpotent-inverse` | **Included**. Review 9.1–9.2. The corrected claim in (i) and the two products checking the inverse in (ii) are in review blue. |
| Linear Algebra I / HW9, Problem 6 (6.1) | [problem.tex](problems/ps09/06-complex-matrix-isomorphism/problem.tex) | Real matrix representation of complex numbers and multiplication | 7, §7.4, Complex arithmetic | 49 (HW9 #6) | [solution.tex](problems/ps09/06-complex-matrix-isomorphism/solution.tex) | `ps09:complex-matrix-isomorphism` | **Included**. Review 10.1 supplies the product. The linearity and bijection checks are in review blue. |
| Linear Algebra I / HW9, Problem 7 | [problem.tex](problems/ps09/07-powers-of-i/problem.tex) | Powers of the imaginary unit and its matrix | 7, §7.4, Complex arithmetic, after Problem 6 | 50 (HW9 #7) | [solution.tex](problems/ps09/07-powers-of-i/solution.tex) | `ps09:powers-of-i` | **Included**. Review 11 covers the zero power and all four remainders. |
| Linear Algebra I / HW9, Problem 8 | [problem.tex](problems/ps09/08-inverse-eigenvalues/problem.tex) | Inversion in an eigenbasis | 7, §7.5, Diagonalization | 53 (HW9 #8) | [solution.tex](problems/ps09/08-inverse-eigenvalues/solution.tex) | `ps09:inverse-eigenvalues` | **Included**. Review 12 completed in blue by testing both composites on the basis. |
| Linear Algebra I / HW9, Problem 9 | [problem.tex](problems/ps09/09-self-adjoint-converse/problem.tex) | Self-adjointness from an orthonormal eigenbasis with real eigenvalues | 11, §11.4, What symmetry adds to diagonalization | 78 (HW9 #9) | [solution.tex](problems/ps09/09-self-adjoint-converse/solution.tex) | `ps09:self-adjoint-converse` | **Included**. Review 13. Finite dimension and the expansion of both pairings are in review blue. |
| Linear Algebra I / HW9, Problem 10 | [problem.tex](problems/ps09/10-positive-definite-eigenvalues/problem.tex) | Positive definiteness and positive eigenvalues | 12, §12.1, Square roots of nonnegative maps | 79 (HW9 #10) | [solution.tex](problems/ps09/10-positive-definite-eigenvalues/solution.tex) | `ps09:positive-definite-eigenvalues` | **Included**. Review 14. Finite dimension and the expansion for an arbitrary vector are in review blue. |
| Linear Algebra I / HW9, Problem 11 | [problem.tex](problems/ps09/11-prescribed-unitary-basis/problem.tex) | Choosing an inner product for a prescribed basis | 9, §9.2, Extending an orthonormal basis | 63 (HW9 #11) | [solution.tex](problems/ps09/11-prescribed-unitary-basis/solution.tex) | `ps09:prescribed-unitary-basis` | **Included**. Review 15 derives the formula from the basis. The checks of the inner-product axioms are in review blue. |

Use **Included**, **Not yet included**, **Deferred**, or **Awaiting solution**.
Record the reason and intended destination for a deferred question when known.
If a solution has not been supplied, mark it as pending in the shared solution
file and map; do not manufacture a proof. An included statement must still have
its complete appendix restatement, followed by its supplied solution or an
explicit pending notice.

Each question lives in `problems/psNN/NN-topic/problem.tex`, with the adjacent
`solution.tex`. There is no `exercises/` directory. The statement contains
`\label{ex:psNN:topic}` and `\solutionlink{psNN:topic}` inside the shared
`exercise` environment. The stable key gives labels `ex:<key>` and `sol:<key>`.

- The handout inputs each `problem.tex`, then its `solution.tex`, in original
  assignment order. Its question numbering follows the assignment.
- The requested questions-only variant inputs each `problem.tex` in the
  same order, with the same original numbering and no solution inputs.
- A book topic inputs only `problem.tex`, once, where its prerequisites are
  available. The book uses its own section-based exercise numbering.
- The appendix repeats the complete shared statement before its solution,
  once, in the same order as the book exercises. Group entries by book chapter.

For each appendix entry, use this pattern, replacing the schematic key and
paths with existing supplied sources:

```tex
\solutionheading{psNN:topic}
\begin{restatedproblem}
  \input{problems/psNN/NN-topic/problem}
\end{restatedproblem}
\input{problems/psNN/NN-topic/solution}
```

`\solutionheading` selects the original book exercise number. `restatedproblem`
keeps the bold inline exercise heading, links that number back to the original,
creates the `sol:<key>` anchor, and suppresses duplicate numbering, labels, and
solution links. Place `\solutionlink` after the complete statement and any hints,
before `\end{exercise}`. It creates an italic inline link in the main book
and is suppressed in handouts. Later mentions cross-reference the
existing exercise instead of including it again.

Let exercise statements and solutions flow naturally in the solutions appendix
and standalone handouts, including the questions-only variant. Do not force
page breaks between questions, statements and solutions, or solution subparts.
Keep other handout-specific layout in its entry file, or wrap a necessary local
hint in `\handoutonly{...}` inside a shared solution. Never copy statement,
solution, or diagram source into a second location.

Update the map whenever a question is added, moved, removed, relabelled, or
affected by chapter/section reorganization. Verify source paths, labels,
inclusion counts, appendix order, complete restatements, and both directions of
the links before finishing a change.

## Lecture exercise placement map

The reader groups exercises outside numbered sets under **Additional exercises**.
They use the same shared statement, appendix restatement and solution links.
Keep one row per supplied lecture exercise and verify it whenever
its placement or identity changes. The `lec03` source group belongs to Part I;
use a different globally unique group for any Part II material.

| Course / lecture question                                                          | Problem source                                                   | Content assessed                                                          | Book chapter and section/subsection                  | Appendix order                | Solution source                                                    | Stable key                  | Status / reason                                                                                                                  |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------ | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Linear Algebra I / September 17 handout, slide 32, “K is a linear map”             | [problem.tex](problems/lec03/01-inverse-is-linear/problem.tex)   | Linearity of the inverse of an invertible map                             | 3, §3.3, Invertible maps and inverse matrices        | 25, Linear equations and maps | [solution.tex](problems/lec03/01-inverse-is-linear/solution.tex)   | `lec03:inverse-is-linear`   | **Awaiting solution**; no authored shared solution supplied. The prerequisite fact has a local §3.3 proof authorized November 10 |
| Linear Algebra I / October 22 handwritten notes, page 4, Pythagorean proof request | [problem.tex](problems/lec08/01-pythagorean-theorem/problem.tex) | Pythagorean identity from real inner-product properties and orthogonality | 8, §8.5, Orthogonality and coordinate inner products | 61, Inner products and norms  | [solution.tex](problems/lec08/01-pythagorean-theorem/solution.tex) | `lec08:pythagorean-theorem` | **Included**. IMG_9530 supplies the proof for the difference. Replacing one vector by its negative gives the stated sum. |
| Linear Algebra I / Lecture 8 notebook, IMG_9536 | [problem.tex](problems/lec08/02-weighted-polynomial-pairing/problem.tex) | Bilinearity and symmetry of a weighted real polynomial pairing | 9, §9.2, Orthogonal polynomials on an interval | 64, Orthogonal projections | [solution.tex](problems/lec08/02-weighted-polynomial-pairing/solution.tex) | `lec08:weighted-polynomial-pairing` | **Awaiting solution**. The page asks for verification and works out positive definiteness separately. |
| Linear Algebra I / Lecture 9 notebook, IMG_9583 | [problem.tex](problems/lec09/01-adjoint-verification/problem.tex) | Verify the adjoint identity for the conjugate transpose | 10, §10.1, The matrix in orthonormal bases | 65, Adjoints and isometries | [solution.tex](problems/lec09/01-adjoint-verification/solution.tex) | `lec09:adjoint-verification` | **Included**. Lucas authorized the solution on December 16, 2026. It remains in review blue. |

## Review exercise placement map

Lucas supplied nineteen review questions on December 17, 2026 and asked
for the sketches to be completed in his style. He asked to keep Problems
17 and 18 pending. The six questions below have no matching statement in
Sets 1–9 and appear under **Additional exercises** in book order.
Problem 1's parts 1.1 and 1.2
appear as (i) and (ii). The original statements gave both scalar pairings
the codomain ℂ². Lucas approved ℂ for each, marked in review blue. In the
first proof, the second coordinate written as `x_2` is the same `z^2` as
in the definition of the pairing.

| Course / review question | Problem source | Content assessed | Book chapter and subsection | Appendix order | Solution source | Stable key | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Linear Algebra I / Review 1 (1.1–1.2) | [problem.tex](problems/review/01-complex-bilinear-pairing/problem.tex) | Nondegeneracy and failure of positivity | 8, §8.3, Nondegeneracy and positivity | 58, Inner products and norms | [solution.tex](problems/review/01-complex-bilinear-pairing/solution.tex) | `review:complex-bilinear-pairing` | **Included**. Corrected codomain of Q in review blue. |
| Linear Algebra I / Review 2 | [problem.tex](problems/review/02-hermitian-positivity/problem.tex) | Positivity after conjugation | 8, §8.3, Nondegeneracy and positivity | 59, Inner products and norms | [solution.tex](problems/review/02-hermitian-positivity/solution.tex) | `review:hermitian-positivity` | **Included**. Corrected codomain of H in review blue. |
| Linear Algebra I / Review 3 | [problem.tex](problems/review/03-unit-vector-decomposition/problem.tex) | Unique decomposition along a unit vector | 9, §9.2, The shadow on a line | 62, Orthogonal projections | [solution.tex](problems/review/03-unit-vector-decomposition/solution.tex) | `review:unit-vector-decomposition` | **Included**. Lucas derives the coefficient and verifies the remainder. |
| Linear Algebra I / Review 17 (17.1–17.7) | [problem.tex](problems/review/17-complex-adjoint-classification/problem.tex) | Classifying seven complex matrices by their adjoints | 10, §10.2, The complex case | 69, Adjoints and isometries | [solution.tex](problems/review/17-complex-adjoint-classification/solution.tex) | `review:complex-adjoint-classification` | **Awaiting solution** at Lucas's request. The seven matrices retain their order as (i)–(vii). |
| Linear Algebra I / Review 19 (19.1–19.2) | [problem.tex](problems/review/19-adjoint-orthogonal-complements/problem.tex) | Kernel and image of the adjoint | 10, §10.3, Two orthogonal decompositions | 73, Adjoints and isometries | [solution.tex](problems/review/19-adjoint-orthogonal-complements/solution.tex) | `review:adjoint-orthogonal-complements` | **Included**. Finite dimension and the last step of the reverse inclusion in (i) are in review blue. |
| Linear Algebra I / Review 16 | [problem.tex](problems/review/16-orthogonal-matrix-columns/problem.tex) | Orthogonal matrices and orthonormal columns | 10, §10.6, The orthogonal group | 77, Adjoints and isometries | [solution.tex](problems/review/16-orthogonal-matrix-columns/solution.tex) | `review:orthogonal-matrix-columns` | **Included**. The diagonal check for unit lengths is in review blue. |

Review Problems 4 and 5 together solve [Set 9, Problem 1](problems/ps09/01-symmetric-products/solution.tex).
The transpose criterion explains why unequal off-diagonal entries in the
product suffice. The symbolic family precedes the numerical choice.
Review Problems 6–15 match Set 9, Problems 2–11 in order. Their shared
statements, solutions and review status appear in the
[problem set placement map](#problem-set-placement-map). In Review 6,
putting the second matrix first in the composition gives the product
from Review 5. Review 7 checks the adjoint identity, then verifies the
pairing directly because the problem imposes no dimension bound.
Review 9 checks both products without dividing by a matrix. Review 10
uses the local definition of `so(2)` in the question. Reviews 13–15
conjugate the second coordinates. In Review 14 positivity is tested
on each eigenvector, and the converse expands a general vector.

Review 18 is the column form of [Set 3, Problem 6(v)](problems/ps03/06-kernel-image-and-adapted-bases/problem.tex),
key `ps03:kernel-image-and-adapted-bases`, Appendix C entry 33.
The lead-in in §4.3 preserves the request to avoid rank–nullity
and the image-first order of the basis. The existing
[solution](problems/ps03/06-kernel-image-and-adapted-bases/solution.tex)
remains pending. Review 19 asks for identities proved in §10.3.
Set 8, Problems 3 and 4 instead ask about a restriction and a composite.
The review's second identity needs the double orthogonal complement
of the image to equal the image, so the statement uses the chapter's
finite-dimensional hypothesis.

## Proof coverage

Lucas requested proofs for every theorem on November 10, 2026, with
subagents planning and drafting under the editor guidelines. The
[proof audit and dependency plan](PROOF_AUDIT.md) lists the twelve formal
results initially lacking attached proofs and records their completion.
All 36 theorems, lemmas, propositions, and corollaries in Chapters 1–8 have
proofs, including seven supporting results formalized during this pass.
The oriented-area and Cauchy--Schwarz arguments reuse Lucas's shared
exercise solutions through explicit local deductions and links.
Chapter 10 proves the double-adjoint identity, the equivalence of real
self-adjointness and symmetry in orthonormal coordinates, the real-isometry
theorem and the adjoint criterion for preserving inner products. The [LEC10 record](#lecture-10-photo-coverage)
identifies the author's requested completion of the real-linearity proof.
Chapter 11 proves the necessity of self-adjointness, Schur decomposition
under real splitting and the real spectral theorem. Its last proof uses a
maximum on the unit sphere independently of the splitting hypothesis.
This brings the book to 43 formal results with attached proofs.
Lecture 9 gives no proofs of the complex Cauchy–Schwarz inequality or
the triangle inequality. These remain statements in §8.4.

Newly authored proofs and supporting passages use the muted-blue
`pendingreview` style for Lucas's review. Finite basis theory is proved
without Zorn's lemma. General basis existence explicitly assumes Zorn's
lemma, and the fundamental theorem of algebra names its elementary
real-analysis prerequisites. Source omissions below remain provenance
facts, with current proof status updated separately. Pending exercise
solutions and the expressly flagged energy claim retain their status.

## Supplied sources and editorial review

All supplied PDF pages and lecture photos were reviewed visually. Repeated
definitions are merged rather than repeated as separate lecture transcripts.
Source PDFs are preserved locally under ignored `images/supplied/`; original
Downloads files remain unchanged.

| Supplied source                                                                                                           | Coverage in the book                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ten LEC08 notebook photographs, `IMG_9529.HEIC`–`IMG_9538.HEIC` | [Lecture 8 photo coverage](#lecture-8-photo-coverage). The notes supply the §8.5 exercise solution and develop the projections and orthogonal polynomials in §§9.1–9.2. |
| Ten LEC09 photographs, `IMG_9574.HEIC`–`IMG_9583.HEIC` | [Lecture 9](#lecture-9-photo-coverage) supplies Hermitian examples, projections, Fourier sums and the adjoint verification in Chapters 8–10. |
| Eleven LEC10 photographs, `IMG_9516.HEIC`–`IMG_9526.HEIC` | [Lecture 10](#lecture-10-photo-coverage) supplies §§9.1–9.2 and §§10.1 and 10.3–10.5, including the real-isometry proof with its authorized completion. |
| Nine LEC11 photographs, `IMG_9591.HEIC`–`IMG_9599.HEIC` | [Lecture 11](#lecture-11-photo-coverage) connects orthogonal maps to the triangularization argument in Chapters 10–11. |
| Twelve LEC12 photographs, `IMG_9600.HEIC`–`IMG_9611.HEIC` | [Lecture 12](#lecture-12-photo-coverage) completes Chapter 11 and develops the SVD and least squares in Chapter 12. |
| `ma-gy7033fall2026homework8.pdf`, two pages | [Homework 8](#homework-8-source-coverage), Problems 1–7 in §§10.2–10.3, complete appendix restatements and the standalone handout. All solutions are pending. |
| `ma-gy7033fall2026homework9.pdf`, two pages | [Homework 9](#homework-9-source-coverage), Problems 1–11 in Chapters 3, 6, 7 and 9–12, Appendix C and the standalone handout. All eleven solutions use Lucas's review. |
| Lucas's December 17, 2026 review, Problems 1–19 | The [review exercise placement map](#review-exercise-placement-map) records the matches in Sets 3 and 9 and the six additional exercises. Problems 17 and 18 remain pending. |
| Lucas's photographed LEC02–LEC04 notes, converted with `scripts/jpeg.sh`                                                  | Chapters 1–4; existing material retained and merged with the handouts                                                                                                                                                                                                                                                                                 |
| `MA-GY 7033 Quiz Prep.pdf`, 5 pages                                                                                       | §1.1 operations; §1.2 combinations, independence, bases, dimension, and subspaces; §3.2 linearity                                                                                                                                                                                                                                                     |
| `ma-gy7033fall2026homework1.pdf`, 4 pages, Problems 1--10                                                                 | §§1.1--1.2; all 27 subparts and assignment-wide real/complex conventions retained; complete appendix restatements and `ps01.tex`, with solutions pending                                                                                                                                                                                              |
| `ma-gy7033fall2026homework2.pdf`, 3 pages, Problems 1--12                                                                 | §§2.1 and 3.1--3.3; all 26 subparts, matrix entries and indices, and the hint retained; complete appendix restatements and `ps02.tex`, with solutions pending and approved source corrections                                                                                                                                                         |
| `ma-gy7033fall2026homework3.pdf`, 2 pages, Problems 1--6                                                                  | §§1.2, 3.3, 4.3--4.4; all nine lettered subparts retained; complete appendix restatements and `ps03.tex`, with solutions pending and approved source corrections                                                                                                                                                                                      |
| Lucas's typed early-week notes, supplied November 9, 2026                                                                 | §§1.1–1.2 vector-space axioms, combinations, span, independence, dependence, bases, dimension, and subspaces; §3.2 linear functions and maps. Repeated material merged; mathematical corrections expressly approved by Lucas, with coverage recorded below                                                                                            |
| Lucas's seven conceptual primitives photos, `images/primitives/IMG_9444.jpeg`–`IMG_9450.jpeg`, supplied November 10, 2026 | Conceptual bridges in §§1.1–1.2, 2.1–2.2, and 3.2–3.3; five new editable grid diagrams; §4.3 adds the supplied rectangular-matrix example and a column diagram connecting full rank, dependence, image, and kernel. Page-by-page treatment and approved source corrections recorded below                                                             |
| Lucas's set-equality template, `IMG_9457.heic`, supplied November 10, 2026                                                | Assumed knowledge, §B.1 Set theory, Proving equality of sets. Both inclusion arguments and the full proof tree are included, with links from §1.2 and Notation; the cropped preceding proof fragment is outside the requested template                                                                                                                |
| Lucas's one-page eigenvalue proof, `IMG_9462.heic`, supplied November 11, 2026                                            | §7.1, immediately after the first definition. Preserve the eigenvalue-to-kernel reformulation and the contradiction proof that an inverse for L−λI would force v=0. The existing determinant criterion follows with both directions explained. Original, converted JPEG, and built-in imagegen reading reference remain in ignored `images/supplied/` |
| `MA-GY7033 Lecture Sept 17 2026 (1).pdf`, reattached November 11 as `ma-gy7033lecture20260917.pdf`, 33 slides, Deane Yang | Byte-identical sources. §§3.1–3.3 systems, row reductions, normalized forms, maps, matrix representations, composition, inverses, and change of basis; differentiation from page 21 in §4.4. Pages 20, 22, and 25--29 now have expanded worked calculations and the first-principles `L(E)=FM` derivation, at Lucas's request                         |
| `MA-GY7033 Lecture Sept 24 2026.pdf`, 20 slides, Deane Yang                                                               | §§4.1–4.3 kernel, image, six examples, rank–nullity, isomorphisms, and adapted matrices; repeated matrix notation merged into §3.3; infinite-dimensional basis aside in §1.2                                                                                                                                                                          |
| `MA-GY7033 Fall 2026 Homework 4.pdf`, 2 pages, Problems 1–5                                                               | §§4.3–4.4 exercises in original assignment order, complete appendix restatements, and both Homework 4 handouts; original statements unchanged                                                                                                                                                                                                         |
| Lucas's 24 Homework 4 photos, `images/HW04/IMG_9174.HEIC`–`IMG_9197.HEIC`, converted with `scripts/jpeg.sh`               | All 21 solution subparts in the five shared solution files, reused in the appendix and the combined handout; review pages merged with existing notes rather than repeated                                                                                                                                                                             |
| Lucas's seven Week 5 photos, `images/LEC05/IMG_9207.HEIC`–`IMG_9213.HEIC`                                                 | §§5.1–5.4 geometric motivation, permutations and group properties, multilinearity, antisymmetry, coordinate expansion, and determinant                                                                                                                                                                                                                |
| `MA-GY7033 Lecture Oct 1 2026.pdf`, 30 pages, Deane Yang                                                                  | §§5.1–5.4; every page mapped below. Preserved as `images/supplied/lecture-2026-10-01.pdf`; title page prints September 10, 2026                                                                                                                                                                                                                       |
| Lucas's eight LEC06 photos, `images/LEC06/IMG_9262.HEIC`–`IMG_9269.HEIC`                                                  | §§6.1–6.3 pullbacks, determinant definitions, examples, and proofs; eigenvalue lead-in in §§7.1–7.2 and 7.5; energy critical-point claim flagged at Lucas's direction                                                                                                                                                                                 |
| `ma-gy7033lecture20261008.pdf`, 20 pages, Deane Yang                                                                      | Chapter 6; repeated matrix definition merged into §5.4. Preserved as `images/supplied/lecture-2026-10-08.pdf`; title date October 8                                                                                                                                                                                                                   |
| Lucas's fourteen LEC07 photos, `images/LEC07/IMG_9317.HEIC`–`IMG_9330.HEIC`                                               | Chapter 6 determinant-coordinate proof and Chapter 7, including photo-only eigenspace proofs, counterexamples, direct sums, and basis concatenation                                                                                                                                                                                                   |
| `ma-gy7033lecture20261015 (2).pdf`, 26 pages, Deane Yang                                                                  | §§7.1–7.5; every page mapped below. Preserved as `images/supplied/lecture-2026-10-15.pdf`; title date October 15                                                                                                                                                                                                                                      |
| `Eigenmodes contd, inner products_261022_195503 copy.pdf`, 6 handwritten pages                                            | §7.6 transversality and diagonalization arguments; §§8.1–8.5 real inner products and induced norms; one lecture exercise whose solution was subsequently supplied in IMG_9530. Preserved as `images/supplied/eigenmodes-inner-products-2026-10-22.pdf`; no printed lecture date                                                                                                                    |
| `MA-GY7033 Fall 2026 Homework 5.pdf`, 2 pages, Problems 1–8                                                               | §5.1 bilinear antisymmetry and §5.4 determinant exercises; complete appendix restatements and the `ps05.tex` handout. Problems 1–6 and 8 have complete supplied solutions; Problem 7 has an authorized solution                                                                                                                                       |
| `ma-gy7033fall2026homework6 (1).pdf`, 2 pages, Problems 1--6                                                              | §§7.1, 7.3--7.5 eigenvector, similarity, rotation, and nilpotence exercises; complete appendix restatements and `ps06.tex`, all awaiting solutions. Preserved as `images/supplied/homework-06.pdf`                                                                                                                                                    |
| `ma-gy7033fall2026homework7 (1).pdf`, reattached as `(2).pdf`, 2 pages, Problems 1--4                                     | §7.6 and §§8.1, 8.4; complete appendix restatements and `ps07.tex`, with Lucas's typed solutions supplied October 30. Both PDFs are byte-identical. The source header's Linear Algebra II is a typo confirmed by Lucas; the handout uses Linear Algebra I and retains the original assignment numbering                                               |

### Lecture 8 photo coverage

The first sheet is headed *Linear I, Lecture 8*. The ten undated
photographs in `exports/LEC08/` continue in filename order, as confirmed
by the numbered properties and calculations across facing pages. Local
HEICs and full-resolution JPEGs from `scripts/jpeg.sh` are in
`images/LEC08/`. The ten built-in ImageGen reading copies have matching
filenames in `images/LEC08/processed/`. The photographs govern the
transcription. The same extraction prompt was used for each page.

> Use case: precise-object-edit. Image 1 is the edit target, a handwritten linear algebra notebook page. Extract just the complete main page as a straight, upright, high-contrast, legible reading copy on white paper. Preserve every handwritten line, diagram, inequality, sign, exponent, cancellation and correction exactly as photographed. Do not solve, correct, infer missing text, retype or add labels.

| Photograph | Material supplied | Book placement and editorial decisions |
| --- | --- | --- |
| IMG_9529 | Dot product, real inner-product axioms, notation, magnitude, orthogonality, tensor aside | §§8.1, 8.4–8.5 and Appendix A already cover this material. The lower positivity line and the existing definition give the full condition. The tensor remark specifies no higher-order pairing. |
| IMG_9530 | Pythagorean expansion for a difference, Cauchy–Schwarz and its equality cases, norm axioms, two triangle sketches | §8.5 and its linked solution use the difference proof and replace one vector by its negative for the sum. Both triangles are redrawn in §8.5. §8.4 has the absolute-value inequality and the equality condition for the squared form. §9.1 gives the norm axioms. |
| IMG_9531 | Abstract norm and normed space, Euclidean plane, coordinate norms and homogeneity, endpoint norms, street-route sketch | §9.1. Absolute homogeneity uses the same norm on both sides. The maximum applies to absolute values and is the infinity endpoint of the family. The existing street diagram illustrates the route. |
| IMG_9532 | Functional analysis aside, perpendicular light rays, projection onto a line, coefficient and orthogonality | §§9.1–9.2. The coefficient is obtained by pairing the residual with the spanning vector, which also determines the projection when the coefficient vanishes. The shadow sketch is redrawn. |
| IMG_9533 | Unit-vector residual, claim about spans, independence of orthogonal nonzero vectors, normalization | §9.2. For independent vectors the stated span using the projection and the original vector also requires a nonzero projection. The orthogonal case is identified separately. |
| IMG_9534 | Coordinates in an orthonormal basis, a vector outside a plane, subspace projection and orthogonality of its residual | §9.2 computes each pairing of the residual. The off-diagonal Kronecker condition is for unequal indices. The plane sketch is redrawn. |
| IMG_9535 | Nonvanishing of the residual, normalization, extension by induction, weighted polynomial norms and convergence | §9.2. Membership in the span would contradict the choice of the new vector. For the polynomial example the operative condition is finiteness of every squared-polynomial integral and positivity for nonzero polynomials. Pointwise decay alone does not ensure convergence. |
| IMG_9536 | Integral pairing, two weights, bilinearity and symmetry verification, positivity on the interval, degree filtration and constant normalization | §9.2 and its linked exercise. The interval indicator has jumps at the endpoints. Continuity of the weight is therefore not required. Lucas confirmed the Gaussian on the whole real line in place of the photographed exponential, which diverges at the negative end. The notes supply the positivity argument only. |
| IMG_9537 | Constant and linear orthonormal polynomials, endpoint normalization, degree and orthogonality, applications | §9.2 retains the calculation forcing the constant term to vanish, the positive choice of leading coefficient, and the normalization at one. The constant polynomial has index zero. |
| IMG_9538 | Legendre differential operator, eigenvalues, Rodrigues' formula, functions used in symmetric physical problems | §9.2 gives the stated identities and mentions electrostatics and fluid flow. The notes give the formulas without proofs. The formula sheet includes the endpoint normalization and Rodrigues' formula. |

### Lecture 9 photo coverage

The December 16 import uses the four LEC09–LEC12 exports in the
repository's local `scratch/` directory. Notebook headings identify
the lectures. The timestamps identify the exports. The 31 new HEICs
remain alongside their `scripts/jpeg.sh` reading copies under
`images/LEC09/`, `images/LEC11/` and `images/LEC12/`. The JPEGs
were legible directly, including the signs and limits of integration.
The diagrams in the book use editable TikZ sources.

The ten sheets in `LEC09-20261216T202345Z-1-001.zip` start with
“Linear I” and “Lecture 9” on IMG_9574. The adjoint calculation
continues across the last two pages.

| Photograph | Material supplied | Destination and source issues |
| --- | --- | --- |
| IMG_9574 | Failure of the bilinear dot product on complex vectors, multiplication by *i* | §8.1 gives the coordinate example with square −1 and the general sign change. The quantum mechanics aside belongs with the notation in §10.1. Exam logistics omitted. |
| IMG_9575 | Standard Hermitian product, modulus squared and the real coordinates of a complex vector | §8.1 gives the squared norm in 2*n* real coordinates and both scalar rules. Positivity applies to a vector paired with itself. |
| IMG_9576 | Conjugate symmetry, axioms and the rectangular matrix pairing | §§8.1–8.2. Merge the axioms with the existing definition. The entry sum for the trace of the conjugate transpose times the first matrix starts both indices at one. |
| IMG_9577 | Complex polynomial and trigonometric examples, Cauchy–Schwarz, equality and triangle inequality | §8.2 uses [0,1] for polynomials and [0,2π] for frequencies 0 through *N*. §8.4 states the inequalities. The notebook gives no complex proof. |
| IMG_9578 | Field convention, orthogonality, independence, unitary bases and Euler's identity | §§8.1, 8.5 and 9.2. Independence requires nonzero vectors. The diagonal and off-diagonal pairings specify an orthonormal basis. Euler's formula accompanies §9.3. A reading reminder supplies no further mathematics. |
| IMG_9579 | Coordinate extraction and orthogonality of the exponentials from −*N* to *N* | §§9.2–9.3. Pair with the *j*th basis vector to recover its coefficient. Conjugation gives the frequency difference. |
| IMG_9580 | Diagonal integral, normalized exponentials, expansion and convergence questions | §9.3. Lucas authorized restoring the factor 1/(2π) from the two normalized factors. The finite identity is exact on the span. Convergence for an integrable periodic function remains a question. |
| IMG_9581 | Orthogonal complement, intersection, transversality, projection and squared distance sketch | §9.2 gives the decomposition. [The nearest-output figure](figures/nearest-output.tex) in §12.4 uses the sketch to compare squared distances in the image. |
| IMG_9582 | Two orthonormal bases, column expansion of a linear map and the adjoint identity | §10.1 combines the real calculation with IMG_9519. The map has *m* input coordinates and *n* output coordinates. |
| IMG_9583 | Conjugating the entries, reverse matrix and requested verification | §10.1. The pairing determines the only candidate. The [shared exercise](problems/lec09/01-adjoint-verification/problem.tex) verifies existence with the conjugate transpose. Lucas authorized its [solution](problems/lec09/01-adjoint-verification/solution.tex) in review blue. |

### Lecture 10 photo coverage

The first page identifies the course and lecture as Linear I, Lecture 10.
The sheets carry no lecture date. Each row below names the HEIC in
`exports/LEC10/`. Local originals and the JPEGs made with
`scripts/jpeg.sh` are under `images/LEC10/`. The page order follows
the interrupted calculations as well as the alternating notebook binding.
Each built-in ImageGen reading copy has a matching filename in
`images/LEC10/processed/`. The photographs are authoritative for the
mathematical transcription.

All eleven originals in `LEC10-20261216T202437Z-1-001.zip` match the
previously imported HEICs byte for byte. The December 16 check used
the existing photographs. The projection material stays in Chapter 9,
and the adjoint calculation now begins Chapter 10.

| Image | Material supplied | Destination and source issues |
| --- | --- | --- |
| IMG_9516 | Norm-induced distance, Euclidean and coordinate norms, maximum norm, expansion of two real squares | §9.1 gives the exponent range valid in every dimension and derives real polarization. The unqualified converse about an individual dimension has an exception in dimension one. The check required for a candidate inner product is retained. |
| IMG_9517 | Four complex squares, polarization, orthogonality, plane and normal line, unitary basis | §§9.1–9.2 follow the first-argument-linear convention. The final subtraction supplies the missing square on the second norm. Section 9.2 uses “orthonormal basis” for the condition established in §8.5 and gives the source term as an alternative. |
| IMG_9518 | Gram–Schmidt, extension of an orthonormal basis, complement basis, component diagram, projection and coordinate expansion | §9.2 states the finite-dimensional basis and extension results and gives both projection formulas. The surrounding lines identify the intended basis as unitary. The page gives no steps of the Gram–Schmidt algorithm. |
| IMG_9519 | Adjoint pairing, two orthonormal bases, column entries, matrix-to-map correspondence, conjugated coefficient | §10.1 keeps the subscripts on the two pairings and uses all *n* target basis vectors in the matrix product, as specified at the start of the computation. |
| IMG_9520 | Conjugate transpose, dagger notation, operations on adjoints, double adjoint and double complement | §§10.1 and 10.3 use the defining identity and the consistent derivation on IMG_9521. The extra conjugation in the first line of property 5 is erroneous. |
| IMG_9521 | Double-adjoint proof, four-subspace sketch, kernel and image identities, equal ranks | §§10.1 and 10.3. The displayed subspace identities settle the misplaced image label in the sketch. The notebook calculates the forward orthogonality implications and states the equalities. Lucas approved completing the reverse implications by nondegeneracy in review blue. The dimension step in its rank calculation uses rank–nullity for the adjoint. |
| IMG_9522 | Complement dimensions, domain and codomain reminder, metric properties, isometry | §§10.3–10.4. The third dimension sum repeats the same complemented subspace and gives the wrong ambient space. Only the legible general formula and kernel specialization are transcribed. The metric list omits symmetry, so §10.4 refers to the definition in §9.1. |
| IMG_9523 | Inner-product distances, slide, real decomposition, centering at the image of zero | §10.4. The claim that a slide fails to preserve distance contradicts the distance calculation on this page. The translation preserves distance and can move the origin. |
| IMG_9524 | End of the distance calculation, proposed use of an orthonormal basis, explicit stopping point | §10.4. The supplied calculation proves the centered map is an isometry. Lucas authorized completing real linearity on December 2. The continuation uses the images under the centered map *R*, since the claim for the original *F* can fail. The addition is marked for review. |
| IMG_9525 | Adjoint criterion, pairings, trivial kernel, dimension bound, basis images, composition | §10.5. The basis-image line has no concluding predicate. Inner-product preservation gives an orthonormal family in the target, which can have larger dimension. |
| IMG_9526 | Unitary transformation of one space, adjoint, bijectivity, two inverse identities | §10.5 retains the finite-dimensional endomorphism hypothesis for the two-sided identity. |

### Lecture 11 photo coverage

The nine sheets of `LEC11-20261216T202451Z-1-001.zip` start with a
matrix notation guide and end with a lower triangular matrix in an
orthonormal basis. The spectral theorem in §11.4 uses the next notebook
to remove the extra hypothesis needed by the triangular argument.

| Photograph | Material supplied | Destination and source issues |
| --- | --- | --- |
| IMG_9591 | Lecture heading and notation for general, special, orthogonal and unitary matrices | §10.6 groups the capital-letter groups and the lower-case matrix spaces. Trace zero and determinant one have different roles. The diagonalization problem is over the reals. |
| IMG_9592 | Transpose, adjoint, orthogonal transformations and their inverses | §§10.1–10.2 and 10.5–10.6. The transpose represents the real adjoint in orthonormal bases. The two inverse identities use bijectivity in finite dimensions. |
| IMG_9593 | Closure under composition, transformation and Lie groups, similarity and orthogonal equivalence | §§10.6–11.1. The composite satisfies the same adjoint criterion. The photograph names Lie groups. Lucas approved the [definition and plane rotation example](sections/linear-algebra-i/10-adjoints-and-isometries/README.md#2026-12-17) as main text. Orthogonal conjugation preserves the inner product of the transformed vectors. |
| IMG_9594 | Eigenvectors carried by similarity, columns of an orthogonal matrix, symmetry of a diagonalizable matrix in an orthonormal basis | §11.1. Writing the matrix as an orthogonal conjugate of a diagonal matrix gives symmetry. The pairing computes the *i*th coordinate of the image of the *j*th basis vector. |
| IMG_9595 | Self-adjointness, triangularization of maps and matrices, three-dimensional example | §§10.2 and 11.1–11.2. The identity with the adjoint identifies the intended term. The unrestricted real triangularization claim fails for the rotation in §7.3. |
| IMG_9596 | Diagonalizability assumption, induction, last unit eigenvector and a basis of its complement | §11.2. With Lucas's approval, require splitting of the characteristic polynomial over the reals. This supplies an eigenvector and passes to the compression. |
| IMG_9597 | Last-column determinant expansion and orthogonal projection by subtraction | §11.2 factors the characteristic polynomial in the convention of §7.2. The projection removes the component in the last direction. |
| IMG_9598 | Compression to the complement, induction and adjoining the final eigenvector | §11.2. The complement has dimension *n*−1. The final row uses the components in the new orthonormal basis. The induction check and restored row are in review blue. |
| IMG_9599 | A symmetric lower triangular matrix is diagonal | §11.2 keeps the splitting hypothesis for this deduction. §11.4 proves the general real self-adjoint result independently. |

### Lecture 12 photo coverage

The twelve sheets in `LEC12-20261216T202513Z-1-001.zip` begin with
“Last Lecture” and the number 12. The first five sheets address
self-adjoint transformations. The remaining seven treat maps between
two spaces, ending with the least-squares construction.

| Photograph | Material supplied | Destination and source issues |
| --- | --- | --- |
| IMG_9600 | Real spectral theorem, two quotients, scaling and a hypothetical eigenbasis | §§11.3–11.4 distinguish the squared-length ratio from the Rayleigh quotient. The eigenbasis initially serves only to motivate the maximum. |
| IMG_9601 | Squared coefficients as weights, extrema and differentiation in a direction | §§11.3–11.4 order the eigenvalues and allow ties. The notes ask about a Fréchet derivative but calculate along an arbitrary direction. |
| IMG_9602 | Compact unit sphere, maximizing vector and stationarity | §11.4 uses scale invariance to vary the maximizer off the sphere. Personal aside omitted. |
| IMG_9603 | Incomplete differentiation, invariant complement, symmetric block, induction and the Laplacian | §11.4. Lucas authorized the quotient rule with the denominator term and the deduction of the eigenvector identity in review blue. The symmetric block restricts to the complement. |
| IMG_9604 | Bounded domain, boundary values, unit energy, integration by parts and Dirichlet quotient | §11.4 treats unit energy as a normalization. This constraint does not define a vector space. The notes supply no operator domain or proof of an infinite-dimensional spectral theorem. |
| IMG_9605 | Nonnegative self-adjoint matrix, square root and a general map between two spaces | §12.1 uses the stated non-strict inequality, which allows the zero vector and zero eigenvalues. Chapter 12 fixes the domain dimension *m* and target dimension *n*. |
| IMG_9606 | Positivity of the adjoint composition, kernel identity and rank | §12.2 counts *m* eigenvalues on the domain. The kernel identity also appears in Homework 8 Problem 4. Its shared solution remains pending. |
| IMG_9607 | Absolute value of a map, positive singular values, restriction to the kernel complement and image basis | §§12.2–12.3 count only the *r* positive values as singular values. The restricted isomorphism is also Homework 8 Problem 3, still awaiting its shared solution. |
| IMG_9608 | Pairing the image vectors, normalization and coordinate expansion | §12.3 divides by the singular value only for indices 1 through *r*. The input has *m* coordinates and the output has *n*. |
| IMG_9609 | Complementary subspaces, ranks, orthonormal bases and coordinate isometries | §12.3. [The redraw](figures/singular-subspaces.tex) follows the coordinate calculation. The kernel maps to zero and its orthogonal complement maps onto the image. |
| IMG_9610 | Rectangular factorization, least error and adding kernel vectors | §§12.3–12.4. The matrix between the two isometries is *n* by *m*. The norm is minimized among the inputs that already minimize the residual. |
| IMG_9611 | Projection, linear pseudoinverse and choice of a unique input | §12.4. [The diagram](figures/pseudoinverse.tex) reads from the target to the domain. The affine family is parallel to the kernel. The two minima and the expression in singular coordinates are in review blue. The dagger denotes the pseudoinverse and the star the adjoint. A closing remark mentions computation by computer without giving an algorithm. |

### Homework 8 source coverage

The supplied `ma-gy7033fall2026homework8.pdf` is preserved as
`images/supplied/homework-08.pdf`. Both pages identify the course as
MA-GY7033 Linear Algebra I. The handout retains the opening assumption
that vector spaces have real inner products unless otherwise stated.
Each of Problems 1–4 also carries the real-space assumption in its shared
statement so it travels with the exercise into the book and appendix.
Problem 3 in the PDF gives no dimension hypothesis. At Lucas's request,
the shared statement explicitly assumes that the domain is
finite-dimensional, so its kernel has an orthogonal complement that
spans the domain together with the kernel.

| PDF page | Contents | Placement and transcription |
| --- | --- | --- |
| 1 | Opening assumption, Problems 1–6, and the setup for Problem 7 | §10.2 includes Problems 1 and 2 after the real symmetry criterion and 5–7 after its complex counterpart. §10.3 includes Problems 3–4 after the kernel and image identities. Problem 5 keeps the order of the factors in the rectangular trace pairing and the instruction to use explicit sums. |
| 2 | Problem 7, parts 7.1–7.4 | Kept with the definitions of *Hₙ* and *Aₙ* from page 1. The real scalar field, the dimension *n*², and multiplication by *i* are retained. In 7.4 the displayed map acts on the full matrix space and the isomorphism concerns its restriction. The grammatical “an linear” is corrected. |

The second copy, `ma-gy7033fall2026homework8 (1).pdf`, matched the archived
PDF byte for byte on December 16, 2026. It uses the same seven exercises.

### Homework 9 source coverage

The original `ma-gy7033fall2026homework9.pdf` is archived unchanged as
`images/supplied/homework-09.pdf`. Both pages read “MA-GY7033 Linear
Algebra II” and “Homework 9”. Lucas confirmed Linear Algebra I for the
[handout](problems/ps09.tex) and its running head on December 16, 2026.
The [placement map](#problem-set-placement-map) lists all eleven questions.
The PDF supplies no solutions. Lucas's [review](#review-exercise-placement-map)
supplies proofs and sketches for all eleven shared solutions.

| PDF page | Original questions | Transcription and placement |
| --- | --- | --- |
| 1 | 1–4, 5.1–5.2 and the setup for 6 | Problems 1 and 4 follow transposition and multiplicativity in Chapter 6. Problems 2 and 3 follow the corresponding definitions in Chapter 10. Both parts of Problem 5 stay together in §3.3 as (i)–(ii), with the geometric sum hint in (i) and the ten points in (ii). |
| 2 | 6.1 and 7–11 | Part 6.1 becomes (i) under the map from page 1. Problems 6 and 7 are consecutive in §7.4. Problem 7 keeps the remainder hint. Problem 8 follows diagonalization in §7.5. Problems 9 and 10 follow the spectral theorem and nonnegative square roots in §§11.4 and 12.1. Problem 11 follows the orthonormal basis condition in §9.2. At Lucas's request, Problems 9 and 11 use “orthonormal basis” for the source's “unitary basis”. The handout retains ten points each for 6.1 and 7–11. |

Problem 6 uses `so(2)` for the real space of matrices with rows
$(a,-b)$ and $(b,a)$. The displayed definition fixes the meaning here.
The usual Lie algebra of real skew-symmetric matrices would leave out
the scalar matrices with $a\ne 0$. Problem 7 refers to this same map
by its exercise number in the book and by its problem number in the handout.

Lucas approved four corrections in review blue. Problems 4, 9 and 10 now
assume that $V$ is finite-dimensional. The source asks in 5.1 to show
that $(I-N)^{-1}$ is invertible. The corrected claim asks for invertibility
of $I-N$, leaving the hint about finding and checking its inverse intact.

### Set-equality proof template

The supplied `IMG_9457.heic` was inspected visually after conversion. The
original Downloads file is unchanged, with a local HEIC and usable JPEG
in ignored `images/proof-templates/`. `scripts/jpeg.sh` ran as requested,
but its `sips` output could not be opened. The available `heif-convert`
decoder completed the conversion at the same JPEG path.

| Source region                     | Supplied content                                                      | Book destination and status                                                                                                                            |
| --------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Top, above the horizontal divider | Cropped ending of a preceding span/independence argument              | Incomplete context, outside Lucas's requested set-equality template; not imported as a new proof                                                       |
| Middle, two inclusion steps       | Prove S=T by taking an arbitrary element first from S and then from T | Assumed knowledge, §B.1 Set theory, Proving equality of sets; both steps in ordinary prose, with a common arbitrary-element notation                   |
| Lower tree                        | S=T branches to S⊆T and T⊆S, then to the two elementwise implications | Assumed knowledge, §B.1, `fig:linear-algebra-i:set-equality-proof-tree`; editable TikZ, caption, and nearby body reference. Both branches are required |

The built-in imagegen tool produced an accurate layout study, saved as
`images/proof-templates/set-equality-imagegen-reference.png`. The final
figure uses book-native mathematical typography and exact TikZ placement.
The [design record](figures/set-equality-design.md) preserves the complete
prompt, generated path, source processing, and validation criteria.

### Typed early-week notes

Lucas supplied these notes directly in chat on November 9, 2026. They repeat
much of the quiz-prep material already incorporated in Chapters 1 and 3.
The import merges repeated statements into their existing destinations.

| Supplied heading or passage                       | Destination and treatment                                                                                                                                                                                 |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Abstract Vector Spaces / Axioms / Vector Addition | §1.1, the vector-space definition, groups the addition axioms as A1--A4, uses `0_V`, and retains the name origin. Lucas approved the standard associativity formula in place of the repeated source error |
| Scalar Multiplication                             | §1.1, the same vector-space definition, groups the scalar axioms as S1--S4. Lucas approved R or C rather than their union, the identity `1v=v`, and the missing distributivity over vector addition       |
| Linear Combination of Vectors / Span              | §1.2 retains the finite-combination definition and finite-dimensionality criterion; adds the explicit span formula for an arbitrary subset. The empty span and empty-sum convention remain included       |
| Linear Independence                               | §1.2 retains the finite distinct-vector criterion, uniqueness of coefficients, and independence of the empty set. Lucas approved interpreting the informal R^n construction as a basis statement          |
| Linear Dependence                                 | §1.2 retains the nontrivial zero-relation criterion. With Lucas's approval, the same-line description applies to dependent pairs rather than arbitrary dependent sets                                     |
| Basis of a Vector Space                           | §1.2 retains the basis definition, dimension, and R^3 example; explains existence and uniqueness of coordinates using a basis of R^n                                                                      |
| Vector Space / Subspaces                          | Both subspace passages are merged in §1.2. The supplied zero-coefficient argument is included, and the dimension comparison retains its existing finite-dimensional hypothesis                            |
| Linear Functions and Maps                         | Already covered in §3.2 by the common-field linear-map and functional definitions, additivity, homogeneity, and `L(0_V)=0_W`; repeated formulas are not duplicated                                        |

### Linear I review

Lucas supplied `scratch/Review-20261216T202531Z-1-001.zip` on December 16,
2026. The seven original HEICs and their full-resolution JPEGs are in
`images/Review/`. The pages follow the same sequence as the
[conceptual primitives notes](#conceptual-primitives-notes). The
[Introduction](sections/front-matter/introduction.tex) uses their examples
to motivate the questions that Chapters 1–4 answer in general. It follows
the mathematical corrections already recorded for those pages.

| Photograph | Use in the Introduction and later development |
| --- | --- |
| IMG_9584 | Linear combinations of two arrows, then functions and matrices as vectors. The displayed combination in the notebook describes a pair. The span of an arbitrary set uses finite combinations in §1.2. |
| IMG_9585 | [The diagonal comparison](figures/diagonal-grid-steps.tex) tracks equal steps through the next page's shear and an uneven grid. Parallelism alone does not ensure linearity. Section 3.2 covers the possibility of collapse. |
| IMG_9586 | Standard basis, identity, shear and matrix columns. The shear fixes the first basis vector while the first coordinate becomes x+y. Sections 2.2 and 3.3 distinguish a change of coordinates from applying a map. |
| IMG_9587 | The second matrix called S swaps the shear's columns and sends (x,y) to (x+y,x). The margin distinguishes it from the shear and links the quarter-turn followed by the shear to the calculation in §3.3. |
| IMG_9588 | The two measurements illustrate a linear map with three inputs and two outputs. Section 3.3 develops the general matrix representation using chosen bases. |
| IMG_9589 | Recovery and attainable readings motivate kernel and image. The margin explains injectivity, surjectivity, bijectivity and full rank. Section 4.3 treats general dimensions. |
| IMG_9590 | The matrix acts on the left of the input column. Its third column equals the sum of the first two, so distinct triples give the same pair. The example in §4.3 gives the full calculation. |

The comparison with the missing constant uses the argument about differences of inputs
from §4.1 and Lucas's polynomial differentiation example in §4.4
(Homework 4, Problem 5). Both examples let the reader see what knowing
the kernel buys us before the formal definition of a vector space.

Lucas requested the applications that frame the review. The camera gives
the two measurements in IMG_9588–9590 a purpose. Its black-and-white
photographs are special inputs to the map on real triples. The comparison
with a magnet uses the [Ising model and magnetization per spin](https://web.stanford.edu/~peastman/statmech/phasetransitions.html).
The two basis arrows recur in the [action of an ideal gate on a qubit](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information).
The return to training uses the [first-order model in optimization](https://ocw.mit.edu/courses/6-7220j-nonlinear-optimization-spring-2025/mit6_7220_s25_lec12.pdf).
These applications are editorial additions, separate from the seven photographs.

### Matrix hierarchy

Lucas's `IMG_9612.heic` supplies the six levels and the upward arrow in the
[pyramid](figures/matrix-hierarchy.tex). The original and a JPEG are in
`images/matrix-hierarchy/`. The [section](sections/front-matter/01-matrix-hierarchy.tex)
uses real matrices so the symmetric layer lies above the diagonalizable
layer by the real spectral theorem. Rectangular includes square at the base.
Lucas requested a centered example in each layer. The first two reuse the
camera and the shear. The next three share eigenvalues 1 and 3 so the
reader can compare the bases while keeping the scale factors fixed.

The [diagonalization section](sections/linear-algebra-i/07-eigenvalues-and-diagonalization/05-diagonalization.tex)
uses the shear as the change of basis. [Self-adjoint maps and symmetry](sections/linear-algebra-i/10-adjoints-and-isometries/02-self-adjoint-maps-and-symmetry.tex)
compares that example with the camera product. [Orthogonal diagonalization](sections/linear-algebra-i/11-real-spectral-theorem/01-orthogonal-diagonalization.tex)
asks which of the two admits an orthonormal eigenbasis. After the [real spectral theorem](sections/linear-algebra-i/11-real-spectral-theorem/04-spectral-theorem.tex),
the full pyramid returns with a comparison of the two changes of basis.
The [square-root construction](sections/linear-algebra-i/12-singular-value-decomposition/01-nonnegative-square-roots.tex)
uses the same orthonormal eigenbasis.

### Conceptual primitives notes

Lucas supplied the seven photos in `images/primitives` on November 10, 2026,
and requested conceptual connections and additional grid diagrams, including
imagegen exploration. All seven pages were read visually. Filenames below
give the notebook's reading order. The import develops the common linear-
combination mechanism across the existing chapter sequence and leaves the
homework inputs, question order, and pending solutions unchanged.

| Photo           | Supplied content                                                                                                           | Destination and treatment                                                                                                                                                                                                                                                                                                                       |
| --------------- | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `IMG_9444.jpeg` | Vectors, functions, and matrices as vector-space objects; combinations and span; transformations and a fixed origin        | Chapter 1 introduction and §§1.1–1.2 connect operations, span, independence, coordinates, and transformations. The two-vector span sketch is treated as the span of that pair; the existing arbitrary-subset definition is retained. Movement of vectors and change of coordinates are distinguished in §2.2, with the approved treatment below |
| `IMG_9445.jpeg` | Before-and-after grids; parallelism and even spacing; nonlinear warning; transformation of a basis                         | §1.2 shear overview and §3.2 constant-step explanation, unequal-step schematic, and collapse qualification. A finite sketch illustrates consequences rather than serving as the definition of linearity. The warning's unequal steps are retained without introducing a formula for an unsupplied nonlinear map                                 |
| `IMG_9446.jpeg` | Coordinates in the standard basis; identity matrix; shear `(x,y) -> (x+y,y)`; column interpretation                        | §1.2 coordinate-grid diagram and §2.1 explicit column calculation. §2.2 links coordinate conversion to the distinction between vectors and their descriptions. With Lucas's approval, §2.1 distinguishes the fixed first basis vector from the changing first output coordinate                                                                 |
| `IMG_9447.jpeg` | Images of basis vectors determine a linear map; matrix columns; rotation followed by shear and their product               | §§1.2 and 3.3 develop the basis-image mechanism and `L(E)=FM`. §3.3 retains the supplied quarter-turn followed by shear, with the exact product `SR` and a three-stage grid. The different matrix at the page top is recorded below rather than silently identified with the preceding shear                                                    |
| `IMG_9448.jpeg` | Coordinate formula `y=Ax`, rectangular dimensions, abstract spaces, injectivity/surjectivity/bijectivity, kernel and image | §§3.2–3.3 explicitly require linearity and explain coordinates for abstract spaces, with Lucas's approved corrections. Existing §§4.1–4.3 and the map-properties appendix cover the repeated classification material                                                                                                                            |
| `IMG_9449.jpeg` | Kernel/null space, image, rank, full rank, dependence, basis-vector images as columns                                      | §§4.1–4.3 cover the definitions and rank bound, linked from the grid discussion. §4.3 uses the correct input dimension in the image formula and explains full rank for wide matrices. §3.3 distinguishes basis images from a basis of the codomain, with Lucas's approval                                                                       |
| `IMG_9450.jpeg` | A 2×3 matrix, its three columns, action from R³ to R², and rank by independent columns                                     | §4.3, `ex:linear-algebra-i:full-rank-dependent-columns`, gives the approved multiplication order, full-rank/dependent-column interpretation, and column diagram. The column relation also identifies a nonzero kernel vector, linking the example to the existing kernel and image theory                                                       |

Source issues and authorized treatment. Lucas approved the mathematical
corrections on November 10, 2026. The originals are retained here for provenance.

- `IMG_9444` describes a transformation as movement of a basis or coordinate
  system. A map acting on vectors and a change of coordinates are different
  operations. The book distinction is explicit in §2.2, and §3.3 explains
  the roles of the input basis, output basis, map, and coordinate matrix.
- `IMG_9446` says that an unchanged column leaves a component unchanged.
  For the printed shear, the first basis vector is fixed, while the first
  output coordinate is `x+y`. Section 2.1 states both facts explicitly.
- At the top of `IMG_9447`, `S=[[1,1],[1,0]]` acts by `(x+y,x)`.
  This is a valid different map, but it reuses the preceding shear's label.
  This alternative is recorded here as redundant with the column-reading
  mechanism in §2.1, rather than identifying the two matrices. The lower page's
  rotation-and-shear calculation uses `[[1,1],[0,1]]` consistently.
- `IMG_9448` calls an arbitrary function Rⁿ -> Rᵐ linear without a hypothesis
  and describes abstract spaces as subsets of coordinate spaces. The book
  explicitly requires linearity in §3.2 and uses basis-dependent coordinate
  descriptions of abstract spaces in §3.3.
- `IMG_9449` gives Rᵐ rather than Rⁿ as the input range in the image formula
  for a map Rⁿ -> Rᵐ. Its rank discussion should count a maximal independent
  selection of columns. Full rank for a wide matrix still permits dependent
  columns. Section 4.3 writes `im M={Mx : x in F^n}` for an m×n matrix
  and gives the rank bound and maximum-independent-column interpretation.
- `IMG_9450` supplies `A=[[1,0,1],[0,1,1]]`, columns `(1,0)`, `(0,1)`,
  `(1,1)`, and intended output `(x+z,y+z)`. It prints the input column to
  the left of the matrix, an undefined product. Section 4.3 places A on the
  left, calculates its action, and explains why rank 2 is full rank even
  though `c3=c1+c2`. The same relation gives the kernel vector `(1,1,-1)`.

The imagegen draft's layout was reconstructed as exact TikZ after its arrows
failed the grid-intersection check. See
[the figure design record](figures/primitives-design.md) for the complete
prompt and saved draft location. Reader-facing illustrations contain no
source provenance or generated-image inaccuracies.

### Homeworks 1--3 source coverage

Imported November 9, 2026. All nine source pages and all three reconstructed
handouts were inspected visually, independently of text extraction. The three
original Downloads files remain unchanged, and their ignored local copies
preserve their bytes. No solutions accompanied these assignments. Commands
to prove a statement remain exercise prompts, with explicit pending notices
in every new shared solution file.

| Assignment / PDF page | Supplied content                                                                                                                    | Book destination and status                                                                                                                                                    |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| HW1 / 1               | Real-or-complex field convention, polynomial and pointwise-operation conventions, instructions; Questions 1(a--d), 2(a--b), 3(a--b) | Question 1 in §1.1; Questions 2--3 in the §1.2 exercise group. Global hypotheses made explicit in shared statements where needed; original topic groups retained in `ps01.tex` |
| HW1 / 2               | Questions 4(a--b), 5(a--b), 6(a--c), including parameter vectors, affine equations, and interpolation data                          | Complete questions in §1.2, each with one appendix restatement and pending solution                                                                                            |
| HW1 / 3               | Question 7(a--b) and recurrence hint; Questions 8(a--b), 9(a--c) and basis-extension hint                                           | Complete questions in §1.2 after subspaces and infinite-dimensional examples; comparison theorem and proof included under Lucas's November 9 and 10 authorizations             |
| HW1 / 4               | Question 10(a--e), five assertions about span and independence                                                                      | Kept as one complete exercise in §1.2, with an appendix restatement and pending solution                                                                                       |
| HW2 / 1               | Questions 1--5, entrywise multiplication formula, associativity, block matrices, identity tests, and bilinearity                    | Questions 1--4 in §2.1 after the approved column definition; Question 5 in §3.2 after linear maps. Parts 5(a--b) remain intact                                                 |
| HW2 / 2               | Questions 6(a--f) and hint, 7(a--b), 8, 9(a--f), 10, opening of 11                                                                  | Questions 6--9 in §2.1; Questions 10--11 in §3.3 after inverse matrices. Full Question 11 remains shared across the page boundary                                              |
| HW2 / 3               | Questions 11(a--c), 12(a--c), inconsistent three-equation system                                                                    | Question 11 in §3.3; Question 12 in §3.1 after systems and solvability. Original order preserved in the handout                                                                |
| HW3 / 1               | Questions 1(a--b), 2, 3, 4, 5(a--b), and setup of 6                                                                                 | Question 1 in §4.4; Question 2 in §1.2; Questions 3--4 in §3.3 after composition; Question 5 in §1.2; all of Question 6 in §4.3                                                |
| HW3 / 2               | Question 6(a--e), kernel/image subspaces, image-first adapted basis, rank--nullity, and block form                                  | Complete Question 6 at the end of §4.3; image-first order preserved, distinct from the earlier kernel-first presentation; complete appendix statement and pending solution     |

Source issues and authorized treatment:

- HW1's field is R or C, including the interpolation question. Its unused
  subset T in Question 3 is preserved. Classroom references in the introduction
  and Question 9's hint become self-contained references to vector-space
  results and the comparison theorem. The comparison theorem was absent from
  the book; Lucas authorized its statement on November 9 and its proof in
  the November 10 book-wide proof request.
- HW2 Question 1's entry formula is an exercise, so Lucas authorized the
  column-by-column product definition before it. No proof of associativity
  or other requested matrix identities has been supplied.
- In HW2 Question 5(b), the source gives B size p×q, incompatible with the
  stated map on A of size p×q into matrices of size p×r. Lucas approved B of
  size q×r. In Question 6(f), the source reference to (d) becomes (e), the
  actual universal-commutation condition. The hint remains after the whole list.
- HW2 never specifies the field globally, although its numerical Questions
  9 and 12 have characteristic-sensitive claims. Lucas authorized explicit
  real-or-complex qualifications in these two shared questions. References
  to lecture slides in Questions 1 and 9 are replaced by self-contained wording.
- HW3 Question 1 introduces a general P_n basis but differentiates on P_3.
  Lucas approved taking n=3 explicitly. Question 4 prints m>0 together with
  a nonzero-M condition, which conflicts at m=1; Lucas approved m≥2.
  Question 6 never defines k; Lucas approved setting k=dim K. The original
  source conventions and all approved changes are retained in source comments.

### Homework 6 source coverage

Imported October 28, 2026, after inspecting both pages visually and extracting
their text. The original Downloads PDF is unchanged and its local copy,
`images/supplied/homework-06.pdf`, is identical. The TeX is a reconstruction of
the rendered assignment; no solutions were supplied.

| PDF page | Supplied content                                                                                                                                                                                                                                                       | Book destination and status                                                                                                                                                                             |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | Linear Algebra I / Homework 6 header; Question 1 with the upper triangular 3-by-3 matrix; Question 2 with three basis images and direct coefficient equations; Question 3 (3.1--3.4); Question 4 on eigenvector sums; Question 5 on rotations by arbitrary real angles | Question 4 in §7.1; Questions 1--2 in §7.3; Questions 5 and 3 in §7.4, after the relevant complex-eigenvalue prerequisites. Every question has one complete appendix restatement and a pending solution |
| 2        | Repeated course/assignment header; Question 6 defining nilpotence and requesting the zero-eigenvalue proof                                                                                                                                                             | §7.5 after the nilpotent examples; complete appendix restatement and pending solution. The standalone handout retains original question order 1--6                                                      |

Editorial and placement decisions:

- Keep the complete true-or-false Question 3 after complex eigenvalues and
  multiplicities, since it also tests similarity and field-dependent existence.
  Keep all four subparts together in source order. Its
  first assertion does not specify a field; do not silently restrict it to an
  infinite field or settle its truth value in the statement.
- Preserve Question 2's basis images and upper-index coefficients. Correct
  the grammar “be basis” to “be a basis”. The source calls L a map without
  explicitly stating linearity; this implicit hypothesis remains flagged
  rather than being silently inserted.
- Preserve Question 6's wording “zero matrix” for a linear transformation.
  The conclusion presumes a nonzero space if it is meant to assert that zero
  actually occurs as an eigenvalue; that hypothesis is not in the PDF and
  remains flagged. No proof or extra hypothesis is supplied by this import.
- The source omits final full stops in Questions 3.4 and 5. Supply those
  stops under the November 11 editorial pass. Preserve the unspecified
  fields of Questions 1--2 and the real-angle/possibly-complex wording in
  Question 5. Use the standard Tufte text column and margin area, matching the
  other handouts; keep local page breaks out of the shared statements.

### Homework 7 source coverage

Imported October 28, 2026, after reading both pages visually and extracting
their text. The original Downloads file remains unchanged; the identical local
copy is `images/supplied/homework-07.pdf`. The TeX reconstructs the rendered
assignment, not recovered original source. No solutions accompanied it.

On October 30, Lucas supplied typed solutions to Questions 1--4, including
all seven numbered subparts, and reattached the assignment as
`ma-gy7033fall2026homework7 (2).pdf`. Both pages were inspected again and
the reattached PDF is byte-identical to `images/supplied/homework-07.pdf`.
The solutions replace all four pending notices in the existing shared files.
Editorial corrections clarify opposite signs in 1.1, the `(u,w)` term in
1.2, the nonzero-vector hypotheses in Question 3, and completion of the
square in 4.2. Lucas explicitly authorized the short completion of 4.3's
converse for `w=sv`, including `s=0`; all zero-vector cases are retained.
The supplied minimization proof is reused through the shared solution and
is not duplicated beside the chapter's Cauchy--Schwarz theorem.

| PDF page | Supplied content                                                                                                                           | Book destination and status                                                                                                                                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1        | Header Linear Algebra II / Homework 7; Question 1 (1.1--1.2), Question 2 (2.1--2.2), Question 3, and the opening of Question 4 through 4.1 | Questions 1--2 in §8.1; Question 3 in §7.6; all of Question 4 in §8.4. Lucas confirmed the header is a typo; the handout uses Linear Algebra I. Complete statements repeated in the appendix; supplied solutions included October 30 |
| 2        | Question 4.2 minimization values; Question 4.3 squared Cauchy--Schwarz inequality and equality iff v=sw or w=sv                            | Kept with Question 4.1 as one shared exercise in §8.4, one complete appendix restatement, and handout Problem 4. No subpart is split into another exercise                                                                           |

Editorial and placement decisions:

- The author supplied this assignment for the current inner-product topic.
  Place it with Part I Chapters 7--8 without enabling the reserved Part II.
  Lucas confirmed that the PDF's Linear Algebra II course heading is a typo.
  Use Linear Algebra I in the handout title, PDF metadata, and running heads.
- Keep all point values with their subparts. The source uses 1.1–1.2,
  2.1–2.2, and 4.1–4.3. Each exercise starts at (i) in the manuscript.
- Question 3's “Without relying on the lectures, prove” is rendered as
  “Prove directly” so the shared statement remains self-contained in the book.
  Its mathematical hypotheses and conclusion are unchanged.
- Preserve the single bars in Question 4's squared norm. The surrounding book
  text identifies them with its induced norm notation. Parts 4.1--4.2 assume
  nonzero vectors, whereas 4.3 explicitly treats arbitrary vectors; retain
  both equality alternatives, including the zero-vector cases.
- Question 4.3 clarifies the earlier handwritten Cauchy--Schwarz wording with
  an exact squared statement. Its supplied proof was added October 30, with
  the author's authorized completion of the equality alternatives. Unrelated
  source issues remain unresolved.

### October 22 eigenvalue continuation and inner products

Reviewed all six pages visually on October 28, 2026. The PDF is image-only;
150-dpi page renders and a private transcription outline are retained under
`build/review/lecture-2026-10-22/`. The original Downloads file is unchanged,
and the local source copy preserves its bytes. No phone-image conversion or
additional lecture download was needed. October 22 is inferred from `261022`
in the supplied filename, rather than a printed date in the notes.

| PDF page | Supplied content                                                                                                                                                                                        | Book destination and status                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | Two-by-two and general distinct-eigenvalue criteria; abandoned elimination proof; sums, transversality, coordinate axes, three lines in a plane, unique decomposition                                   | §7.6, existing definitions merged, two examples and a three-line margin diagram added. The abandoned proof is replaced by page 2's completed argument. Classroom metadata omitted; the premature direct-sum notation is regularized, and the dimension hypothesis follows page 2's explicit correction                                                                                                                           |
| 2        | Zero-relation and unique-decomposition proof; direct sums and concatenated bases; distinct eigenspaces are transversal by successive elimination                                                        | §7.6, complete supplied uniqueness proof and distinct-eigenspace transversality proof. Existing basis-concatenation proof retained once; the dimension equality remains a consequence. Personal guesses and review annotations are source metadata                                                                                                                                                                               |
| 3        | Eigenspaces spanning V give an eigenbasis; converse asserted; nilpotent counterexample; distinct-eigenvalue corollary; “almost every matrix” density aside                                              | §7.6, supplied spanning-eigenspaces proof, with a reference to the existing nilpotent example. The converse, distinct-eigenvalue corollary, and complex entrywise-density result now have proofs authorized November 10. Density is not treated as a full-measure claim                                                                                                                                                          |
| 4        | Real dot product and transpose; squared length and cosine; abstract bilinear, symmetric, positive-definite definition; Pythagorean proof request; polynomial-space definition                           | §§8.1, 8.2, and 8.4; proof request preserved as `lec08:pythagorean-theorem` in §8.5 and fully restated in the appendix. IMG_9530 subsequently supplied its solution. |
| 5        | Integral products for polynomials and trigonometric polynomials; approximation/PDE aside; trace and matrix product; inner-product notation; nondegeneracy; complex bilinear obstruction; Cauchy–Schwarz | §§8.1–8.3 contain the definitions, examples, two supplied nondegeneracy proofs, and the map consequence, now proved under the November 10 request. The uncertain named approximation aside remains flagged. The Hermitian definition requested for Homework 8 follows the bilinear obstruction in §8.1. §8.4 deduces the approved absolute-value Cauchy--Schwarz statement and full equality condition from Lucas's shared Homework 7, Question 4.3 proof, including its authorized completion |
| 6        | Cosine relation; inner product as extra structure; coordinate construction; tentative orthonormal-basis existence; orthogonal and orthonormal families; tensor remark                                   | §§8.1, 8.4, and 8.5, with a real-plane angle schematic. The tentative basis-existence claim is flagged, and the unqualified “infinitely many” count is not promoted because the zero space is an exception                                                                                                                                                                                                                       |

Source issues and scope:

- The completed page 2 elimination argument supplies the missing general
  transversality proof. It is written as induction, preserving the successive
  removal of one eigenspace and all nonzero scalar factors. Page 3 supplies
  the forward spanning-eigenspaces argument; the converse is asserted there.
- Lucas clarified on October 28 that the density aside concerns complex
  matrices. Section 7.6 states density in the entrywise topology. No proof
  was supplied in the notes. The proof authorized November 10 uses
  triangularization and a controlled diagonal perturbation. Do not conflate
  density with a full-measure assertion or extend it to diagonalization
  over the reals.
- Cauchy–Schwarz is written without an absolute value and with an equality
  condition that fails for negative multiples and a zero-vector case. The
  author explicitly approved the standard absolute-value statement, with
  equality exactly for a linearly dependent pair, including zero-vector cases.
  Section 8.4 now contains that statement. Homework 7, Question 4.3, retains
  the precise squared version and both equality alternatives as an exercise.
  Its proof is now supplied by Lucas in the shared Homework 7 solution,
  with the authorized completion of the equality alternatives. The November
  10 local proof deduces the norm formulation and dependent-pair condition
  from that shared argument without copying its source.
- The October 22 source explains why complex bilinearity fails and asks
  about conjugation. On December 3 Lucas requested a formal Hermitian
  definition in §8.1 for Homework 8. It uses the convention supplied by
  the later polarization notes. The orthonormal-basis existence aside in
  the October 22 source is expressly tentative.
- The approximation/PDE motivation is retained, but its phonetic proper name,
  explicitly marked misspelled, remains unidentified rather than guessed.
- The October 22 PDF treats induced norms. The [Lecture 8 photographs](#lecture-8-photo-coverage)
  subsequently supplied the general norm axioms, triangle inequality,
  Gram–Schmidt construction and polynomial example.

### Homework 5 source coverage

Reviewed both PDF pages visually and against their extracted text on October 5, 2026. The original is preserved locally as `images/supplied/homework-05.pdf`.
The rendered PDF supplies the questions; the TeX is a faithful reconstruction,
not recovered original source. No solutions accompanied the homework PDF.

On October 6, Lucas supplied the solution to Problem 1 directly in
`problems/ps05/01-bilinear-antisymmetry/solution.tex`. Its bilinear expansion
of A(v+w,v+w), cancellation of the diagonal terms, and antisymmetry conclusion
are reused in the appendix and standalone handout.

Lucas also supplied the solution to Problem 2 directly in
`problems/ps05/02-two-by-two-determinant/solution.tex`, requesting the geometric
interpretation in its main body. The proof uses the assignment's actual
columns v = ae_1 + be_2 and w = ce_1 + de_2, and factors the final basis value
as (ad−bc)A(e_1,e_2). The parallelogram and normalized oriented-area explanation
come from the supplied §5.1 material.

On October 7, Lucas supplied solutions to Problems 3–6 in their shared files
and requested an audit of his written solutions. The review preserves the
column-expansion arguments, corrects the determinant function's domain in
Problem 3, explains why triangular columns force the diagonal selection in
Problem 5, and covers both index orders in Problem 6. Problems 1–2 were
reviewed and retained unchanged.

For Problem 7, Lucas supplied the expected value 65 and then the handwritten
calculation in IMG_9218.heic and IMG_9219.heic, requesting its successive
column-operation style. Both photos are preserved in
`images/supplied/hw05-solutions/` and transcribed into the shared solution.
IMG_9218 supplies the operations on columns 3 and 2; IMG_9219 continues with
column 1 and the diagonal product. The review corrects 4 − 3/5 to 17/5,
retains the second entry 2 of the updated third column, and carries those
corrections through the remaining arithmetic. The final diagonal entries
are 65/41, 41/17, 17/5, and 5, whose product is 65. Each operation and its
resulting matrix are shown explicitly, following Lucas's presentation preference.

On October 8, Lucas supplied the solution to Problem 8 directly in
`problems/ps05/08-permutation-matrices/solution.tex` and requested visible
red corrections. The review covers all five parts, preserving the row/column
count, column-multiplication, and basis-expansion arguments. It corrects
the multiplication order to P_sigma v and the final basis index to sigma(n),
makes the finite-set bijectivity and product-column justifications explicit,
and clarifies the inverse index used to read an output coordinate.
After Lucas completed (d) and (e), he requested the same review for those
parts. The composition proof distinguishes (sigma composed with tau)(k)
from the permutation itself and uses agreement on the standard basis to
justify matrix equality. The determinant-sign proof retains his transposition
argument, corrects the matrix name to P_sigma, and explicitly uses
D(e_1,...,e_n) = 1. The supplied solution is complete; the red marks remain
visible for the author's comparison.

| PDF page | Supplied content                                                                                                         | Destination and status                                                                                                                                                                                     |
| -------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | Assignment title, determinant definition over F, normalized function D, and standard-basis column-expansion instructions | Original introduction in `problems/ps05.tex`; computation passage in `problems/ps05/column-expansion.tex`, reused in §5.4 and the solutions appendix. Existing real determinant definition remains in §5.4 |
| 1        | Problems 1–5                                                                                                             | Shared statements mapped above: Problem 1 in §5.1; Problems 2–5 in §5.4. Appendix positions are 35, 36, 40, 37, and 38 respectively; the handout retains assignment order                                  |
| 2        | Problems 6–7                                                                                                             | Shared statements in §5.4, appendix positions 41 and 39 respectively, and the handout; column entries and the four-by-four matrix are preserved                                                            |
| 2        | Problem 8 and its five subparts (a–e)                                                                                    | Complete shared definition, example, and subparts in §5.4, appendix order 42, and the handout. The whole question is placed after the determinant definition because part (e) needs it                     |

Preserve Problem 2's matrix `[a c; b d]`, Problem 8(c)'s superscript
coordinates, the column convention `c_k = e_{σ(k)}`, and the punctuation
after part (b). Problem 4's source equation tag `(1)` is local to the handout;
it does not override the book's equation sequence. Problem 7's phrase
“described above” refers to the shared column-expansion passage in all three
outputs. Problem 8 now contains the author's complete solution, with red review
edits throughout (a)–(e); the related
two-by-two calculation already in §5.1 is retained in the main text.

The assignment uses a general field F in its introduction and Problem 6,
whereas Chapter 5's supplied lecture development currently uses R. The
handout retains the original F notation; it does not silently generalize the
book's normalized antisymmetric-function theorem. The characteristic-2
ambiguity recorded for Week 5 remains unresolved. The field hypotheses and
unresolved lecture proof gaps are unchanged by the authorized homework review.

### Homework 4 solution-photo coverage

All 24 photos were read visually on October 1, 2026. Converted JPEGs are
preserved locally in `images/jpeg/HW04/`. The problem statements still
come from the original homework PDF, not these handwritten copies.

| Original photos   | Supplied content and destination                                                                                                                                |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IMG_9174–IMG_9175 | Review of kernel, image, nullity, rank, the inclusion map, and injective/surjective/bijective maps; already covered in §§4.1–4.3 and the prerequisites appendix |
| IMG_9176–IMG_9177 | Problem 1(a), row reduction and kernel basis                                                                                                                    |
| IMG_9178–IMG_9181 | Problem 1(b–c), column dependencies, both image inclusions, independence, and dimensions                                                                        |
| IMG_9182          | Problem 1(d) and Problem 2(a), map tests and rank–nullity                                                                                                       |
| IMG_9183          | Problem 2(b–c), isomorphism and injectivity contradiction                                                                                                       |
| IMG_9184          | Problem 2(d) and Problem 3(a), negative-nullity contradiction and prescribed subspaces                                                                          |
| IMG_9185–IMG_9186 | Problem 3(a–b), coefficient choices, final formula, and standard matrix; start of 3(c)                                                                          |
| IMG_9187–IMG_9188 | Problem 3(c), both kernel/image inclusions and recap                                                                                                            |
| IMG_9189          | Problem 3(d) and Problem 4(a), dimensions and kernel equations                                                                                                  |
| IMG_9190–IMG_9191 | Problem 4(a–b), kernel parametrization and preliminary basis choices                                                                                            |
| IMG_9192          | Problem 4(b–c), final ordered domain basis and image basis                                                                                                      |
| IMG_9193          | Problem 4(c–e), independence, coordinate matrix, and L(E) = FM                                                                                                  |
| IMG_9194–IMG_9195 | Problem 5(a–b), kernel, image, dimensions, and map tests; repeated differentiation-linearity reminder already in §4.4                                           |
| IMG_9196–IMG_9197 | Problem 5(c–d), final differentiation matrix and rescaled basis                                                                                                 |

Editorial discrepancies are recorded here and in solution-source comments.
The transcription uses the final formula `(x-y+z)(1,2,1)` in Problem 3,
the final domain basis `((1,-2,1),(1,0,0),(0,1,0))` in Problem 4,
and the coefficient `3a` from the final differentiation matrix in Problem 5.
Earlier incompatible signs, preliminary bases, and the handwritten cubic
derivative coefficient `2a` are superseded by those final calculations.
Problem 2(d) retains the completed negative-nullity contradiction rather
than the earlier claim of zero nullity.

The drafts of Problems 3(c) and 4(a) sometimes restrict arbitrary coefficients
to zero when discussing a whole kernel. The transcription instead uses the
generator evaluations already supplied in Problem 3(a) and the complete
system parametrization already supplied in Problem 4(a). Those arguments
apply to every vector of the indicated span; the zero-only draft arguments
are not reproduced. No alternate map, basis choice, or exercise was added.

### Lecture-note provenance and editorial additions

The September 17 file's title slide prints **September 10, 2026**. Placement
follows the supplied filename and September 17 calendar session; the discrepancy
is retained in this source record and source comments.

#### September 17 page coverage

All 33 pages were visually audited again on November 11, 2026, when Lucas
reattached `ma-gy7033lecture20260917.pdf` and requested more explicit
Chapter 3 examples and the derivation of `L(E)=FM`. The new attachment is
byte-identical to `images/supplied/lecture-2026-09-17.pdf`. The original
Downloads file remains unchanged. Page renders and the transcription outline
are retained in ignored `build/review-chapter03/`.

| PDF page | Supplied content                                                                   | Book destination and status                                                                                                                                                                                |
| -------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | Title, lecturer, institution, September 10 date                                    | Source metadata; date discrepancy retained above, with Chapter 3 following the supplied filename and established course order                                                                              |
| 2        | Systems and linear-map outline                                                     | Chapter 3's existing section order                                                                                                                                                                         |
| 3        | Three-equation and two-equation examples in matrix form                            | §3.1, Matrix form, both supplied examples                                                                                                                                                                  |
| 4        | General n-equation, m-unknown system and Ax=b                                      | §3.1, Matrix form, with dimensions explicit                                                                                                                                                                |
| 5        | One solution, infinitely many, inconsistent equations, and identity system         | §3.1, Matrix form, supplied cases and existing solution-set diagram                                                                                                                                        |
| 6        | Two-equation elimination and row rescaling                                         | §3.1, Augmented matrices and row operations, first worked example                                                                                                                                          |
| 7        | Further elimination and free-parameter solution                                    | §3.1, same example, full resulting formulas                                                                                                                                                                |
| 8        | Augmented homogeneous form with last coordinate -1 and allowed row operations      | §3.1, augmented-matrix definition and operation description; nonzero rescaling explicit                                                                                                                    |
| 9        | Five-variable example and augmented matrix                                         | §3.1, second row-reduction example, setup                                                                                                                                                                  |
| 10       | Successive reductions of that matrix                                               | §3.1, same example, all supplied intermediate matrices                                                                                                                                                     |
| 11       | Upper-triangular system and bottom-up solution                                     | §3.1, Triangular systems and factorization, complete worked calculation                                                                                                                                    |
| 12       | Conditional LU strategy, sparse matrices, efficient multiplication                 | §3.1, same subsection; factorization is conditional, with no unsupplied existence theorem or algorithm added                                                                                               |
| 13       | Elementary row operations and column/variable reordering                           | §3.1, Augmented matrices and row operations, repeated description merged                                                                                                                                   |
| 14       | Identity normalized system                                                         | §3.1, Normalized systems, first case                                                                                                                                                                       |
| 15       | Identity-plus-remaining-columns form and free variables                            | §3.1, Normalized systems, second case                                                                                                                                                                      |
| 16       | Identity-over-zero form and consistency constraints                                | §3.1, Normalized systems, third case, with consistent index ranges                                                                                                                                         |
| 17       | Combined normalized form                                                           | §3.1, Normalized systems, fourth case, including free variables and zero-row constraints                                                                                                                   |
| 18       | Linear functionals, maps, and the zero image                                       | §3.2, Linearity and linear functionals, common-field formulation                                                                                                                                           |
| 19       | Prescribing basis-vector images and extending by linear combinations               | §3.2, Prescribing a map on a basis, complete supplied formula                                                                                                                                              |
| 20       | Map with coefficients 3, -2, 5, 6, its matrix, and evaluations at (1,1) and (-2,3) | §3.2, expanded worked example recovering the columns from basis-vector images, retaining both numerical evaluations                                                                                        |
| 21       | C⁰/C¹ function spaces and differentiation linearity                                | §4.4, differentiation definition and sum/scalar calculation; §3.2 retains its pointer rather than repeating the proof                                                                                      |
| 22       | General F²-to-F³ calculation from the images of (1,0) and (0,1)                    | §3.3, Matrices in standard bases, expanded two-image example with the linearity and column-combination stages visible                                                                                      |
| 23       | General F^m-to-F^n matrix assembled from images                                    | §3.3, Matrices in standard bases, expanded basis/column calculation                                                                                                                                        |
| 24       | Vector space of linear maps and bijective linear matrix correspondence             | §3.2, The vector space of linear maps; §3.3, correspondence and explanation of injectivity, surjectivity, and linearity                                                                                    |
| 25       | T from F² to F³ with columns (2,1,-1) and (-1,1,3)                                 | §3.2, expanded three-output example, component rule, basis images, and matrix multiplication                                                                                                               |
| 26       | Separate output-basis expansions of L(e_j) and assembly of M                       | §3.3, Matrices in arbitrary bases, full first/last expansions, coefficient matrix, and individual-column verification                                                                                      |
| 27       | Basis rows E,F and L(E)=FM                                                         | §3.3, same subsection, explicit meaning of the basis-row products and the labelled basis-image identity                                                                                                    |
| 28       | Input expansion v=Ea, substitution into L, and regrouping into F(Ma)               | §3.3, same subsection, full expanded calculation before compact notation                                                                                                                                   |
| 29       | Input/output bases and coordinate interpretation of the matrix                     | §3.3, same subsection, explanation of the roles of a, Ma, and F(Ma), with the existing coordinate diagram                                                                                                  |
| 30       | Composition and product order                                                      | §3.3, Composition, complete supplied matrix calculation                                                                                                                                                    |
| 31       | Invertibility, injectivity/surjectivity, and images of a basis                     | §3.3, Invertible maps and inverse matrices; existing November 10 proof includes the basis assertion                                                                                                        |
| 32       | Inverse-linearity proof request and inverse-matrix calculation                     | §3.3, shared `lec03:inverse-is-linear` exercise and supplied inverse-matrix derivation. The prerequisite has a local proof authorized November 10; the separate authored exercise solution remains pending |
| 33       | Simultaneous basis change and M'=B⁻¹MA                                             | §3.3, Changing both bases, complete supplied formula and calculation                                                                                                                                       |

The book presents this material through self-contained exposition. Lecture
handouts and slides are documented here for editorial provenance, without
citations, links, or references to them in the reader-facing book or bibliography.

On September 30, 2026, Lucas authorized additional kernel context in §4.1:
the name's etymology and its distinction from image-processing kernels,
null-space and nullity terminology, homogeneous equations, measurement
ambiguity, and uniqueness of solutions, with a forward link to the
rank--nullity theorem. The §4.1 diagram uses the coordinate map from §3.2
to identify every input that maps to zero. Its §4.2 companion shows the
domain, kernel, image, and codomain. The original schematics were inspired
by Wikipedia and Pillsmarch's Commons illustration. The bibliography records
the sources, and the diagram attribution and licences appear in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Lucas also supplied the matrix-rank notes in §4.3 on September 30, 2026:
the bound for an m-by-n matrix, the maximum number of independent
columns, and rank as a measure of a system's non-degeneracy. The text
states the row/column convention explicitly and distinguishes full rank
from consistency for a particular right-hand side.

On October 1, 2026, Lucas requested explicit bounds on rank and nullity.
Section 4.1 explains nonnegative nullity and the empty basis of the zero
kernel. Section 4.3 records the rank and nullity ranges for an m-by-n
matrix and derives the sharper nullity lower bound from rank--nullity.

Lucas also requested context and a visual aid for the adapted-matrix
subsection in §4.3 on October 1, 2026. The added explanation connects
matrix columns to basis-vector images, describes each zero and identity
block, and reads the matrix as an operation on two input coordinate groups.
Margin notes explain the motivation and dimension convention; an original
TikZ block schematic shows the basis ordering. This elaborates the existing
construction. The basis-extension prerequisite and adapted-basis proof
were subsequently completed under Lucas's November 10 proof request.

Lucas then requested practical notes on constructing the matrix from
L(E) = FM. The new walkthrough in §4.3 uses September 24 slides 16–19
and the existing R³-to-R² example. It explains the column notation,
solving for coefficients in the codomain basis, the coordinate-matrix
identity CE = FM, and the check obtained by multiplying FM. The original
example is expanded with its three basis images and coefficient columns;
no homework solution is supplied.

### October 8 Week 6 source coverage

The supplied `ma-gy7033lecture20261008.pdf` has 20 pages and prints
October 8, 2026 on its title page. The eight LEC06 photos were reviewed
alongside every PDF page on October 22. Originals remain in `images/LEC06/`,
with readable 3024-by-4032 JPEG copies in `images/LEC06/jpeg/`.
`scripts/jpeg.sh` ran first, but macOS `sips` produced metadata-only JPEGs;
the bundled `heif-convert` decoded the originals successfully. The same
conversion issue and fallback applied to all fourteen LEC07 photos.

The photos begin with pullbacks, so Chapter 6 follows that progression.
The official notes supply the matrix-property arguments, transposes, systems,
and determinant map between different spaces. Eigenvalues introduced at the
end of LEC06 are consolidated into Chapter 7. Repeated determinant definitions
remain in §5.4, and the LEC07 determinant-coordinate proof is placed in §6.2.

Lucas requested a separate introduction to the matrix rules on December 17.
[Section 5.5](sections/linear-algebra-i/05-multilinear-algebra-and-determinants/05-basic-properties-of-the-determinant.tex)
uses the normalization theorem in §5.3 and the results on pages 5–10 of
the October 8 handout. The diagram combines the stretch and reflection
from §5.1 with the matrix from the Introduction. The calculation for two
arbitrary edges is new and appears in review blue. The source proofs
remain in §§6.3–6.4.

| Photo    | Supplied content                                                                                          | Book destination and status                                                                                                                        |
| -------- | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| IMG_9262 | Pullback of scalar-valued functions by composition; reversed direction; pullback of multilinear functions | §6.1, Pullback by composition. General function spaces use F(X,F), distinguished from the linear dual                                              |
| IMG_9263 | Proportional top-degree forms, dimension one, endomorphisms of a line, determinant as scalar pullback     | §6.1, The space of top-degree forms; §6.2, determinant definition and normalized/unnormalized formulas                                             |
| IMG_9264 | Three-dimensional map, expanded cancellation and shorter elimination from the last input; value 70        | §6.2, Computations using multilinearity; both cancellation presentations merged with normalization explicit                                        |
| IMG_9265 | Sparse determinant -60; matrix/endomorphism multiplicativity; beginning of composition argument           | §6.2, sparse example with +2 in row 4, column 2; §6.3, composition and matrix-product theorems                                                     |
| IMG_9266 | Pullback scaling; singularity proof using a kernel vector in a basis; inverse determinant                 | §6.3, complete supplied arguments. Misplaced contrapositive wording replaced by the two valid implications                                         |
| IMG_9267 | Eigenvalue definition and motivating energy quotient                                                      | §7.1, definition and A motivating quotient. Critical-point/eigenvector claim remains flagged at Lucas's direction; no symmetry hypothesis inserted |
| IMG_9268 | Eigenbasis gives a diagonal matrix; eigenvalue iff singular shift                                         | §7.5, diagonal representation; §7.1, determinant criterion. Incorrect nonzero sign corrected using IMG_9320 and the official PDF                   |
| IMG_9269 | Expansion of det(L-lambda I), role of the identity rather than coordinate swap, degree-n polynomial       | §§7.1–7.2. Scalar multiplication by lambda I explained in the body; multilinear expansion retained                                                 |

| PDF page | Supplied content                                                              | Book destination and status                                                                                                                                           |
| -------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | Course, lecturer, title, October 8 date                                       | Source metadata; chapter scope recorded here                                                                                                                          |
| 2        | Matrix and endomorphism determinant outline                                   | Chapter 6 organization; photo order retained                                                                                                                          |
| 3        | Normalized antisymmetric function, coordinate expansion, matrix determinant   | Repetition of §§5.3–5.4; referenced from Chapter 6 rather than duplicated                                                                                             |
| 4        | Uniqueness/normalization characterization and row-indexed determinant formula | Existing §5.4 and §5.3 normalization theorem; proof/computation distinction retained in §6.3 and the examples                                                         |
| 5        | Matrix determinant product theorem                                            | §6.3, Products of matrices                                                                                                                                            |
| 6        | Supplied product proof via D_A and top-degree proportionality                 | §6.3, complete matrix-product proof                                                                                                                                   |
| 7        | Invertible determinant nonzero; reciprocal formula                            | §6.3, invertibility theorem and product identity                                                                                                                      |
| 8        | Rank normal form and singularity equivalence                                  | §6.3, concluding matrix argument. Nonzero-image basis vectors placed first; J_r denotes the n-by-n partial identity, avoiding confusion with Chapter 4's r-by-r block |
| 9        | Rectangular transpose and reversal of products                                | §6.4, Transpose; dimensions and row/column indices stated consistently                                                                                                |
| 10       | Transpose preserves determinant, permutation proof                            | §6.4, complete inverse-permutation reindexing proof                                                                                                                   |
| 11       | Alternative PLU calculation                                                   | §6.4, conditional factorization remark. No factorization existence theorem or construction invented                                                                   |
| 12       | Square systems, unique solution or singular alternatives                      | §6.4, Square systems of equations, linked to the existing affine kernel family                                                                                        |
| 13       | Pullback, multilinearity/antisymmetry, spaces of forms, linear induced map    | §6.1, Pullback by composition                                                                                                                                         |
| 14       | Top-degree forms, proportionality and basis-value ratio, dimension one        | §6.1, proposition and supplied argument. Scalar b/c typo regularized                                                                                                  |
| 15       | Endomorphism determinant as scalar on top-degree forms                        | §6.2, definition and evaluation formulas                                                                                                                              |
| 16       | Three-dimensional calculation with determinant 70                             | §6.2, first computation, merged with IMG_9264                                                                                                                         |
| 17       | Sparse matrix with -2 in row 4, column 2, determinant +60                     | §6.2, explicit variant after the photo's -60 example; both matrices preserved                                                                                         |
| 18       | Composition multiplicativity proof                                            | §6.3, Composition of endomorphisms. Missing det(L1) in one intermediate line corrected from the surrounding identities                                                |
| 19       | Singular maps and inverse determinant                                         | §6.3, complete supplied kernel/basis and inverse arguments; malformed multilinear input regularized                                                                   |
| 20       | Determinant of a map between different equal-dimensional spaces               | §6.5, determinant is the pullback map between two one-dimensional form spaces; no canonical scalar asserted                                                           |

Week 6 source issues and boundaries:

- IMG_9265 and PDF page 17 have different matrices, with determinants -60
  and +60 respectively. Neither answer was substituted for the other.
- The photos' general field notation is narrowed to R or C in the new
  algebraic chapters; the characteristic-2 issue from Week 5 is not resolved
  or generalized away. Real oriented volume remains distinguished from forms
  over a complex vector space.
- The function-space notation X* in IMG_9262 is broader than the linear dual.
  The text uses F(X,F) for all scalar-valued functions and V* for linear ones.
- The PLU construction is not supplied. The matrix factorization calculation
  is therefore conditional. The earlier normalized-form existence and
  basis-extension gaps were resolved under the November 10 proof request.
- IMG_9267 does not assume M is symmetric when claiming that critical points
  of its energy quotient are eigenvectors. Lucas asked on October 22 to leave
  this claim flagged. The quotient is included, while the claim is retained
  only in the source comment and this issue record.
- IMG_9268's nonzero determinant criterion is contradicted by its own
  singularity condition, IMG_9320, and the PDF. The book uses zero.

### October 15 Week 7 source coverage

The supplied `ma-gy7033lecture20261015 (2).pdf` has 26 pages and prints
October 15, 2026 on its title page. All fourteen LEC07 photos and all PDF
pages were read visually on October 22. Originals remain in `images/LEC07/`;
converted JPEGs are in `images/LEC07/jpeg/`. The official notes fill the
photo gaps on multiplicity, the identity/Jordan comparison, and nilpotent
endomorphisms. Photo-only eigenspace proofs, the non-similarity example,
and direct sums remain included.

Neither supplied PDF contains a new unanswered proof-request exercise.
IMG_9330's heading Prove introduces the following worked basis proof; it is
presented as a proposition with its supplied proof. The homework and lecture
exercise placement maps retain their existing identities and ordering.

| Photo    | Supplied content                                                                                             | Book destination and status                                                                                                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IMG_9317 | Permutation-matrix review; determinant scaling and coordinates of an endomorphism                            | Existing §5.4 permutation-matrix question; §6.2 determinant formula and §7.1 coordinate correspondence                                                                                                      |
| IMG_9318 | Multilinear coordinate proof det(L)=det(M); eigenvector definition, zero eigenvalue, scalar multiples        | §6.2, Agreement with the representing matrix; §7.1, definitions and immediate properties                                                                                                                    |
| IMG_9319 | Eigenspace includes zero, subspace proof, positive dimension, distinct-eigenspace intersection proof         | §7.1, both supplied proofs retained in the body                                                                                                                                                             |
| IMG_9320 | Eigenvalue/kernel/determinant equivalence; characteristic polynomial degree and constant; two bases          | §§7.1–7.2, determinant criterion, expansion, and basis change                                                                                                                                               |
| IMG_9321 | Similarity, determinant invariance, shifted similarity and characteristic-polynomial invariance              | §7.2, definitions and supplied calculations, using F=EH and N=H^{-1}MH consistently                                                                                                                         |
| IMG_9322 | Kernel isomorphism; zero and nonzero nilpotent matrices have the same polynomial but are not similar         | §7.2, kernel diagram and counterexample. Arrow directions corrected using the displayed calculation                                                                                                         |
| IMG_9323 | Diagonal matrix example, coordinate eigenvectors, polynomial; diagonalizability definitions                  | §7.3, diagonal example; §7.5, matrix and endomorphism definitions                                                                                                                                           |
| IMG_9324 | Eigenbasis matrix identity; triangular determinant and polynomial; non-diagonalizability means no eigenbasis | §§7.3 and 7.5, formulas and eigenbasis equivalence                                                                                                                                                          |
| IMG_9325 | Coordinate-swap matrix, roots +/-1 and both eigenspaces                                                      | §7.3, complete example. Final -1 basis vector sign corrected from its preceding kernel equation and PDF page 15                                                                                             |
| IMG_9326 | Rotation matrix, real versus complex roots, complex powers, conjugate, modulus, reciprocal                   | §§7.3–7.4, real calculation and complex arithmetic                                                                                                                                                          |
| IMG_9327 | Complex rotation eigenspaces and action (x,y) -> (-y,x)                                                      | §7.4, both eigenspaces; action retained in §7.3. Isolated sign error in B-iI corrected consistently                                                                                                         |
| IMG_9328 | Two diagonalization criteria; two-subspace trivial intersection; stronger family transversality              | §7.6, definitions, elementary two-space argument, and criteria. This photo supplies no proofs of the criteria; the October 22 continuation now supplies the general transversality and eigenbasis arguments |
| IMG_9329 | Zero relation and uniqueness of components; direct sums; concatenated bases and dimension sum                | §7.6, properties, definition, and basis proposition                                                                                                                                                         |
| IMG_9330 | Independence and spanning proof for the concatenated list of bases                                           | §7.6, complete supplied proof; crossed-out indexing drafts omitted                                                                                                                                          |

| PDF page | Supplied content                                                        | Book destination and status                                                                                                                                                                         |
| -------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | Course, lecturer, title, October 15 date                                | Source metadata                                                                                                                                                                                     |
| 2        | Eigenvalues/polynomials, complex spaces, diagonalization outline        | Chapter 7 organization, with photo-only direct sums in §7.6                                                                                                                                         |
| 3        | Endomorphism eigenvalues, singular shifts, zero eigenvalue, eigenspaces | §7.1, definitions and determinant criterion                                                                                                                                                         |
| 4        | Matrix eigenvalues and determinant criterion                            | §7.1, Matrices and coordinates                                                                                                                                                                      |
| 5        | Coordinate expansion connecting eigenvectors of L and M                 | §7.1, complete double-sum argument. Final word eigenvalue corrected to eigenvector                                                                                                                  |
| 6        | F=EH, representing-matrix and eigenvector basis changes                 | §7.2, Changing the basis                                                                                                                                                                            |
| 7        | Similarity, equal determinants, transformed eigenvector                 | §7.2, definition and invariant proposition; incomplete final sentence completed using page 6's full equivalence                                                                                     |
| 8        | Kronecker delta, permutation expansion of p_M, degree and roots         | §7.2, Characteristic polynomials                                                                                                                                                                    |
| 9        | Intrinsic p_L, multilinear coefficient expansion, equality with p_M     | §7.2, full normalized-form expansion and coordinate identity                                                                                                                                        |
| 10       | Similarity of shifted matrices; characteristic-polynomial invariance    | §7.2, supplied proof                                                                                                                                                                                |
| 11       | Diagonal example, coordinate eigenvectors and characteristic polynomial | §7.3, diagonal example, merged with IMG_9323                                                                                                                                                        |
| 12       | Lower triangular example and product polynomial                         | §7.3, triangular example and general product formula                                                                                                                                                |
| 13       | Triangular eigenvalues and the last standard basis eigenvector          | §7.3, Te_3=fe_3 and distinction from the other eigenvector calculations                                                                                                                             |
| 14       | Coordinate-swap row reduction and zero kernel away from roots           | §7.3, complete row-reduction chain                                                                                                                                                                  |
| 15       | Coordinate-swap eigenspaces for +/-1                                    | §7.3, both eigenspaces, including zero and specifying nonzero eigenvectors                                                                                                                          |
| 16       | Rotation matrix, row reduction, no real eigenvalues, complex roots      | §7.3, real calculation and transition to §7.4                                                                                                                                                       |
| 17       | Complex numbers, conjugation, modulus, reciprocal                       | §7.4, Complex arithmetic; reciprocal restricted to nonzero numbers                                                                                                                                  |
| 18       | Rotation example over C and complex eigenspaces                         | §7.4, Returning to the rotation example; equivalent photo parametrizations retained                                                                                                                 |
| 19       | Fundamental theorem of algebra, roots counted with multiplicity         | §7.4, Roots and multiplicities. Supplied statement now accompanied by the proof authorized November 10, with elementary real-analysis prerequisites named                                           |
| 20       | Identity matrix, repeated eigenvalue with full eigenspace               | §7.4, identity/Jordan comparison                                                                                                                                                                    |
| 21       | Jordan example and eigenspace-dimension bound                           | §7.4, comparison and bound, with a block-determinant proof authorized November 10. Printed (0,c) corrected to (c,0) using the displayed equation v2=0; the source does not supply the bound's proof |
| 22       | Diagonalizable matrix, diagonal entries, columns of S form a basis      | §7.5, definition and forward direction of the theorem                                                                                                                                               |
| 23       | Columns of S are eigenvectors; converse construction                    | §7.5, complete eigenbasis equivalence proof                                                                                                                                                         |
| 24       | Diagonalizable endomorphism and basis-independent formulation           | §7.5, definition and displayed diagonal representation                                                                                                                                              |
| 25       | Map L(e1)=e2, L(e2)=0 is not diagonalizable                             | §7.5, abstract nilpotent example; nonzero-vector condition explicit                                                                                                                                 |
| 26       | Upper nilpotent matrix with only eigenvalue zero                        | §7.2, existing supplied counterexample; §7.5 references its one-dimensional eigenspace rather than copying the example                                                                              |

Week 7 source issues and proof gaps:

- Signs and index directions were checked against the complete equations,
  not isolated handwritten arrows. The swap matrix's -1 eigenvector is
  (1,-1), the rotation matrix retains entry -1 in its upper-right corner,
  and the upper Jordan matrix's eigenspace is span(1,0).
- For N=H^{-1}MH, the kernel maps are H^{-1}:ker M -> ker N and
  H:ker N -> ker M. The photo's mislabeled inverse arrow is not reproduced.
- The characteristic polynomial convention is det(M-xI), with leading
  coefficient (-1)^n. A repeated root does not determine eigenspace dimension;
  both supplied examples illustrating this are retained.
- The photos define a transversal family by Sj intersect sum(other Si)={0}.
  Pairwise trivial intersections are weaker. The book does not infer the
  family condition from the pairwise eigenspace proposition.
- The fundamental theorem of algebra and the eigenspace-dimension upper bound
  have no supplied proofs. Their newly authored proofs were authorized
  November 10. The two photo-only
  diagonalization criteria initially had no proofs; the October 22 continuation
  now supplies distinct-eigenspace transversality and the eigenbasis argument.
  The November 10 pass completes the converse and distinct-eigenvalue
  corollary. The supplied concatenated-basis proof remains included.
- The source pages contain equations and map arrows, with no pictorial
  bitmap diagram. Following the imagegen skill's code-native guidance, the
  kernel arrows are redrawn in editable TikZ; no generated raster asset is needed.

### October 1 Week 5 source coverage

Reviewed every PDF page and all seven photos visually on October 5, 2026.
The PDF's filename and the author's Week 5 identification place the content
on October 1, although its title page prints **September 10, 2026**. No later
course content or linked proof was fetched. The supplied material contains no
new proof-request exercise, so the lecture exercise placement map is unchanged.

Original HEIC photos remain in `images/LEC05/`; readable JPEG copies are in
`images/LEC05/jpeg/`. For these files, `scripts/jpeg.sh`/`sips` returned JPEG
headers without pixel data despite reporting success. The images were
reconverted with the bundled `heif-convert` utility, preserving originals.

| Photo    | Supplied content                                                                                                                    | Book destination and status                                                                                                                                                                                                                                                                                                                                                                        |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IMG_9207 | Parallelogram sketch, ordinary and oriented area, bilinearity, A(v,v) = 0, doubling both inputs, antisymmetry, tensor terminology   | §5.1, Parallelograms and their area; Oriented area and bilinearity. Formal bilinear-function definition lists both additivity identities and the combined scalar identity; the two-input doubling warning and a proposition collecting equal-input vanishing and antisymmetry follow. Absolute-value scaling is assigned to ordinary area; signed scaling follows the later photo formulas and PDF |
| IMG_9208 | Parallelepiped sketch, unit-volume normalization, n-input function, permutations, identity, closure, inverses, associativity        | §5.1, Oriented volume; §5.2, Permutations and composition; §5.3, Multilinearity and antisymmetry. General-field notation remains a source-scope issue below                                                                                                                                                                                                                                        |
| IMG_9209 | Transpositions, decomposition, parity independence, sign definition and properties                                                  | §5.2, all three subsections; decomposition, parity independence, and sign identities have proofs authorized November 10, absent from the supplied source                                                                                                                                                                                                                                           |
| IMG_9210 | All maps T_n, sign extension by zero, multilinearity, antisymmetry/alternation                                                      | §5.2, Extending the sign to all maps; §5.3, Multilinearity and antisymmetry, in the PDF's real scope                                                                                                                                                                                                                                                                                               |
| IMG_9211 | Repeated-input vanishing, nonbijective selections, alternating converse, oriented-volume terminology, iterated coordinate expansion | §5.3, Multilinearity and antisymmetry; Expansion in a basis. Converse now has the two-slot proof authorized November 10                                                                                                                                                                                                                                                                            |
| IMG_9212 | Expansion over T_n and S_n, factoring out the basis value, determination by normalization                                           | §5.3, Expansion in a basis; Normalization and uniqueness. Crossed-out draft line omitted; surviving formulas retained                                                                                                                                                                                                                                                                              |
| IMG_9213 | Standard coordinate basis, matrix columns, normalized determinant and permutation formula                                           | §5.4, Determinant, using upper row indices and lower column indices                                                                                                                                                                                                                                                                                                                                |

| PDF page | Supplied content                                                                                              | Book destination and status                                                                                                                                                                                                                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | Title, lecturer, institution, September 10 date                                                               | Source metadata; date discrepancy recorded above                                                                                                                                                                                                                                                                            |
| 2        | Outline: oriented area/volume, antisymmetric multilinear functions, determinant                               | Chapter 5 outline; permutations retained as a separate prerequisite section                                                                                                                                                                                                                                                 |
| 3        | Parallelogram definition and linear-combination diagram                                                       | §5.1, Parallelograms and their area; Figure 5.1                                                                                                                                                                                                                                                                             |
| 4        | Basis coordinates, positive height, width, and unit-area normalization                                        | §5.1, Parallelograms and their area; positive-height panel of Figure 5.2                                                                                                                                                                                                                                                    |
| 5        | Negative height and ordinary-area absolute value                                                              | §5.1, same subsection; negative-height panel of Figure 5.2                                                                                                                                                                                                                                                                  |
| 6        | Oriented area −hw and counterclockwise/clockwise signs                                                        | §5.1, Oriented area and bilinearity; signs in Figure 5.2                                                                                                                                                                                                                                                                    |
| 7        | Common-base area addition, vectors on the same side                                                           | §5.1, addition identity and left panel of Figure 5.3                                                                                                                                                                                                                                                                        |
| 8        | Common-base addition with vectors on opposite sides                                                           | §5.1, rearranged addition identity and right panel of Figure 5.3. Conflicting sign inequality omitted and recorded below                                                                                                                                                                                                    |
| 9        | Scalar rescaling of oriented area                                                                             | §5.1, bilinearity and rescaling; first two panels of Figure 5.4                                                                                                                                                                                                                                                             |
| 10       | Reflection changes the sign                                                                                   | §5.1, reflection identity; final panel of Figure 5.4                                                                                                                                                                                                                                                                        |
| 11       | Basis/orientation dependence, unit normalization, piecewise signed-area definition, zero for dependent inputs | §5.1, Oriented area and bilinearity                                                                                                                                                                                                                                                                                         |
| 12       | Linearity in each slot, bilinear terminology, equal-input vanishing, antisymmetry                             | §5.1, same subsection; formal bilinear-function definition and proposition collecting the further oriented-area properties. Equal-input vanishing is explained beside the area definition. The local proof explicitly invokes Lucas's shared Homework 5 Problem 1 argument; the source supplies no proof of the implication |
| 13       | Bilinear expansion, ad−bc, two-by-two determinant                                                             | §5.1, The determinant of a two-by-two matrix, complete supplied calculation with explicit repeated-input cancellation; author-requested basis-coordinate margin diagram in Figure 5.5                                                                                                                                       |
| 14       | Matrix columns, basis-coordinate identity, determinant as normalized oriented area                            | §5.1, same subsection and Figure 5.5; repeated calculation merged                                                                                                                                                                                                                                                           |
| 15       | Parallelepiped definition and three-vector sketch                                                             | §5.1, Oriented volume; Figure 5.6                                                                                                                                                                                                                                                                                           |
| 16       | Unit-volume basis, base plane, height coefficient, absolute volume                                            | §5.1, same subsection and Figure 5.6; height is relative to basis coordinates                                                                                                                                                                                                                                               |
| 17       | Normalized oriented volume, absolute volume, multilinearity, antisymmetry, hA(a,b)                            | §5.1, same subsection; these volume properties are supplied statements without a geometric proof                                                                                                                                                                                                                            |
| 18       | Three-dimensional column-coordinate matrix and volume/determinant identity                                    | §5.1, concluding matrix identity                                                                                                                                                                                                                                                                                            |
| 19       | General multilinearity definition, one slot at a time, real coordinate space                                  | §5.3, Multilinearity and antisymmetry; positioned after permutation prerequisites from the photos                                                                                                                                                                                                                           |
| 20       | Permutations, transpositions, four-element example, decomposition, three-element composition example          | §5.2, Permutations and composition; both examples included                                                                                                                                                                                                                                                                  |
| 21       | Transposition formula, decomposition, identity as zero transpositions                                         | §5.2, same subsection; repeated decomposition merged, proof authorized November 10 and absent from the source                                                                                                                                                                                                               |
| 22       | Parity/sign, identity and transposition signs, composition, inverse sign and reversed order                   | §5.2, Parity and the sign function                                                                                                                                                                                                                                                                                          |
| 23       | Sign-function existence/uniqueness and parity independence                                                    | §5.2, parity proof and sign verification authorized November 10; determinant-free argument, with no proof imported from the external link                                                                                                                                                                                   |
| 24       | T_n, inclusion of S_n, zero extension of the sign function                                                    | §5.2, Extending the sign to all maps                                                                                                                                                                                                                                                                                        |
| 25       | Swap antisymmetry and repeated-input argument                                                                 | §5.3, Multilinearity and antisymmetry, with the supplied vanishing argument in the body                                                                                                                                                                                                                                     |
| 26       | Permutation sign rule, nonbijective selections, all-map identity                                              | §5.3, same subsection and labelled reindexing identity                                                                                                                                                                                                                                                                      |
| 27       | Basis coordinates and full multilinear expansion                                                              | §5.3, Expansion in a basis; first-slot and iterated sums                                                                                                                                                                                                                                                                    |
| 28       | Repeated-index terms vanish; remaining tuples are permutations; antisymmetric expansion                       | §5.3, same subsection, sums over both T_n and S_n                                                                                                                                                                                                                                                                           |
| 29       | Existence/uniqueness for a chosen basis value, normalized function, proportionality                           | §5.3, Normalization and uniqueness. Coordinate expansion gives determination; the existence verification absent from the source was authorized November 10 and is now included                                                                                                                                              |
| 30       | Normalized determinant function, all-map/permutation sums, definition on columns                              | §5.4, Determinant. Column-index convention follows the photos and pages 27–28; equivalent row-indexed form from this page is also included                                                                                                                                                                                  |

Week 5 source issues and proof gaps:

- The first photo uses absolute scalar values for ordinary area before using
  signed scalars for oriented area. The text distinguishes the two functions.
  On PDF page 8, the downward vector is labelled as giving A(v₂,w) < 0 while
  w points right, contrary to pages 6 and 11. The valid addition identity is
  retained; that inconsistent inequality is not presented as a fact.
- The photos use a general field F, while the PDF uses real vector spaces.
  Chapter 5 currently follows the real case. In characteristic 2, swap-sign
  antisymmetry alone does not force equal-input vanishing; the photos' broader
  field scope requires the author's direction before generalizing these claims.
- The last factor in IMG_9213's determinant product appears to repeat lower
  index 1. The book uses lower index n, consistently with the preceding
  coordinate expansion and PDF pages 27–30.
- Transposition decomposition and parity independence lack supplied proofs.
  The November 10 completion proves both, then verifies the sign identities
  before they enter the normalized-volume construction.
- The lecture sources assert the implication from equal-input vanishing to
  antisymmetry for bilinear functions in §5.1 and multilinear functions in §5.3
  without proofs. Lucas's October 6 solution to Homework 5 Problem 1 now proves
  the bilinear implication in the appendix. The general multilinear converse
  has no supplied proof. Its November 10 proof fixes the other inputs and
  expands in two slots. The lecture's repeated-input argument proves the
  other direction in the real case.
- The normalized-volume theorem includes the supplied existence claim. The
  coordinate expansion establishes determination by the basis value, but the
  sources do not verify that the constructed formula is multilinear and
  antisymmetric. The November 10 proof verifies these properties and
  normalization directly, then uses the expansion to establish uniqueness.

### September 24 handout coverage audit

Checked every PDF page visually and against the actual book sources on
October 1, 2026. All mathematical topics in this 20-page handout are
represented below. Some belong to Chapters 1 and 3, where repeated
definitions and notation are introduced. Differentiation does not appear
in this PDF; its supplied linearity argument is on page 21 of the
September 17 handout and now appears in §4.4.

| PDF page | Supplied content                                                                                                                    | Book destination and status                                                                                                                                                                   |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | Title, author, and date                                                                                                             | Source metadata recorded above; no mathematical content                                                                                                                                       |
| 2        | Outline: kernel, image, and rank                                                                                                    | Chapter 4 outline; no additional mathematical content                                                                                                                                         |
| 3        | Kernel, image, their subspace properties, and rank                                                                                  | §§4.1–4.3 definitions                                                                                                                                                                         |
| 4        | Inclusion (x, y) ↦ (x, y, 0), its matrix, image basis, nullity, and rank                                                            | §4.3, Examples in Euclidean spaces, first example                                                                                                                                             |
| 5        | Map (x, y) ↦ (y, 0, 0), its matrix and kernel/image bases                                                                           | §4.3, Examples in Euclidean spaces, second example                                                                                                                                            |
| 6        | Zero map R² → R³, its matrix, kernel, image, and dimensions                                                                         | §4.3, Examples in Euclidean spaces, third example                                                                                                                                             |
| 7        | Projection (x, y, z) ↦ (y, z), its matrix, kernel basis, image, and dimensions                                                      | §4.3, Examples in Euclidean spaces, fourth example                                                                                                                                            |
| 8        | Map (x, y, z) ↦ (z, 0), its matrix and kernel/image bases                                                                           | §4.3, Examples in Euclidean spaces, fifth example                                                                                                                                             |
| 9        | Zero map R³ → R², its matrix, kernel, image, and dimensions                                                                         | §4.3, Examples in Euclidean spaces, sixth example                                                                                                                                             |
| 10       | Rank–nullity statement                                                                                                              | §4.3, Adapted bases and rank–nullity, theorem                                                                                                                                                 |
| 11       | Kernel-first basis, image basis, zero-kernel case, and dimension count                                                              | §4.3, adapted-basis lemma and rank–nullity proof; the source omits basis extension and image-basis verification, now proved under the November 10 request                                     |
| 12       | Injectivity, surjectivity, and isomorphism criteria                                                                                 | §4.1 Injectivity; §4.2 surjectivity criterion; §4.3 Isomorphisms                                                                                                                              |
| 13       | Fundamental kernel-first matrix example and its rank/nullity                                                                        | §4.3, A matrix adapted to the kernel and image, coordinate action and fundamental example                                                                                                     |
| 14       | Adapted bases of an abstract map and the block matrix                                                                               | §4.3, A matrix adapted to the kernel and image                                                                                                                                                |
| 15       | Existence of bases giving the fundamental block matrix                                                                              | §4.3, adapted-matrix construction using the now-proved adapted-basis lemma                                                                                                                    |
| 16       | Worked map R³ → R², its kernel, and adapted domain/image bases                                                                      | §4.3, Using the identity L(E) = FM, worked example                                                                                                                                            |
| 17       | Explicit E, F, M, the identity L(E) = FM, and L(v) = FMa                                                                            | §4.3, same worked example, expanded coefficient calculation and multiplication check                                                                                                          |
| 18       | Linearity, ordered bases, matrix columns, Einstein notation, and dependence on L, E, F                                              | §§3.2–3.3 definitions and matrix notation; §4.3 practical construction. Vector-space structures are explicit hypotheses rather than consequences of linearity                                 |
| 19       | Coordinate expansion v = Ec and derivation of L(v) = FMc                                                                            | §3.3, Matrices in arbitrary bases; §4.3 worked calculation                                                                                                                                    |
| 20       | Infinite-dimensional bases, polynomial basis, continuous-function space, Zorn's lemma, and motivation for topological vector spaces | §1.2, Bases beyond finite dimension, with the Zorn argument authorized November 10; the stronger wording about an explicit continuous-function basis remains documented in its source comment |

On September 30, 2026, Lucas requested a recall of injectivity, surjectivity,
and bijectivity, with TikZ diagrams and examples in real two- and
three-dimensional spaces. It appears in Assumed knowledge, §B.2, with links
from kernel, image, and rank. The inclusion and projection reuse maps
already discussed in §4.3; the coordinate swap is an authorized new example.
The supplied injectivity wording described the existence of outputs, which
holds for every function. The recall clarifies distinctness of outputs for
distinct inputs, and bijectivity as injectivity together with surjectivity.

Lucas also requested a single rank-section diagram connecting these
properties to rank, nullity, and domain/codomain dimensions. The original
TikZ summary in §4.3 states the finite-dimensional assumption, distinguishes
map tests from necessary dimension inequalities, and shows that bijectivity
satisfies both injectivity and surjectivity criteria.

Source gaps and current treatment:

- The adapted-basis fact in §4.3 is stated in the professor's handout, but
  basis extension and the spanning/independence verification are not proved
  there. The November 10 proofs establish both and complete the prerequisite
  chain for rank--nullity.
- The inverse-linearity exercise still awaits an authored shared solution.
  Its prerequisite fact now has a local proposition and proof in §3.3,
  authorized November 10, so the later inverse-matrix and determinant
  arguments no longer depend on a pending exercise. Kernel and image
  closure are verified in §§4.1--4.2, and the kernel criterion is explained
  in both directions within the authorized kernel expansion.
- The identity-first matrix factorization from Lucas's photos now has a
  proof authorized November 10. It remains distinguished from the
  professor's kernel-first basis order.

### Calendar lecture audit

On December 17, 2026, Lucas requested a comparison of the
[calendar](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/MA-GY7033Fall2026Calendar.html)
with Part I and its exercises. The 11 linked PDFs (316 pages) are in the
ignored directory `images/MA-GY7033Fall2026/` under their original filenames.
The November 19 link opens the November 5 handout. The November 5 and
December 10 rows have no lecture links. Dates below follow the calendar rows.

The table groups consecutive pages with the same destination. Five PDFs
already have individual page records linked below. Candidates are suggestions
for review. This audit made no changes to the manuscript.

| Calendar | PDF pages | Coverage and differences |
| --- | --- | --- |
| [Sep 3](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/lectures/ma-gy7033lecture20260903.pdf) | 1–6 | Course information and motivation. |
| Sep 3 | 7–16 | §1.1 covers the geometric operations, axioms and examples of vector spaces. |
| Sep 3 | 17 | Optional reminder about the types of the operands. Omit. |
| Sep 3 | 18–24 | §1.2 covers span, independence, dependence and bases, including the empty basis. |
| Sep 3 | 25 | Set difference notation for the next argument. Omit as a separate topic. |
| Sep 3 | 26–27 | Removing a redundant vector preserves the span. §1.2 proves basis existence by extension. Defer the alternative deletion proof. |
| Sep 3 | 28–31 | §1.2 proves comparison, invariance of dimension and the subspace bound. |
| [Sep 10](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/lectures/ma-gy7033lecture20260910.pdf) | 1–2 | Title and outline. |
| Sep 10 | 3–10 | §§2.1–2.2 use columns and basis rows. Defer the separate treatment of outer products and arrays of matrices. |
| Sep 10 | 11–14 | §2.1 and its exercises cover the identity, products and order of factors. The numerical example is optional. |
| Sep 10 | 15–18 | §2.2 derives the inverse coordinate change. |
| Sep 10 | 19–24 | Repeated on September 17, pp. 3–5 and 18–20, in §§3.1–3.2. |
| [Sep 17](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/lectures/ma-gy7033lecture20260917.pdf) | 1–33 | [Systems and maps](#september-17-page-coverage), §§3.1–3.3 and 4.4. The title says September 10. |
| [Sep 24](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/lectures/ma-gy7033lecture20260924.pdf) | 1–20 | [Kernel, image and rank](#september-24-handout-coverage-audit), §§1.2, 3.2–3.3 and 4.1–4.3. |
| [Oct 1](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/lectures/ma-gy7033lecture20261001.pdf) | 1–30 | [Oriented volume and determinants](#october-1-week-5-source-coverage), §§5.1–5.4. The title says September 10. |
| [Oct 8](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/lectures/ma-gy7033lecture20261008.pdf) | 1–20 | [Determinants of maps](#october-8-week-6-source-coverage), §§5.3–5.5 and 6.1–6.5. |
| [Oct 15](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/lectures/ma-gy7033lecture20261015.pdf) | 1–26 | [Eigenvalues and diagonalization](#october-15-week-7-source-coverage), §§7.1–7.5. |
| [Oct 22](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/lectures/ma-gy7033lecture20261022.pdf) | 1–2 | Title and outline. This is a different source from the six handwritten pages. |
| Oct 22 | 3–7 | Repeat of October 15, pp. 22–26, in §§7.2 and 7.5. |
| Oct 22 | 8–14 | §7.6 proves uniqueness and the basis construction for direct sums. Page 8 mixes subspace indices. |
| Oct 22 | 15–16 | §§7.1 and 7.6 cover intersections and diagonalization by eigenspaces. |
| [Oct 29](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/lectures/ma-gy7033lecture20261029.pdf) | 1–2 | Title and outline. |
| Oct 29 | 3–10 | §§8.1, 8.4–8.5 cover the dot product, lengths and angles. Direction comparisons require nonzero vectors. |
| Oct 29 | 11 | §9.2 derives projection onto a line. |
| Oct 29 | 12–17 | §§8.1–8.2 and Exercises 8.1.3–8.1.4 cover real pairings and positivity tests. Defer extra two-dimensional examples. |
| Oct 29 | 18–19 | Candidate for §8.5. A fixed inner product has Gram matrix G in a general real basis. Changing the basis by S gives SᵀGS. |
| Oct 29 | 20–28 | §§8.1–8.2 and 8.4 cover induced lengths, the sign obstruction and Hermitian pairings. |
| Oct 29 | 29 | Complex version of pp. 18–19. With linearity in the first slot, conjugate the second coordinate column. Defer. |
| Oct 29 | 30–31 | §§8.3–8.4 and 9.1 cover nondegeneracy and norms. Convexity is an optional consequence. |
| Oct 29 | 32–34 | Candidate for §8.4. The orthogonal remainder proves complex Cauchy–Schwarz, which gives the triangle inequality and its equality case. The solution to Problem Set 7, Problem 4 already gives the real minimization argument. |
| Oct 29 | 35–37 | §9.1 gives both polarization identities and coordinate norms. Defer the function norms. |
| Oct 29 | 38 | Optional test in §9.1. The parallelogram law rules out the taxicab norm. The slide states the converse without proof. |
| Oct 29 | 39–44 | §§8.4–8.5 and 9.2 cover angles, orthogonality, projection and coordinate recovery. The squared norm identity for coefficients is an optional corollary. |
| Oct 29 | 45–48 | §9.2 constructs and extends orthonormal bases by Gram–Schmidt. |
| Oct 29 | 49–51 | §9.3 covers normalized exponentials and finite Fourier projection. |
| Oct 29 | 52–55 | §9.2 covers weights, Legendre polynomials, their differential equation and Rodrigues’ formula. Page 54 also works out degree two. |
| Oct 29 | 56–60 | Defer Hermite polynomials. The slides use exp(−x²), while §9.2 uses exp(−x²/2) as a weight example. |
| Oct 29 | 61–63 | Repetition of pp. 49–51. |
| [Nov 19](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/lectures/ma-gy7033lecture20261105.pdf) | 1–2 | Title dated November 5 and outline. |
| Nov 19 | 3–4 | §10.1 gives the adjoint and its operations over both fields. |
| Nov 19 | 5–6 | Candidate for §§10.1–10.2. In a real basis with Gram matrix G, the adjoint of an endomorphism has matrix G⁻¹MᵀG. In the book’s basis (1,0), (1,1), the diagonal matrix diag(1,3) fails the self-adjointness test MᵀG = GM. |
| Nov 19 | 7–9 | §§10.4–10.6 cover linearity, the inverse and orthonormal columns. The row criterion follows by transposing. |
| Nov 19 | 10–12 | §10.6 shows the two choices for the second column and selects the rotation. The general determinant sign is a short additional observation. |
| Nov 19 | 13–14 | §10.6 verifies the group laws for orthogonal transformations. |
| [Dec 3](https://math.nyu.edu/~dy444/MA-GY7033Fall2026/lectures/ma-gy7033lecture20261203.pdf) | 1–2 | Title and outline. |
| Dec 3 | 3–6 | §§10.1–10.2 cover conjugate transpose, adjoint identities and Hermitian matrices. |
| Dec 3 | 7–11 | §§10.5–10.6 cover the isometry criterion and unitary groups. The determinant modulus and unit circle example are optional. |
| Dec 3 | 12–18 | §11.1 gives the real definitions. §7.6 uses general complex similarity. The unitary Schur theorem follows by running §11.2 over the complex numbers, where splitting is automatic. |
| Dec 3 | 19–25 | §11.4 uses powers and Exercise 7.5.4 treats inverses. Defer matrix exponentials. Negative powers require invertibility. |
| Dec 3 | 26–30 | §12.1 uses square roots. Defer logarithms and general matrix functions. The product rule for rational powers on p. 26 lacks hypotheses, including commutativity. |
| Dec 3 | 31 | §10.2 uses symmetric for real matrices and Hermitian for complex self-adjoint matrices. |
| Dec 3 | 32–33 | Candidate before §11.4. A self-adjoint map has real eigenvalues, and its eigenspaces for distinct eigenvalues are orthogonal. §7.6 gives transversality for general maps. |
| Dec 3 | 34–36 | Complex spectral theorem via unitary Schur. §11.4 proves the real case. Exercise 11.4.2 asks for the converse. |
| Dec 3 | 37–38 | Revisit October 29, p. 29. Defer the general Hermitian matrix characterization. |
| Dec 3 | 39 | §12.1 and Exercise 12.1.1 treat positivity and eigenvalues. The induced inner product is an optional connection to §10.2. |

## Import supplied material

XYZ Maths workflows are available as
[lecture-notes-to-book-chapter](../../.agents/skills/lecture-notes-to-book-chapter/SKILL.md)
for supplied lecture notes and
[problem-set-to-book-exercises](../../.agents/skills/problem-set-to-book-exercises/SKILL.md)
for problem set transcription, shared exercise reuse and standalone exports.
Use [problem-set-solutions-to-book](../../.agents/skills/problem-set-solutions-to-book/SKILL.md)
for supplied proofs and [editor](../../.agents/skills/editor/SKILL.md) for clear,
coherent exposition within the supplied mathematical scope.

1. Record the lecture date or assignment identity and work from the material
   Lucas supplies. Flag ambiguities and gaps instead of silently completing
   proofs, adding examples, or borrowing content from another course.
2. Transcribe lecture notes into the corresponding topic file. Preserve the
   course's progression, notation, questions, and mathematical content.
3. For a problem set, copy the empty template to an unused `problems/psNN.tex`.
   Set `\problemset{N}` to the corresponding number and create the shared
   statement and solution directories. Preserve the source order and numbering
   in the handout and update the map in the same change.
4. Place book exercises by the content they assess and the prerequisites in
   the supplied notes. Add the matching appendix entries in book order.
5. Run `make check`, inspect affected PDFs and logs, and review the mathematics
   separately from whether the source compiles.

Use globally unique handout basenames and exercise keys across both parts.
Record the original course assignment number in the map even if its repository
basename differs; do not overwrite Part I files when Part II begins.

## Build the notes

Use a LaTeX installation with pdfLaTeX, Tufte-LaTeX, biblatex, Biber, latexmk,
makeindex, marginfix, and needspace, plus Make, Python 3 and Poppler’s
`pdftoppm`. Run in `books/linear-algebra/`.

```sh
make check
```

The book is written to `build/main.pdf`; latexmk manages bibliography and
reference passes. The bibliography uses the alphabetic AMS style shared with
Maths Analysis, documented in [styles/README.md](styles/README.md), and includes
references used for the authorized kernel context and diagrams. Course-calendar
and supplied homework provenance
is recorded in this README and source comments, without book citations.
The lists of figures, tables, and theorems follow the contents using Tufte's
native entry layout. Acknowledgements precedes About this book and the author's
Introduction. The theorem list uses existing numbered theorem headings;
its descriptive titles add no new mathematical statements. Concise figure titles keep the list readable; full
captions and attribution remain beside the figures. The subject index follows
the formula sheet. Place `\index{term}` or `\index{term!subentry}` beside
the passage the reader should reach in the PDF and web editions.

| Command                                 | Purpose                                                                                                                        |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `make` or `make book`                   | Build the book.                                                                                                                |
| `make formula-sheet`                    | Build `build/formula-sheet.pdf` from the shared appendix content.                                                              |
| `make problem SET=ps01` | Build Problem Set 1 at `build/problems/ps01.pdf`. |
| `make problem SET=ps04` | Build Problem Set 4 with solutions at `build/problems/ps04.pdf`. |
| `make problem SET=ps05` | Build Problem Set 5 with solutions and Problem 8 review edits in red at `build/problems/ps05.pdf`. |
| `make export-problem SET=ps04` | Assemble the portable source `build/export/ps04.tex` using latexpand. |
| `make problem SET=ps04-questions` | Build just the questions at `build/problems/ps04-questions.pdf`. |
| `make export-problem SET=ps04-questions` | Assemble the questions-only portable source `build/export/ps04-questions.tex`. |
| `make problems`                         | Build every imported `problems/ps*.tex`; succeed with no handouts when none exist.                                             |
| `make check`                            | Build the book, standalone formula sheet, and all imported handouts from both supported working directories.                   |
| `make check-texshop`                    | Build every handout from `problems/`, matching TeXShop.                                                                        |
| `make watch`                            | Rebuild the book when included sources change.                                                                                 |
| `make watch-problems SET=ps01` | Watch an existing handout. The default is `ps01`. |
| `make clean`                            | Remove generated PDFs and auxiliary build files through latexmk.                                                               |

The `SET` selector takes a handout's file stem. The earlier `HW` selector
still works. New handouts are discovered automatically by `make problems`.
Watch commands do not launch a PDF viewer; stop them with Ctrl-C.

For Problem Set 4, `problems/ps04.tex` is the editable standalone entry point
and `build/problems/ps04.pdf` is the handout with solutions.
To export one TeX file without repository dependencies, run
`make export-problem SET=ps04`. The resulting `build/export/ps04.tex`
contains the existing preamble, macros, statements, and solutions in set
order. It compiles independently with pdfLaTeX or latexmk and needs no book
files, bibliography database, or Biber pass. Regenerate it after editing shared sources;
do not edit or commit this derived copy. The empty `problems/template.tex` shares
the handouts' portable path setup and TeXShop engine directive.

For questions without solutions, use `problems/ps04-questions.tex` with
`make problem SET=ps04-questions` and
`make export-problem SET=ps04-questions`. Its portable export compiles
independently under the same conditions and contains no solution text.

For Problem Set 5, `problems/ps05.tex` is the editable standalone entry point.
Run `make problem SET=ps05` to build `build/problems/ps05.pdf`. It preserves
the original problem order and includes all five subparts of Problem 8.

All handouts also compile directly from `problems/`. Their `bookroot` detection
resolves the shared preamble, nested inputs, and figures without machine-specific
paths. Nested exercise fragments point to their own handout for editor previews.
See [TeXShop problem set previews](CUSTOMISATION.md#texshop-problem-set-previews).
The formula sheet shares the book's mathematical content and topic order;
standalone output omits the appendix's links to book sections and needs no book
auxiliary files or bibliography database.

On Overleaf, upload the contents of `books/linear-algebra/` as the project,
select `main.tex`, and compile with pdfLaTeX.

## Published PDFs

Each change to the rendered manuscript on `main` publishes a new Linear
Algebra edition. For example, tag `linear-algebra-v1` contains
`linear-algebra-v1.pdf`. [Linear Algebra releases](https://github.com/lbxa/xyzmaths/releases?q=tag%3Alinear-algebra-v)

## Local customisation

See [CUSTOMISATION.md](CUSTOMISATION.md) for LaTeX Workshop setup and the
[Codex Stop hook](CUSTOMISATION.md#codex-stop-hook). Keep portable
team settings in the XYZ Maths workspace and machine-specific paths and personal
preferences in the editor's User `settings.json`, outside this repository.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md). The author
determines the mathematical content; contributions support transcription,
organization, correctness review, typesetting, diagrams, and maintenance.
Record contributions in the [acknowledgements](sections/front-matter/acknowledgements.tex).

## License and attribution

Except where otherwise indicated, the book's original text and illustrations,
including their editable sources, are licensed under
[Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International](LICENSE-CC-BY-NC-ND-4.0.txt),
matching Maths Analysis. The copyright page includes the official linked badge.
Previously granted permissions under earlier licences remain unaffected.

Build scripts, typesetting infrastructure, and the retained Tufte-LaTeX layout
remain under the [Apache License, Version 2.0](LICENSE). The adapted kernel/image
diagrams retain CC BY 4.0, and the bundled bibliography styles retain their LPPL
terms. [Third-party notices](THIRD_PARTY_NOTICES.md) record these exceptions and
source credits. The imported specimen prose and graphics remain removed.

## Changelog

### 2026-12-22

- Shorten proofs in Chapters 1, 4, 5, 7 and 8. In particular, read the
  multiplicity bound from the eigenvector columns and reuse the triangular
  matrix result when perturbing the diagonal. Keep the zero-dimensional
  cases and the entrywise error estimate.
- In Sets 4, 5, 7 and 9, combine repeated matrix products and equality
  checks. Keep the individual subparts, both directions of the transpose
  criterion and the red review marks in Set 5, Problem 8.

### 2026-12-21

- Close Chapter 1 with the shear used in §2.1 and explain basis-row
  notation in §2.2. Place the sharper nullity bound after rank–nullity
  and the antisymmetry and minimization exercises before the proofs that
  use them. Keep the appendix and handout order unchanged.
- Correct the normal form cited in §6.3. Connect the quotient in §7.1
  to §11.3, the choice of inner product in §8.5 to §9.2, and the
  adapted-basis argument in §4.3 to singular vectors and least squares.

### 2026-12-18

- Align all 69 numbered exercise keys, their solutions and related figures
  with the `psNN` handout names. Redirect earlier web bookmarks to the new
  anchors and retain the lecture exercise keys.

### 2026-12-17

- Introduce the basic determinant rules in §5.5. Follow the unit square
  through two maps, then explain why the determinants multiply. Retain
  the exercise order in §5.4 and the proofs for linear maps in Chapter 6.
- Use the part number alone on dividers and in the contents. Keep
  the stable part labels for links and show the manuscript's chapter
  numbers in the web and print contents.
- Follow the camera's weights through the adjoint and the symmetric
  product in [Chapter 10](sections/linear-algebra-i/10-adjoints-and-isometries/README.md).
  Distinguish self-adjointness from preservation of the inner product
  before using both ideas in orthogonal diagonalization.
- Match [Lucas's nineteen review problems](#review-exercise-placement-map)
  to Sets 3 and 9 and six additional exercises. Preserve the two pending
  solutions and mark the requested completions in blue.
- Add [six margin figures](figures/README.md#worked-review-solutions)
  to the worked solutions and link the adjoint identities to the
  diagram of the four subspaces in §10.3.

### 2026-12-16

- Use [problem sets and exercises](../../AGENTS.md#problem-sets-and-exercises)
  so readers can follow a chapter independently of the course schedule.
  Keep local problem numbers in each set and the original labels in source
  records. Existing links and file identities remain stable.
- Verify the second Homework 8 PDF against the archive and add
  [Homework 9](#homework-9-source-coverage). Keep the two questions
  about the complex matrix representation together and update both
  placement maps to match the 73 exercises in Appendix C.
- Integrate [Lectures 9–12](#lecture-9-photo-coverage) into Chapters 8–12.
  Keep the projection examples together and give adjoints a chapter of
  their own. End Part I with the real spectral theorem and its use in
  singular value decomposition and least squares. Keep the existing
  section labels, update both exercise maps and extend the shared sheet.
- Mark the corrections and new reasoning authorized by Lucas in review
  blue. These concern Fourier normalization, the adjoint verification,
  the real Schur hypothesis and induction, the Rayleigh derivative and
  the minimum-norm least-squares solution.
- Frame the [Linear I review](#linear-i-review) with one learning problem.
  The camera's kernel explains which distinctions no training can recover.
  The derivative shows why linear algebra still guides training when the
  network is nonlinear.
- Place the [matrix hierarchy](#matrix-hierarchy) after the camera and shear
  so readers recognise its lower layers. Keep the full-width pyramid opposite
  the calculation of the hundredth powers.

### 2026-12-12

- For both books, render the title image from page one of the finished PDF
  before instrumenting the TeX for web export. A separate title-page build
  can drift from the edition readers download.
- Keep the [local reader preview](../../docs/web-notes.md#build-and-verify)
  tied to the hashes of the PDF, title image and export manifest. An unchanged
  rebuild keeps the same page URLs, while a partial rebuild cannot mix editions.

### 2026-12-03

- Integrate the [Lecture 8 notebook](#lecture-8-photo-coverage) with
  Chapters 8 and 9. The earlier projection construction supplies the steps
  of Gram–Schmidt used in Lecture 10 and the proof of the Pythagorean exercise.

### 2026-12-02

- Follow the [shared math-spacing convention](../../AGENTS.md#shared-book-conventions)
  when typesetting expressions that use a negative thin space.
- Keep displayed mathematics in the sentence that explains its role. In a
  derivation, name the operation that yields the next display and place the
  full stop at the actual end of the sentence. [Shared book conventions](../../AGENTS.md#shared-book-conventions)
- Use (i), (ii), (iii), … for exercise subquestions throughout the book,
  solutions, web edition, and handouts so a reference identifies the same
  part in every edition. [Shared book conventions](../../AGENTS.md#shared-book-conventions)
- Import Homework 8 into §§9.3–9.4, the solutions appendix, and the
  standalone handout. The [source record](#homework-8-source-coverage)
  identifies the real and complex conventions and the two-page final question.
- Append the [LEC10 chapter](sections/linear-algebra-i/09-orthogonal-projections/README.md)
  to Part I and extend the shared formula sheet. The photo coverage above
  records the notebook's proof boundary and Lucas's authorization to complete
  the real-linearity argument.

### 2026-11-20

- Maintain the common authoring skills, Codex hook, editor settings, and
  build rules at the XYZ Maths root so a fix reaches both books. Use the
  Linear Algebra guide and placement maps for proof permissions and exercise
  order. [Shared book conventions](../../AGENTS.md#books)
- Advance the `linear-algebra-vN` GitHub release series only when the main
  Linear Algebra PDF changes. Readers can keep citing the same edition
  through website updates and new Analysis editions. [Release policy](../../docs/book-tooling.md#published-pdfs)

### 2026-11-11

- Add Lucas's supplied inverse-contradiction proof after Chapter 7's first
  definition, explicitly justifying why a nonzero eigenvector forces
  `L-lambda I` to be singular. Use the existing inverse-linearity and
  finite-dimensional kernel criteria, keeping the determinant criterion's
  identity and all exercise placements unchanged. Process the source with
  `jpeg.sh`, the working HEIC decoder, and built-in imagegen, then transcribe
  the verified argument into editable LaTeX. Lucas approved the expanded
  passage the same day, and its pending-review marking has been removed.
- Expand Chapter 3 from the reattached September 17 PDF, using its numerical
  maps, basis-image calculations, and full coefficient regrouping to derive
  `L(E)=FM` and `L(Ea)=F(Ma)` from first principles. Separate the roles of
  vectors and their coordinate columns. Retain the existing chapter order,
  shared exercises, and single diagram sources. Record source coverage here,
  with no lecture citations in the book, as Lucas requested.
- Apply the editor's punctuation rule across the chapters, appendix recall,
  captions, and shared exercises. Rewrite equation lead-ins as grammatical
  sentences, use full sentences in exercise lists, and replace colon-bearing
  headings with descriptive phrases. Apply the same rule to generated
  bibliography field labels and journal-page separators in the local wrapper.
  Preserve mathematical notation, link targets, proof strategies, review
  marks, pending solutions, and all shared exercise identities.
- Lucas prohibits colon punctuation throughout reader-facing book and
  handout material, extending the earlier proof-only rule. In particular,
  displayed mathematics must continue a grammatical sentence introduced
  with a syntactically justified comma or no punctuation. Record this in
  `AGENTS.md` and the editor skill, including a source-and-rendered-text
  review requirement. Rephrase sentences rather than creating comma splices.
- Move the set-equality template and proof tree to Assumed knowledge under
  Set theory, following Lucas's placement correction. General set-theoretic
  proof techniques belong there, with short links from Chapter 1 and the
  set-notation paragraph. Keep the diagram and stable labels unchanged.
  The existing map-property recall follows as §B.2. No exercises move.
- Integrate Lucas's set-equality template and tree in §1.2. Explain the
  arbitrary-element argument in each direction and require both inclusions.
  Process the HEIC with `jpeg.sh` and a working decoder, use built-in
  imagegen for layout refinement, and typeset the final unboxed diagram in
  TikZ. Keep the source coverage and full prompt in repository records.

### 2026-11-10

- Make Zorn's lemma findable by name in §1.2, with an explicit statement
  and explanations of chains, upper bounds, and maximality before its
  application to bases. Add the original-paper citation, Max Zorn,
  _A remark on method in transfinite algebra_, _Bulletin of the American
  Mathematical Society_ 41(10):667--670 (1935),
  [DOI](https://doi.org/10.1090/S0002-9904-1935-06166-X).
  Bibliographic details were checked against the publisher-deposited
  [Crossref record](https://api.crossref.org/works/10.1090/S0002-9904-1935-06166-X).
  The principle remains an explicit set-theoretic prerequisite, with the
  subsequent basis theorem proved in full.
- Complete the proof audit at Lucas's explicit request, using three
  subagents for foundations, multilinear algebra, and spectral theory,
  followed by independent review. Resolve all twelve missing attached
  proofs and formalize seven supporting results with proofs, giving 36
  proved formal results. The inventory, dependencies, review status, and
  validation are recorded in [PROOF_AUDIT.md](PROOF_AUDIT.md).
  This request supersedes earlier instructions to retain those proof gaps.
  Preserve their source omissions as provenance and mark new passages for
  author review. Pending exercise solutions and the energy claim are separate.
- Keep theorem-catalogue writes with their deferred headings so a natural
  page break cannot leave a theorem's listed page number on the previous page.
- Run a major editorial pass across all eight chapters, front matter,
  notation, assumed knowledge, the formula sheet, and supplied solutions.
  Develop the connections between existing results, make coordinate and
  proof conventions explicit, and add descriptive result titles without
  changing their statements. Preserve chapter order, exercise identities,
  supplied proof strategies, review marks, and documented mathematical gaps.
- Keep acknowledgements as a concise account of contributions. Detailed
  import history and individual editorial decisions belong in these source
  records and chapter changelogs, rather than an accumulating contributor
  sentence in the reader-facing book.
- Put the determinant-of-maps formula groups in chapter order and summarize
  the existing column-product and full-rank definitions. Preserve the shared
  four-page formula-sheet layout with ordinary text sizes. Routine solution
  edits clarify the existing coordinate-independence argument and notation,
  retaining expanded calculations and natural pagination.

- Integrate Lucas's conceptual primitives notes as a continuous thread across
  the existing early chapters, beginning with bases and coefficients in
  Chapter 1. Use the supplied shear and rotation to connect grid geometry,
  basis-vector images, matrix columns, and composition. Retain formal topic
  order and record the source ambiguities separately from reader-facing prose.
- Apply Lucas's approved primitives corrections to linearity, abstract
  coordinates, basis-vector images, the shear, and rectangular multiplication.
  Complete the supplied 2×3 example in §4.3, showing full rank with dependent
  columns and connecting the column relation to a nonzero kernel vector.
- Use imagegen to explore the requested grid layout, then author five final
  grid diagrams and the companion column diagram in editable TikZ so all
  lines, steps, intersections, and arrows
  agree with the mathematics. Record the prompt and inspection outcome with
  the figures.

### 2026-11-09

- Import all 28 supplied Homework 1--3 questions as shared exercises, retaining
  complete multipart statements and pending solutions. Add the explicitly
  authorized column-product definition and comparison theorem statement so
  their prerequisites are available, and record the approved source corrections.
- Bring over Maths Analysis's PDF publication workflow, retaining pinned
  actions, separate build and release jobs, automatic versioning, and the
  built-in token. Keep the existing local hooks, editor settings, image
  conversion, and portable export build support; add missing auxiliary-file
  ignore patterns and register the copied editorial and solution skills.

### 2026-10-30

- Let the solutions appendix and all dedicated homework handouts paginate
  naturally at Lucas's direction. Remove manual page breaks between questions,
  statements and solutions, and solution subparts, preserving their order and
  shared sources.
- Use bold inline labels for every supplied multipart solution, matching
  Homework 7 and keeping the prose in the ordinary text column. Retain each
  question's original subpart labels and order, one Solution proof per whole
  question, and Homework 5's red review marks; statement lists stay unchanged.
- Import Lucas's typed Homework 7 solutions into the four existing shared
  files, retaining main-text order 3, 1, 2, 4 and original handout order.
  Record his authorization to complete the converse for `w=sv` in 4.3,
  including the zero scalar, so both stated equality alternatives are covered.

### 2026-10-29

- Adopt Maths Analysis's CC BY-NC-ND 4.0 content licence and official badge,
  retaining Apache infrastructure, existing third-party terms, and previously
  granted permissions. Keep the copyright page, licence, and contributor
  guidance consistent.
- Use the same latest alphabetic AMS/Biber style and bundled sources as Maths
  Analysis. Keep original citation keys and structured metadata; preserve
  bibliography-free uncited handouts and portable single-file exports.
  Complete the existing dictionary reference's missing author from its own
  citation panel so Biber generates a readable alphabetic label.
- Put solution navigation in italic text after each complete exercise and hints
  because margin growth can separate a link from its statement. Preserve all
  25 identities, placements, complete restatements, appendix order, and pending
  solution notices; retain the author's red Homework 5 review marks.
- Schedule complete margin notes and figures with marginfix, a 12pt gap, and a
  6pt bottom reserve. Preserve Tufte's ordinary/full-width float handling and
  regular serif captions; use section signs and parenthesised equation references.
- Add an automatic theorem list after the figure/table lists and descriptive
  titles for the existing theorems. Order front matter as Acknowledgements,
  About this book, and a reserved author-written Introduction; keep semester
  provenance in repository records. Mathematical content and course order stay
  unchanged, and historical additions remain a separate pass.
- Share the existing formula appendix with a standalone entry, omitting book
  section links in standalone output. Add portable homework paths and TeXShop
  root hints, and make checks cover the sheet and both handout working directories.
  The empty template receives only the same build setup. Reusable slate-blue
  review wrappers do not authorise new mathematics or replace explicit red reviews.

### 2026-10-28

- Import all six Homework 6 questions in main-text order 4, 1, 2, 5, 3, 6
  within Chapter 7, with complete appendix restatements and pending solutions.
  Keep Question 3 intact after its combined prerequisites, retain original
  handout order 1--6 and Tufte margins, and record implicit source hypotheses
  without silently adding them.
- Keep Homework 7 in the ordinary Tufte text column with its margin area,
  matching the other handouts at Lucas's direction. Leave space for margin
  notes even when none are currently present; keep handout page breaks local.
- Resolve the two author clarifications by stating density over complex
  matrices and Cauchy--Schwarz with its standard absolute-value inequality
  and complete equality condition. Keep the unsupplied proofs pending and
  retain the shared homework exercise unchanged.
- Import all four Homework 7 questions as shared exercises, preserving their
  numeric subparts and points. Place the complete questions by prerequisites
  in main-text order 3, 1, 2, 4, retain original order 1--4, and correct the
  source's Linear Algebra II header to Linear Algebra I at Lucas's direction.
  Keep every solution pending.
- Import all six supplied handwritten eigenvalue/inner-product pages, merging
  repeated Chapter 7 material and adding Chapter 8 on real inner products and
  induced norms. Preserve the new Pythagorean proof request as a shared pending
  lecture exercise; keep uncertain source assertions flagged rather than
  inventing definitions, hypotheses, or proofs.

### 2026-10-22

- Add visual aids throughout the supplied chapters at Lucas's request, using
  editable TikZ geometry and map diagrams tied to existing definitions and
  examples. Use compact margin figures for local explanations and wider native
  Tufte figures for comparisons; distinguish real-plane schematics from general
  vector spaces and preserve the flagged hypotheses and proof gaps.
- Import the supplied LEC06/LEC07 photos and October 8/15 PDFs as Chapters
  6--7, preserving the photo progression and using the official notes for
  additional supplied content. Consolidate repeated material, map all 22
  photos and 46 PDF pages, and retain the author's flagged energy claim and
  the sources' unproved results without inventing missing proofs.

### 2026-10-09

- Put every supplied or explicitly authorized exercise solution in one
  `\begin{proof}[Solution]` / `\end{proof}` block, shared by the appendix and
  handout. The proof environment supplies the heading, spacing, and one final
  end marker, so multipart solutions share one proof block without manual `\qed`
  commands; pending notices remain outside proof environments.

### 2026-10-06

- Standardize book and handout captions with the `caption` package at Lucas's
  direction: bold labels followed by a full stop, with regular serif text at
  Tufte's margin-note size and native figure placement. Use `\autoref` for
  numbered references and `\autopageref` for page references; retain shared
  numbering with alias counters so each result and exercise has its correct name.
- Add the list of figures and list of tables immediately after the contents at
  Lucas's request. Keep Tufte's native list structure and typography, with
  concise figure titles and linked figure/table numbers and page references.
- Require every table to have a numbered caption, a stable label, and a nearby
  in-text reference. At Lucas's direction, use native Tufte margin captions and
  the same caption process as figures. Use `table`, `margintable`, or `table*`
  according to the required width; record the rule in `AGENTS.md`.
- Keep every multipart question intact when reorganizing the book, at Lucas's
  direction. Move complete questions by assessed topic and preserve their
  subpart order and the standalone handout's original assignment order.
- Prohibit box outlines throughout the book and handouts at Lucas's request.
  Record the strict rule in `AGENTS.md` and use ordinary display mathematics,
  headings, bold labels, and spacing for emphasis.
- Remove supplied homework PDF citations and bibliography entries at Lucas's
  request. Keep assignment provenance in repository records and source comments
  so the book presents the exercises without referring readers to the PDFs.

### 2026-10-05

- Import all eight Homework 5 questions as shared statements, with complete
  appendix restatements, pending solutions, and a standalone `ps05.tex` handout.
  Reuse the supplied column-expansion instructions so Problem 7's reference
  remains meaningful in the book, appendix, and handout.
- Import Week 5 as Chapter 5, Multilinear algebra and determinants, preserving
  the supplied progression from geometry through permutations and multilinearity
  to the determinant. The title reflects Lucas's emphasis on multilinear algebra.
  Record all seven photos and all 30 PDF pages, source conflicts, and unproved
  claims; extend the formula sheet with this supplied material.
- Clear the pending list-end state after full-width chapter titles in
  `preamble.tex`, preserving the shared section spacing after introductory
  paragraphs. The title's internal list must not overwrite the chapter's
  paragraph hook and suppress the gap before its first section.
- Adapt the Maths Analysis project's tacit-knowledge skill and Codex Stop hook
  for Linear Algebra. Preserve this project's lecture and homework skills,
  supplied-content policy, placement maps, and source coverage records.
- Keep durable decisions and their reasons in the relevant chapter or appendix
  README, using this root changelog for book-wide decisions. These records
  supplement the authoritative placement maps and repository instructions.
