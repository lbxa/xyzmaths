# Sequences and series of functions

The chapter has five sections. Sections 8.1 and 8.2 introduce sequences
and series of functions. In §8.3, [uniform convergence](03-uniform-convergence.tex)
explains when continuity passes to a limit and when we can
[integrate a series term by term](03-uniform-convergence-and-integration.tex).
The [Cauchy criterion](03-cauchy-criterion-for-uniform-convergence.tex)
then gives a test for uniform convergence when the sum is unknown.
Its application to finite tails leads to the M-test and the geometric
bound used in [§8.4 Power series](04-power-series.tex).

Week 4 supplies the scalar examples in §8.4. Week 5 supplies
pointwise and uniform convergence and continuity of a uniform limit.
The author's HW06 coverage request authorises pending treatments of
function series, the normed space C[a,b], equicontinuity, the uniform
Cauchy criterion, the M-test, and exponential/logarithmic functions.
The integral estimate in §8.3 justifies the termwise integration of
power series from LEC12 in §8.4.
LEC07 provides [analytic functions](04-analytic-functions.tex),
root multiplicity and trigonometric series in §8.4, then a Bernstein
polynomial proof of [uniform approximation](05-polynomial-approximation.tex)
in §8.5. That section ends with Stone–Weierstrass on compact metric
spaces. The interval case and the circle in §9.1 use the same theorem.

## Lectures 9, 11, 12 and 13 source coverage

The original photographs and converted JPEGs are under `images/LEC9-13/`.
The algebra of continuous functions and the two derivations of the Bernstein
moments extend the earlier Weierstrass approximation proof.

| Source | Placement and coverage |
| --- | --- |
| LEC09 IMG_9614 | §8.5 reuses the Weierstrass statement and first/central second binomial moment identities. The probability/physics first-moment interpretation is added. |
| LEC09 IMG_9615 | §8.5 Bernoulli trials, expectation, variance, independent repeated trials and binomial moments. |
| LEC09 IMG_9616 | §8.5 alternative finite-binomial differentiation proof. Multiplication by x or x² before substitution restores the missing factors. |
| LEC09 IMG_9617 | §8.5 polynomial density in the supremum norm and Stone–Weierstrass theorem for an algebra of real continuous functions. |
| LEC09 IMG_9618 (top) | §8.5 point separation. The periodic trigonometric-algebra preview is in §9.1. The lower portion begins integration in §7.1. |
| LEC11 IMG_9654 (top) | §8.4 [Complex zeta series](04-complex-zeta.tex) after the complex exponential. The real series and Basel sum are introduced in §4.2. |
| LEC11 IMG_9657 (bottom) | §8.5 definition of a function algebra. The preceding integral-orthogonality argument belongs in §9.1. |
| LEC11 IMG_9658 | §8.5 polynomial generation by 1 and the identity function, repeated Stone–Weierstrass statement and separation of distinct points. The source's equality in the definition of separation is corrected to inequality. |
| LEC12 IMG_9670 (bottom) | §8.4 root/ratio radius recall and derivative radius identity. Equal radii preserve the open interval, with endpoints tested independently. |
| LEC12 IMG_9671 (top) | §8.4 differentiation and integration of the geometric power series, including the squared reciprocal and logarithm series. §8.3 establishes the supporting uniform-limit integral theorem. The exchange-of-limit proofs are editorial additions awaiting review. |
| LEC13 IMG_9683 | §8.3 finite-dimensional p-norms and the stated Minkowski inequality, the p-to-infinity norm limit, integral p-norm and maximum. The finite-dimensional squeeze proof is pending. |
| LEC13 IMG_9684 | §8.3 lower and upper bounds for the integral p-norm as p tends to infinity, with endpoint and zero-function cases clarified. |
| LEC13 IMG_9685 | §8.3 concludes the norm limit, then states integral Minkowski. The compactness recall in the middle belongs in Chapter 2. |
| LEC13 IMG_9686 | §8.3 proof of Minkowski's integral inequality by convexity and normalising the two functions. |
| LEC13 IMG_9687 | §8.3 concludes the convexity proof, with the source's denominator typographical error corrected. Finite-dimensional norm equivalence is stated without proof. |
| LEC13 IMG_9688 (top) | §8.3 distinctions among norms in infinite dimensions, with an example using the previously supplied sequence of powers. The exam review below is recorded in Chapter 2. |

## Homework 06 topic coverage

All additions made to complete this list remain pending author review.
This is a topic audit; the ten shared HW06 solution files still await
solutions. The handout retains the original problem order.

