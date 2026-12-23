# Sets and foundations of real analysis

The first three weeks of Analysis I supply most of this chapter. The
[chapter inputs](chapter.tex) give the reading order. The [placement
map](../../../README.md#problem-set-placement-map) records every exercise
and its position in the solutions appendix.

| Sections | Question | Prerequisites developed here |
| --- | --- | --- |
| 1.1–1.2 | Can a list of fractions contain every length? | Maps, countability, lowest terms and the unit diagonal |
| 1.3–1.5 | What would it mean to approximate the missing length? | Ordered fields, polynomials, distance, limits and subsequences |
| 1.6–1.8 | What guarantees that a limit exists? | Bounds, the Archimedean property and equivalent forms of completeness |
| 1.9–1.10 | What do the approximations converge to? | Roots, rational powers, iteration, density and closure |
| 1.11 | Can a list contain all the real numbers? | Digit expansions, diagonal arguments and the size of the continuum |
| 1.12 | How can the rationals be countable, dense in the line and incomplete? | Comparing number systems by their elements, sizes, closures and missing limits |

## Number systems source notes

Lucas's three pages are stored locally in the ignored
`images/number-systems/` directory. The comparison follows
the real-line counting argument so it can use the cardinality of an
interval. It also gives the earlier definitions of density and
completeness a common application.

| Page | Use in §1.12 |
| --- | --- |
| IMG_9715 | Decimal truncations of √2, the interval test and polynomial examples. Require rational or integer coefficients. Distinguish the real root 2 of x − 2 from the complex roots ±2i of x² + 4. The Taylor estimate above the divider is unrelated. |
| IMG_9716 | The nested sets, the dashed countability boundary and the numerator–denominator grid. A degree bound limits the number of roots per polynomial. Bounding the coefficients as well makes each batch finite. The interval sketches compare the integers and rationals. |
| IMG_9717 | Relative density, the complement of the algebraic numbers, and six tests at √2. Countability of the algebraic numbers leaves transcendental numbers in every interval. The recap follows the handwritten order of the boxes and refers back to the proof order in §1.8. |

## Changelog

### 2026-12-23

- Lucas approved the text, proofs, figures and margin notes in all
  twelve sections of Chapter 1. The problem sets and their solutions
  retain their separate review status.

### 2026-12-22

- The author approved all of §1.12, “Comparing number systems,”
  including the margin notes and captions.
- Give new terms a definition, supporting results a lemma when used
  in a subsequent proof, and principal conclusions a proposition with
  its proof. In §1.12 the bound on the number of roots precedes the
  countability argument. The fraction grid and the finite enumeration
  stages illustrate the proofs.
- Treat spoken explanations as source material for the mathematical
  argument. Preserve the author's examples and reasoning in concise
  academic prose. In §1.12, distinguish the bound on the roots of one
  polynomial from the countability of all coefficient tuples of a
  fixed degree.

### 2026-12-21

- Use the author's questions to connect countability with density and
  completeness in §1.12. Keep the proofs at their first use and bring
  the results together after §§1.10–1.11. Compare all closures in the
  same ambient space, the complex plane with its usual distance.
- Introduce algebraic and transcendental numbers separately in §1.12.
  Compare the equations for √2 and e, then add one to each number.
  The paired examples show why a single equation establishes algebraicity
  and why transcendence requires an argument for every degree. Place
  the diagram, counting proof and Set 1 Q6–7 after these examples.
- Reorder the numbered sections with the author's approval. Introduce
  induction for enumeration and return to it for shrinking intervals.
  Identify the possible limit of the square-root iteration in §1.5 and
  prove convergence after constructing roots in §1.9. Prove the
  continued-fraction iteration converges before introducing a different
  algorithm for the same root.
- Use the floor and geometric estimates before constructing positional
  expansions. Keep Cantor's arguments with the comparisons of cardinality
  and introduce transcendence before the open questions about e and π.
- Move the bounded tail argument, figure and Set 3 Q3 to §3.4 after
  subsequence selection. Place Euler's sum in §4.2 after the p-series
  test and the Jacobian question in §6.2 after the derivative of an
  inverse. Keep original source identifiers on the moved passages.

### 2026-11-04

- Review the foundation arguments and their exercise dependencies. Add the
  short rational-translation proof of irrational density before the later
  dense-set continuity examples. Make the binary geometric sum explicit,
  distinguish bisection length from cardinality notation, and use automatic
  references for both root diagrams. Keep all additions pending.
- Restrict the Jacobian example's conclusion to its explicit inverse rather
  than asserting an undated research status from a 2016 reference. The
  classical formulation and its source remain as an optional excursion.
- Retain the author's proof methods while improving the set-equality reminder,
  the Fibonacci limit calculation, and punctuation in shared solutions.

### 2026-10-30

- Prove Cantor--Bernstein by separating points generated from
  `A\setminus g(B)` under `g\circ f` and reversing `g` on the complement.
  This constructs the bijection before its cardinality applications without
  requiring a choice of arbitrary preimages. Keep the added proof pending
  review and distinct from the source notes.

### 2026-10-27

- Add pending historical margin context and compact credited portraits at the substantive topic treatments. Keep the syllabus order and mathematical statement/proof status; see the [book-wide history inventory](../../../docs/history-inventory.md) and [portrait ledger](../../../figures/portraits/README.md).

- Present §1.12 as a synthesis of the algebraic/transcendental classification in §1.3 and the root construction in §1.11. Link the earlier classification and cardinality proposition directly, and explain how the nested boxes and equalities express the same distinction; preserve the syllabus order and the closing overview's position.
- The author approved the Euclid's lemma passage in §1.2, including its proof, consequences, and historical and application margin notes. Remove its review wrappers while preserving the text and references.
- Keep Euclid's original Book VII statement and the connection to unique prime factorisation in optional margin notes beside the lemma; link its power-divisibility consequence to the later irrationality arguments while retaining every necessary proof step in the body.
- Anchor the sigmoid and endpoint-shift margin diagrams immediately after their defining formulas. This keeps them beside the function definitions when examples cross pages and leaves adjacent exercise solution links aligned.
- State and prove Euclid's lemma in §1.2, before its use for the monic rational-root argument in §1.3, displaying the product-to-factor implication and its immediate square case so the connection to irrationality proofs is explicit. Use well-ordering and integer division rather than assuming unique prime factorization or an unstated Bézout identity; explain the prime-divisor-of-a-power and coprime-powers consequences and link the later book reminders to the lemma. Retain the standalone prime-root solution's brief statement so its handout remains self-contained.

### 2026-10-26

- Add a pending second density proof using decimal truncations, with the decimal cells around $\sqrt2$ as its worked illustration. Apply the construction to every real number, including negative inputs by reflection, so the illustration does not stand in for a proof of density; mark the zoom diagram's changing scales explicitly and retain the original general-denominator argument.
- Add the author-requested function/cardinality comparison beside the first map and cardinality definitions, retaining its source screenshot in `images/function-cardinality/source-note.png`. Use finite set-and-arrow diagrams with the image shaded, explain the reverse injection obtained by selecting preimages for a surjection, and retain the axiom-of-choice qualification for arbitrary infinite sets; distinguish equality of set sizes from bijectivity of a particular map.
- Put HW01 Q4 immediately after the sigmoid bijection and Q5 immediately after the endpoint-shift example, so each exercise reverses the map used in that step of the real-cardinality argument. Keep Q8 after the completed comparison as the digit-encoding extension from an interval to a square. Their relative order remains Q4, Q5, Q8, so the existing appendix order and shared solution identities still apply.
- Anchor the continuum-hypothesis reminder after the alternative algebraic comparison, leaving the margin beside Q5 free for its solution link. Keep the interval exercises beside their examples rather than moving them to accommodate a secondary note.
- Put the full Cantor--Schröder--Bernstein name, the role of the two injections, and the naming history beside the theorem's first statement. Keep the theorem's short name and statement intact; distinguish Schröder's flawed published proof from Bernstein's correct proof and acknowledge Dedekind's earlier unpublished proof.
- Illustrate the endpoint-shift bijection with two infinite chains, one for each denominator parity. This shows how shifting each reciprocal two places frees the first two values without suggesting that infinitely many points must be moved one at a time or that the diagram uses number-line spacing.
- Develop the touching-halves obstruction and the separated outer-thirds construction before introducing the name of the middle-thirds Cantor set. Draw the outer-thirds stages as closed intervals using the earlier halving figure's shared strokes, endpoint markers, and label size; give the rows room rather than compressing a comparison into two panels. Distinguish the injective point-to-chosen-code map from the noninjective evaluation of all binary codes; put the historical attribution and the length-versus-cardinality observation in margin notes only after the object is named. Keep the convention that membership requires an allowed ternary expansion, since retained endpoints may also have another expansion using the digit 1.
- Expand the cardinality argument in §1.3 using the author's six-page proof, `IMG_9342`--`IMG_9347`, preserved under `images/real-cardinality-proof/` and converted with `scripts/jpeg.sh` under `images/jpeg/real-cardinality-proof/`. Keep interval halving, the binary ambiguity and its ternary repair, the sigmoid inverse, and the reciprocal-sequence shift together before the existing interval exercises; retain the earlier algebraic injection as an alternative comparison.
- Keep the author's supplied argument in normal text colour. Mark the deterministic midpoint convention, binary-sequence/power-set identification, explicit strict tail bound, endpoint-shift justification, and exponential/logarithm background notice as pending additions. The halving map supplies only one cardinal inequality; do not treat binary evaluation as injective, or discard noncanonical binary strings without repairing the reverse inequality.

### 2026-10-21

- Add a short, author-requested closing section on number systems and infinite cardinalities, using nested rectangular boxes to distinguish containment from cardinality and to locate real algebraic and transcendental numbers. Keep the overview after the existing syllabus sections so it can use their counting results without changing exercise placement or numbering.
- Distinguish the continuum from the aleph hierarchy explicitly. The equality of the continuum with aleph one is CH, while the real and complex numbers have equal cardinality without that assumption; stop at a brief explanation of the continuing hierarchy rather than developing ordinal theory.

### 2026-10-03

- Introduce subsequences and sequence limit points explicitly in §1.9 before the upper/lower-limit exercise. Explain increasing-index selection, write the odd and even subsequences out, and show why a bounded sequence with only one limit point converges as a whole. Use an exact oscillating example and its nested tail intervals to distinguish bounds on all limit points from the limit points themselves, and justify the extreme-endpoint interpretation using actual terms near the tail infima/suprema and the squeeze theorem.
- Introduce induction and well-ordering with countable sets, before enumeration and finite counting arguments. The later induction and Archimedean section combines those tools with real bounds and the floor function instead of introducing them for the first time.
- Prove the triangle inequality and elementary limit laws before the first convergence arguments, and show the absolute-value graph beside its first definition. The polynomial and absolute-value section refers back to that graph and develops positive and negative parts and the reverse-triangle exercise.
- Prove the Archimedean property directly from LUBP in the supremum section, before the six-way completeness chain. This removes the chain's forward dependency and keeps its proof independent of the equivalences it supports.
- Keep Newton's geometric motivation and conditional fixed-point calculations in the convergence section, but put the convergence proof, HW02 Q6, and HW03 Q4 after positive-root existence. Their assessed applications then have induction, Archimedean bounds, limit laws, and monotone convergence available.
- Put HW01 Q3 with the root exercises after existence and uniqueness of roots, and recall Euclid's lemma before it. Irrationality of a root should follow a construction of the root being discussed.
- State positional representation and Cantor–Bernstein before the cardinality exercises, treating familiar numeral and trigonometric facts as explicit elementary background. Prove positional representation after completeness, floor, and geometric sums so the cardinality section keeps its syllabus location without borrowing an unstated nested-interval argument.
- Construct e and prove its irrationality after monotone convergence and a geometric-sum estimate, beside HW02 Q5 and the missing-limit examples. HW03 Q5 follows that same estimate and the distinction between closure and metric completion, rather than depending on the later series chapter.
- Keep the Jacobian conjecture as an optional excursion at the end of the power-set section, after its exercises. It preserves the lecturer's question without interrupting the cardinality arguments or becoming a prerequisite for the completeness material.
