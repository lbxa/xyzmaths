# Multilinear algebra and determinants

Week 5 content from Lucas's seven `images/LEC05/` photos and the supplied
October 1 lecture PDF. The root
[source coverage record](../../../README.md#october-1-week-5-source-coverage)
maps every photo and PDF page, including source issues and proof gaps.

- [Oriented area and volume](01-oriented-area-and-volume.tex) gives the
  geometric motivation and the two-by-two determinant.
- [Permutations](02-permutations.tex) introduces transpositions and signs.
- [Antisymmetric multilinear functions](03-antisymmetric-multilinear-functions.tex)
  develops the coordinate expansion and normalization.
- [Determinant](04-determinant.tex) defines the normalized function on standard
  coordinate space and its value on matrix columns.
- [Basic properties of the determinant](05-basic-properties-of-the-determinant.tex)
  follows a unit square through two maps and uses the normalized volume
  function to explain the product rule. It collects the column and row
  rules, the invertibility test and the determinant of the inverse.

## Changelog

### 2026-12-21

- Introduce the sign change under interchange of inputs, then place
  Problem Set 5, Problem 1 before the oriented-area proposition in §5.1.
  The proposition uses the proof from the shared solution.

### 2026-12-17

- Lucas requested an introduction to determinant properties. Keep the
  exercises in §5.4 and use §5.5 to connect them to the proofs in Chapter 6.
  The matrix from the Introduction triples oriented area. Applying it
  after the reflection and stretch makes the two factors visible.
  The new calculation for arbitrary edges is in review blue.
- The column rules use antisymmetry and multilinearity from §5.3.
  The product, inverse and transpose results draw on the October 8 notes,
  pages 5–10. The full arguments remain in §§6.3–6.4.

### 2026-11-10

- Complete the theorem proofs at Lucas's explicit request. Prove
  transposition decomposition, parity without determinants, the sign identities,
  the alternating converse, and normalized-volume existence and uniqueness.
  This order avoids using determinant properties to justify the signs in
  their own construction. Cover empty decompositions and dimensions zero and
  one. The area proposition explicitly invokes Lucas's existing shared HW5
  argument. New proofs await author review in `pendingreview`.
- Connect oriented geometry to permutations, multilinearity, basis expansion,
  and normalization in the major editorial pass. Explain how inverse
  permutations match the two determinant formulas, using the supplied sign
  identities. Treat width and height as basis coefficients, preserving the
  distinction from a Euclidean metric.
- Add descriptive titles to the existing parity and alternating-function
  results. Record their original source omissions separately from the
  subsequently authorized proofs. Preserve the expanded
  determinant calculations and Homework 5 Problem 8's red review marks.

### 2026-10-08

- Review all five supplied Homework 5 Problem 8 proofs, showing corrections
  and added justifications in red at Lucas's request.
  Preserve his arguments, distinguish moving input coordinate k to position
  sigma(k) from reading output coordinate i via sigma inverse, and keep
  permutations distinct from their index values in the composition proof.
  Explain why agreement on the standard basis proves matrix equality and
  make normalization explicit in the transposition proof of determinant sign.

### 2026-10-07

- Audit Lucas's written Homework 5 solutions to Problems 1–6. Make the
  triangular diagonal-selection argument explicit and cover all distinct
  column indices in Problem 6, preserving the supplied expansion methods.
  Problem 8 remains pending under the author's stated review scope.
- Follow Lucas's IMG_9218 and IMG_9219 for Problem 7, using successive
  column additions from right to left, with the changed entries and updated
  matrix visible at every step. Lucas prefers this arithmetic presentation
  to a list of surviving permutations. Correct the supplied arithmetic to
  obtain diagonal entries 65/41, 41/17, 17/5, and 5, whose product is 65.

### 2026-10-06

- Put the geometric meaning of the column vectors and normalized oriented
  area in Homework 5 Problem 2's proof body, at Lucas's request. Match its
  column names to the assignment matrix [a c; b d], which differs from the
  chapter's [a b; c d] convention; preserve the bilinear expansion and make
  the repeated-input cancellation and final factor (ad−bc)A(e_1,e_2) explicit.
  Keep the complete statement and proof together on a fresh page in the
  appendix and handout, with these layout breaks outside the shared source.
- Use Lucas's supplied expansion of A(v+w,v+w) for Homework 5 Problem 1,
  retaining the diagonal-term cancellation and antisymmetry
  conclusion in the shared solution. This supplies the bilinear implication
  missing from the lecture sources; the general multilinear converse remains
  without a supplied proof.
- Present IMG_9207's bilinear identities as a formal definition in §5.1,
  including additivity in each input and the combined scalar identity.
  State equal-input vanishing and antisymmetry together as further properties
  of oriented area, and retain the two-input doubling warning explicitly.
  This keeps the supplied properties easy to locate without treating
  antisymmetry as part of the definition of every bilinear function. Begin
  the two-by-two calculation on a fresh page so its derivation, explanation,
  determinant definition, and margin diagram remain together.
- Add the combinatorial viewpoint beside the permutation definition, at Lucas's
  request, as optional margin context. Relate full arrangements to bijections
  in S_n, distinguish ordered selections from unordered subsets, and explain
  why binomial coefficients also occur in the expansion of (x+y)^n.
- Explain equal-input vanishing beside the oriented-area definition, at Lucas's
  request, so both A(v,v) and A(w,w) are explicitly zero before the two-by-two
  derivation. Show all four scalar coefficients before cancelling the repeated
  basis-vector terms. Add a basis-coordinate margin diagram beside this
  calculation, with projected coordinates and the corner v+w derived from the
  generating vectors; the picture is a positive-orientation schematic.
- Group §5.4 exercises by topic: Homework 5 Problems 2, 4, 5, and 7 under
  Computation of determinant; Problems 3 and 6 under Determinant properties;
  and the complete Problem 8 under Permutation matrices. Keep every multipart
  question intact, at Lucas's direction, and retain assignment order in the
  standalone handout. The appendix follows the new main-text order. Begin
  Permutation matrices on a fresh page so its definition, example, and five
  subparts fit together.
- Keep the two-by-two exercise in §5.4 so it tests recovery of the geometric
  formula from the general determinant definition. In §5.1 that formula is
  already introduced as the definition of the two-by-two determinant.
- Construct the five geometric figures from their generating vectors, deriving
  translated corners and scalar multiples rather than positioning each corner
  independently. Complete every boundary and use consistent strokes, arrowheads,
  and label clearance to meet Lucas's textbook presentation standard.
- Give comparison panels a common scale and clear separation. Align the bases
  in the scaling and reflection comparison so the reversed vector points below
  the shared level; place the enlarged volume projection in the main text area
  to keep its basis and height annotations legible.

### 2026-10-05

- Place Homework 5 Problem 1 beside bilinear antisymmetry in §5.1. Place
  Problems 2–8 in §5.4 because part (e) of the
  permutation-matrix question requires the determinant definition.
- Share the supplied column-expansion passage with the handout and appendix
  so Problem 7's computation instruction has the same context in every output.
  Preserve the assignment's F notation and the existing real lecture scope;
  pending solutions do not authorize filling the earlier proof gaps.
- Use Multilinear algebra and determinants as the Week 5 chapter title, at
  Lucas's request, to emphasize the multilinear algebra underlying the
  determinant construction and properties. Keep the final section titled
  Determinant and preserve the progression from geometry to algebra.
- Match the chapter directory to its title and update the explicit input lists
  and documentation links. Keep the stable chapter and topic labels so existing
  cross-references retain their identity.
- Follow the PDF's real-vector-space scope; the photos' general-field notation
  requires author clarification about characteristic 2. Keep missing parity,
  alternating-converse, and existence proofs documented without inventing them.
- Use upper indices for rows and lower indices for columns. Keep the
  column-indexed permutation formula from the photos and basis expansion,
  and include the PDF's equivalent row-indexed expression explicitly.
- Redraw the supplied parallelogram and parallelepiped sketches as editable
  schematic TikZ figures. Keep the ordinary-area absolute-value rules distinct
  from oriented-area linearity, and omit the PDF's conflicting sign inequality.
