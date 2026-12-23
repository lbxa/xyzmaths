# Continuity

The four syllabus sections retain their titles and order. The lecture images
in `images/LEC05` supply limits and continuity, extreme and intermediate values,
continuous inverses, uniform continuity, and piecewise linear approximation.
Their function-sequence examples continue in Chapter 8.
The [fifth section](05-exponential-and-logarithm.tex) brings the
exponential and logarithm from the Problem Set 6 coverage into this
chapter, before differentiation uses them.

## Topological continuity source coverage

| Photo | Destination | Content and source review |
| --- | --- | --- |
| LEC11/IMG_9646 | §5.3 | Monotone functions, one-sided limits, jumps and the graph of a jump discontinuity. |
| LEC11/IMG_9647 | §5.3 | Bound the sum of finitely many jumps by total variation using interleaving sample points and a telescoping sum; redraw the interval construction. |
| LEC11/IMG_9648 | §5.3 | Bound the number of jumps above a threshold, express the discontinuities as a countable union of finite sets, and explain continuity almost everywhere. Include the possible endpoint discontinuities. |
| LEC12/IMG_9674 (bottom) | §5.1 | Define continuous maps between topological spaces through inverse images of open sets in the codomain. Add the equivalence with metric epsilon–delta continuity as a pending explanation. |
| LEC13/IMG_9675 | §5.3 | Intermediate values as a consequence of connectedness. The closed subinterval observation follows from the same argument on each subinterval. |
| LEC13/IMG_9677 (middle and bottom) | §5.3 | Continuous surjection from a connected space to its image. |
| LEC13/IMG_9678 (top) | §5.3 | Pull the open partition of the codomain back to the domain and use connectedness there. Surjectivity ensures that both inverse images are nonempty. This supplies the intermediate overlap assertion questioned by the author in the note. |

The metric-space and connected-interval prerequisites are imported in
[Chapter 2](../02-metric-spaces-and-topology/README.md).

## Changelog

### 2026-12-23

- Move the p-series tests to §§4.2 and 4.4. In [§5.5](05-exponential-and-logarithm.tex),
  use continuity to show why rational approximations from either side
  give the supremum defined in [§4.2](../04-infinite-series-of-numbers/02-comparison-tests.tex).
  The exercises on powers now lead directly to exponential and logarithmic
  limits.

### 2026-12-21

- Use the sequential test immediately for composition in §5.1 and
  introduce open preimages through the Dirichlet function. The exercises
  follow their tools in the order PS05 Q6, Q4, Q5, PS12 Q7 and PS13 Q1.
- Introduce limits at infinity with the global minimum problem in §5.2.
  In §5.3 define monotonicity before using it to obtain unique roots,
  then prove existence of both one-sided limits before adding jumps.
  Develop the uniform partition in §5.4 before the exercises use it.
- Construct the exponential in §5.5 using the ratio test and Cauchy
  product. The direct estimate at zero uses the addition law to give
  continuity everywhere. Use the order laws of real powers to finish
  both p-series tests before the power-series endpoint examples in §8.6.
  Place PS06 Q2, Q4, Q5, Q3 and Q6 here. PS06
  Q1 stays in §8.6 because it asks for uniform convergence.

### 2026-12-18

- Trace the preimage of an open interval on both branches of the parabola.
  Use the same shaded band for a single jump and for each term in the
  finite jump bound, so the reader can see why the heights add.
- Incorporate the open-inverse-image characterization of continuity and the
  continuous-image theorem for connected spaces. Retain the existing
  real-valued intermediate value argument and link the new topological
  formulation to it. The metric equivalence and interval consequence are
  pending editorial explanations.
- Import the monotonicity-versus-continuity argument as a subsection of
  §5.3 after the definition of monotone functions. Retain the jump bound,
  telescoping estimate and countability reasoning from LEC11.

### 2026-11-04

- Check continuity, extrema, inverse continuity, and the shared-index
  compactness proof during the book-wide editorial pass. Replace prose
  semicolons with full sentences while preserving review status.