| Assessed topic | Book treatment | Coverage |
| --- | --- | --- |
| Uniform convergence of continuous functions | [§8.3 Uniform convergence](03-uniform-convergence.tex) | Quantifiers, pointwise distinction, moving-input examples, and proof that uniform limits preserve continuity. |
| C[a,b] as a normed space | [§8.3 The normed space C[a,b]](03-uniform-convergence.tex) | Pointwise vector operations, norm axioms and their verification, supremum distance, and equivalence with uniform convergence. |
| Equicontinuity of a sequence | [§8.3 Equicontinuity](03-uniform-convergence.tex) | Shared-delta definition, examples, uniform convergence implying equicontinuity, and a proof of a common modulus on a closed bounded interval. |
| Uniform convergence and the uniformly Cauchy property | [§8.3 Cauchy criterion for uniform convergence](03-cauchy-criterion-for-uniform-convergence.tex) | Both definitions, both directions of the equivalence, and completeness of C[a,b] in the supremum norm. |
| Absolute and uniform convergence of function series | [§8.2 Series of functions](02-series-of-functions.tex), [§8.3 Uniform convergence](03-uniform-convergence.tex) and [the criterion for a series](03-cauchy-criterion-for-uniform-convergence.tex) | Partial sums, absolute convergence at each input, uniform error, the uniform tail criterion, and the distinction between convergence of terms and of their series. |
| Majorants and the Weierstrass M-test | [§8.3 The Weierstrass majorant test](03-cauchy-criterion-for-uniform-convergence.tex) | A numerical summable bound independent of the input, proof of absolute and uniform convergence, a uniform remainder bound, and a geometric example. |
| Radius of convergence | [§8.4 Power series](04-power-series.tex) | Existence proof, root and ratio formulas, separate endpoint tests, and proof of absolute/uniform convergence on smaller closed intervals and continuity of the sum. |
| Cauchy product of two series | [§4.4 The Cauchy product](../04-infinite-series-of-numbers/04-conditional-convergence.tex) | Diagonal coefficient definition, proof of the absolutely convergent product theorem, and a convergent-factor counterexample when absolute convergence is absent. |
| Algebraic and transcendental functions | [§8.4 Algebraic and transcendental functions](04-power-series.tex) | Polynomial-relation definition over real coefficients, polynomial/rational/root examples, distinction from algebraic numbers over Q, and proofs for exp and log on their full domains. |
| Exponential and logarithm and their properties | [§5.5 The exponential and logarithm](../05-continuity/05-exponential-and-logarithm.tex) and [§8.4 Power series](04-power-series.tex) | Series construction, direct continuity estimate, addition law from Cauchy products, positivity, range, monotonicity, inverse continuity, endpoint limits, real powers and their laws. A second proof of continuity uses uniform convergence in §8.4. |
| Differentiation and derivative | [§6.1 Differentiation](../06-differentiation-and-applications/01-differentiation.tex) and [§6.2 Inverse function theorem](../06-differentiation-and-applications/02-inverse-function-theorem.tex) | Difference quotients, first-order approximation, one-sided derivatives, stated differentiation rules, and worked power, exponential and logarithmic derivatives. |
| Differentiability and continuity | [§6.1 Differentiation](../06-differentiation-and-applications/01-differentiation.tex) | Proof that differentiability implies continuity, with absolute value at zero showing the converse fails. |

## Changelog

### 2026-12-23

- Open §8.3 with a reminder of pointwise convergence from §8.1.
  The two errors for the same power illustrate why the choice of index
  can depend on the input. This comparison introduces uniform convergence
  directly under the section title.
- Move uniform convergence and integration from §8.5 into §8.3.
  The integral estimate uses the supremum norm and continuity of the
  uniform limit, both available there. Keep PS09 Q7 with the theorem.
- Close §8.3 with the Cauchy criterion. The rule for integration assumes
  uniform convergence, and comparing two partial sums tests that hypothesis
  without knowing their limit. Group the finite-tail criterion and the
  M-test under this heading. Use the geometric estimate to introduce
  coefficients in §8.4. Uniform polynomial approximation becomes §8.5.
  Give the three results with filename-based bookmarks permanent labels
  and retain their old web links when renumbering the topic files.

### 2026-12-22

- State Stone–Weierstrass on compact metric spaces in §8.7. This lets
  us treat both the interval and the circle using the metric and
  compactness definitions from Chapter 2. State the real theorem
  without proof and derive the complex version under closure by
  conjugation. Compare polynomials
  in the square of the variable on the two intervals and explain how
  coordinate polynomials give the circle application in §9.1.
- The additional material is editorial. The lecture sources above
  supply the interval statement and the examples that motivate it.

### 2026-12-21