- Anchor Heine's historical note and portrait after the uniform-continuity
  proof. The earlier anchor allowed the note to overlap the comparison
  diagram's full-width caption. Keep the note beside its substantive result
  and preserve the paired-subsequence illustration within the proof.

### 2026-10-30

- Prove the function-limit laws directly with epsilon--delta estimates before
  using them for continuity. Include the local product bound and the
  nonvanishing denominator estimate in the proof body, rather than relying
  on the later sequential characterization. Keep the addition pending review.

### 2026-10-27

- Add pending historical margin context and compact credited portraits at the substantive topic treatments. Keep the syllabus order and mathematical statement/proof status; see the [book-wide history inventory](../../../docs/history-inventory.md) and [portrait ledger](../../../figures/portraits/README.md).

### 2026-10-26

- Replace only the real-input step of HW05 Q4 with the author's expanded sequence-of-rationals argument, displaying continuity, the constant-multiple limit law, and uniqueness of limits separately. Keep the approved integer and rational arguments intact, and mark the replacement conclusion and supplied explanatory paragraph pending review in the shared solution.
- Label the full neighbourhood widths in the continuity diagram as $2\delta$ horizontally and $2\varepsilon$ vertically. Keep the definition and caption's pointwise distance bounds as $\delta$ and $\varepsilon$.

### 2026-10-21

- Anchor the paired-subsequence margin figure beside the two limits in the Heine--Cantor proof, where the pictured pairs are introduced. This keeps its complete caption clear of the following exercises' aligned solution links.

### 2026-10-16

- Simplify the uniform-continuity comparison by removing prose beneath the
  plots and redundant vertical projections in the cropped views. Align the
  numerical input-gap labels and use light horizontal guides for output gaps.

### 2026-10-15

- Compare uniform continuity of the square function on `[0,2]` with
  its failure on the real line in a full-width TikZ figure beside the
  definition. Use identical coordinate units and fixed output tolerance
  one. Cropped views show shrinking input gaps with output gaps above
  two; mark the added explanation and caption pending for review.
- Verify the Homework 05 topic summary against the imported notes. Add
  explicit one-sided-continuity and monotone-function definitions and the
  decreasing-inverse reduction as pending clarifications. The existing
  continuous polygonal approximation covers the summary's less specific
  piecewise-continuous wording.
- Place Homework 05 Q6, Q4, and Q5 after their respective §5.1 tools,
  Q10 after extrema in §5.2, Q1 and Q3 after intermediate values in §5.3,
  and Q2, Q7, and Q8 after uniform continuity in §5.4. All are shared
  statements awaiting author solutions. The Lipschitz estimate can be
  proved algebraically, so its placement does not require Chapter 6.
- Replace the four Tufte specimen blocks with the content of `IMG_9250`
  through `IMG_9259`. Join the uniform-continuity proof in `IMG_9256` to
  its photographed whiteboard continuation, `IMG_9215`.
- Put limit laws and the connection with convergent sequences before the
  subsequence proofs. Keep indicators, step and Dirichlet functions, and
  Thomae's rational/irrational contrast in §5.1. Make lowest terms explicit
  and supply the finite-denominator argument for Thomae's function.
- Preserve the source's boundedness and maximum proof in §5.2 and its
  shifted-function setup in §5.3. Add the missing minimum argument and
  supremum completion of the intermediate-value proof as pending passages.
- Retain the root application as an alternative proof after the earlier
  completeness construction. Require strict increase for the inverse, and
  preserve a fixed positive separation in its contradiction argument.
  Specify the domains for rational powers without assuming real exponents.
- State uniform continuity with one delta for the whole interval. Preserve
  the author's common-index refinement of two subsequences. Place polygonal
  interpolation after this theorem and add its uniform error estimate as a
  pending proof. Keep the integration observation as motivation for Chapter 7.
- Use seven TikZ margin figures for neighbourhoods, Thomae values, extrema,
  intermediate levels, inverse reflection, paired subsequences, and polygonal
  approximation. Keep mathematical additions and completed arguments in the
  shared pending-review component; leave source transcriptions in normal text.
- Preserve all homework placements, section labels, and appendix ordering.