- Construct the exponential and logarithm in §5.5 and place PS06 Q2,
  Q4, Q5, Q3 and Q6 there in that order. The hint for Q7 in §8.3 now
  points back to earlier exercises. Retain Q1 with the independent
  uniform convergence argument in §8.6.
- Compute the error of the geometric partial sums in §8.2, return to
  those sums after the definition of uniform convergence in §8.3 and
  introduce the uniform tail criterion in §8.4. In the norm comparison
  explain convexity at zero and prove the real-parameter limit from
  upper and lower bounds.
- Keep PS04 Q7 and PS06 Q10 with the radius and endpoint tests. Follow
  termwise calculus with PS09 Q8 and PS12 Q6. Introduce the complex
  exponential and its addition law before testing the zeta series.
- Separate the question of approximation over an entire interval from
  local Taylor expansions. Place PS08 Q7 and Q8 after the binomial
  moments in §8.7.

### 2026-12-20

- Reuse the opening convergence pyramid as a margin guide at the start of
  each syllabus section. The outlines mark pointwise convergence (§8.1),
  the three lower tiers (§8.2), the pointwise/uniform distinction (§8.3),
  the upper four tiers (§8.4), uniform convergence for integration (§8.5),
  and the pointwise, uniform and normal conditions for power series (§8.6).
  Share the tier geometry with the full diagram and refer back to it for
  the precise series criteria.
- Organise §8.3 from the pointwise/uniform distinction through continuity
  and arithmetic, then interpret uniform convergence as convergence in
  the supremum norm on C[a,b]. Group the finite-dimensional and integral
  p-norms with the comparison of norms so the question of whether changing
  distance changes convergence motivates the material. Use the earlier
  powers example to distinguish the two modes of convergence.
- Place both moving-input exercises before the properties of uniform
  limits, and equicontinuity after the comparison of norms. Preserve
  the syllabus headings and exercise identities, and match the appendix
  order to the revised progression.

### 2026-12-19

- Adapt the supplied `convergence-pyramid.tex` into a full-width
  introduction figure with all six tiers and their strictness examples.
  Express the pointwise, uniform and uniform absolute criteria with
  finite Cauchy tails so they can also test series before their sums are
  known. Refer back to the pyramid in §§8.2 and 8.4.
- Remove the individual examples from the pyramid and enlarge the
  mathematical conditions so the hierarchy is easier to read.
- Introduce the powers of $x$ on $[0,1]$ in the chapter opening as
  motivation for uniform convergence. Move the existing powers figure
  into the main text and compare the polynomials with their discontinuous
  pointwise limit side by side. Refer back to that figure in §8.1, where
  the original example extends the functions to $[0,\infty)$.

### 2026-12-18

- Mark the moving half-height of the powers and reuse that figure
  when comparing integral and supremum norms. Draw the same vector
  in three unit balls. Show the neighbourhood of an endpoint maximum,
  shrinking input intervals and the integral error bound. Pair the
  Bernstein weights with the approximation and error at a corner.
- Extend the approximation and power-series subsections with the supplied
  LEC09, LEC11 and LEC12 notes. State Stone–Weierstrass without a proof,
  preserve the previous Bernstein proof, and include the probability and
  calculus derivations of its moments. Add a pending proof of the
  term-by-term rules on smaller closed intervals and a supporting
  uniform-limit integral theorem in §8.5.
- Use the general norm axioms in Chapter 2 at the point where the supremum
  norm and its properties are developed in §8.3.

### 2026-11-04

- Audit the new HW06 PDF against all existing shared questions. It supplies
  the same ten statements, so preserve their identities and pending solutions.
  The current LEC06 is still differentiation material, not the absent
  uniform-series source. The earlier authorised coverage additions remain
  accurately described as editorial theory awaiting review.
- Transcribe IMG_9425--IMG_9428 into a shared §8.6 topic fragment without
  adding or reordering syllabus sections. Distinguish analytic functions
  from arbitrary smooth functions and from algebraic functions. A finite
  root multiplicity requires a first nonzero series coefficient. Clarify that
  exp(x)-1, rather than exp(x), has a simple zero at zero.
- Complete the source's sine/cosine and complex Euler-identity prompt as a
  worked example, with a Taylor remainder estimate and an explicit complex
  exponential series definition. State power-series differentiation without
  claiming its proof was supplied.
- Preserve the supplied Bernstein argument with its partition of unity,
  first and second moments, near/far split, uniform continuity, and boundedness.
  Supply the finite binomial moment working and affine interval rescaling.
  Correct the source's reversed boundedness sign and inconsistent tolerance
  fractions. Draw the degree 2 and degree 8 approximants to an actual corner.
- Add a historical note citing Bernstein's 1912 paper and distinguishing
  Sergei from Felix Bernstein. The probability interpretation explains the
  averaging proof. Keep all new text pending and preserve prior review status.

### 2026-10-30

- Complete the HW06 topic list at the author's explicit request, adding
  pending theory rather than claiming that an absent source was transcribed.
  This supersedes the earlier restriction to minimal exercise prerequisites.
  Keep integration reserved and retain every original exercise identity,
  handout order, and appendix order.
- Derive uniform convergence from the uniformly Cauchy property using
  completeness of R; derive the M-test from the uniform tail criterion.
  Use compactness only for the common equicontinuity modulus, and verify
  the supremum-norm axioms before using the function-space terminology.
- Construct exp from its absolutely convergent series, use the Cauchy
  product and finite binomial theorem for its addition law, then establish
  positivity, strict increase, range, and its continuous inverse log.
  Define real powers through exp/log and prove their agreement with
  rational powers. This closes the earlier conditional background in §6.1.
- Define algebraic functions by polynomial relations over R, keeping this
  distinct from algebraic numbers over Q. Prove exp's transcendence by
  its growth against polynomial coefficients and obtain log's by inversion;
  neither proof assumes the uncompleted HW06 decay solution.
- Place HW06 Q9, Q7, and Q8 after the existing uniform-limit material in
  §8.3. Add only pending C[a,b]/sup-norm and equicontinuity definitions needed
  to read the questions. Q9's compact continuous-function context is essential;
  Q7 explicitly refers forward to its prescribed exponential-decay hint.
- Place HW06 Q1, Q2, Q4, Q5, Q3, and Q6 after the exponential-series example
  in §8.6, then retain the endpoint family and HW04 Q7 before HW06 Q10.
  Preserve all existing exercise identities and align appendix order with
  these inputs. Every new solution remains awaiting the author's work.
- The supplied LEC06 folder contains differentiation photographs headed
  Lecture 7, not the earlier uniform-series lecture listed in HW06's source
  summary. The initial import therefore added only minimal prerequisites.
  The later explicit topic-coverage request authorises the pending editorial
  completion recorded above; the missing original source remains missing.

### 2026-10-27

- Add pending historical margin context and compact credited portraits at the substantive topic treatments. Keep the syllabus order and mathematical statement/proof status; see the [book-wide history inventory](../../../docs/history-inventory.md) and [portrait ledger](../../../figures/portraits/README.md).

### 2026-10-15

- Place Homework 05 Q9 at the end of §8.3, after the pointwise/uniform
  distinction and moving-input example. Its two parts need the uniform
  quantifiers, so do not place the complete question in §8.1. Keep
  Homework 04 Q7 in §8.6 and update its appendix order to follow the new
  exercises, without changing its identity or approved solution.
- Transcribe `LEC05/IMG_9260` and `IMG_9261` into §§8.1 and 8.3, retaining
  every example. Explain the dependence of the pointwise index on the input
  and the single index required for uniform convergence.
- Plot truncated powers, truncated roots, and reciprocal powers in TikZ.
  Preserve the source's positive domain for the root example; mark its
  continuous extension to zero as pending. Distinguish open endpoints from
  included values in all three limit graphs.
- Preserve the uniform-limit theorem and its three-term proof. Mark the
  omitted middle difference, the choice of delta after fixing an index,
  and a moving-input illustration of nonuniform convergence as pending.
- Remove unrelated Tufte specimens from §§8.1–8.5 while retaining all syllabus
  headings and the existing §8.6 power-series text and homework placement.

### 2026-10-09

- Place Homework 04 Q7 at the end of §8.6, after radius examples,
  ratio and root tests, and separate endpoint tests are available. Keep
  the source's unrestricted integer exponent, including zero and negative
  values, and its request for absolute convergence. The author's shared
  root-test solution now includes approved corrections for negative
  exponents, the divergence threshold, and the endpoint p-series test.
- Replace the power-series specimen with the geometric, exponential,
  and `sum x^n/n^s` examples from `LEC04/IMG_9238` and `IMG_9240` through
  `IMG_9242`. Refer back to sequence and series tests before applying them.
- Introduce radius and separate endpoint tests through the supplied
  examples. The logical review supplies a general existence proof using
  bounded terms at a known convergence point and geometric comparison,
  then the supremum of absolute-convergence radii. This also handles
  radius zero and infinite radius without assuming a later root formula
  or uniform-convergence theorem. The exponential identification remains
  stated; the ratio argument proves convergence for each fixed real input.
- Correct the visible final claim of convergence on `[-1,1]` by giving
  its necessary condition `s>1`, along with the other endpoint cases.
  Link the left-endpoint argument to the worked alternating-series
  example in Chapter 4. Do not infer
  writing hidden by the hand in the final photograph.
