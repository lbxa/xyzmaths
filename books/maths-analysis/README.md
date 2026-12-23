# Mathematical Analysis

Collaborative student notes for Analysis I and II, typeset as a Tufte-style
LaTeX book with margin notes, figures, and shared mathematical notation.

## Table of contents

- [Book outline](#book-outline)
- [Lectures 9–13 source coverage](#lectures-913-source-coverage)
- [Repository structure](#repository-structure)
- [Problem set placement map](#problem-set-placement-map)
- [Build the notes](#build-the-notes)
- [Published PDFs](#published-pdfs)
- [Local customisation](#local-customisation)
- [Contributing](#contributing)
- [Historical context and portraits](#historical-context-and-portraits)
- [License and attribution](#license-and-attribution)
- [Changelog](#changelog)

## Book outline

### Part I

1. [Sets and foundations of real analysis](sections/analysis-i/01-sets-and-foundations/)
2. [Metric spaces and topology](sections/analysis-i/02-metric-spaces-and-topology/)
3. [Sequences of real numbers](sections/analysis-i/03-sequences-of-real-numbers/)
4. [Infinite series of numbers](sections/analysis-i/04-infinite-series-of-numbers/)
5. [Continuity](sections/analysis-i/05-continuity/)
6. [Differentiation and its applications](sections/analysis-i/06-differentiation-and-applications/)
7. [Riemann integration](sections/analysis-i/07-riemann-integration/)
8. [Sequences and series of functions](sections/analysis-i/08-sequences-and-series-of-functions/)
9. [Fourier analysis](sections/analysis-i/09-fourier-analysis/)

The chapter numbers follow the syllabus. Within chapters, the author
approved reordering sections to introduce prerequisites before applications.
Each chapter's input list gives the current reading order. Dated records
describe the ordering at the time of each import.

[Chapter 1](sections/analysis-i/01-sets-and-foundations/README.md)
starts by listing fractions. The diagonal of a unit square motivates order,
distance, limits and completeness. Roots and convergent digit expansions
then let us return to the question of counting the reals.
[Comparing number systems](sections/analysis-i/01-sets-and-foundations/12-number-systems-and-cardinalities.tex)
brings countability, density and completeness together. It follows a
diagonal through the fractions, lists polynomials in finite batches and
uses the decimal truncations of √2 to compare the six completeness
properties. A table compares the sets in the real line and complex plane.
The chapter closes with the continuum hypothesis and exercises on
transcendence.

#### Finding a topic from an earlier edition

The section numbers below compare the December 18 and December 23 editions.
For a topic that split across chapters, follow the row for the argument you
need. Section labels and problem set identities remain unchanged.

| Topic | Earlier | Current | What comes first |
| --- | --- | --- | --- |
| Fields, polynomials and distance | §§1.5, 1.10 | §§1.3–1.4 | Rational arithmetic and Euclid's lemma |
| Sequence limits and iteration | §1.4 | §§1.5, 1.9 | Distance before limits, roots before convergence of the iteration |
| Induction and the Archimedean property | §1.8 | §§1.1, 1.7 | Induction before enumeration, the supremum before the Archimedean argument |
| Equivalent forms of completeness | §1.7 | §1.8 | Subsequences and shrinking intervals |
| Roots and rational powers | §1.11 | §1.9 | Completeness and the difference of powers |
| Density and closure | §1.9 | §1.10 | Integer parts and roots |
| Power sets and the size of the real line | §1.3 | §1.11 | Convergent digit expansions before the digit encodings |
| Algebraic and transcendental numbers | §§1.3, 1.12 | §1.12 | Polynomial equations and examples before containment and cardinality |
| Upper and lower limits | §§1.9, 3.4 | §3.4 | Selection of convergent subsequences |
| The Basel problem | §1.4 | §§4.2, 9.2 | Convergence by comparison, then evaluation by Fourier series |
| Exponential, logarithm and real powers | §8.6 | §5.5 | Numerical series, their products and continuous inverses |
| The inverse derivative and the Jacobian question | §§6.6, 1.3 | §6.2 | The chain rule and continuity of the inverse |
| Mean value, Taylor, convexity and L'Hôpital | §§6.2–6.5 | §§6.3–6.6 | The derivatives of the functions used in the examples |
| Integral Jensen inequality and average slope | §§6.4, 6.2 | §§7.4, 7.5 | Riemann sums and the fundamental theorem, respectively |
| Improper integrals and Euler's constant | §7.5 | §7.6 | Integration on finite intervals |
| Uniform convergence and integration | §8.5 | §8.3 | Continuity of uniform limits and the supremum norm |
| Cauchy criterion for uniform convergence | §8.4 | §8.3 | Uniform limits and the integration rule for partial sums |
| Power series | §8.6 | §8.4 | The uniform Cauchy criterion and the M-test |
| Zeta series with a complex exponent | §4.2 | §8.4 | The complex exponential and its addition law |
| Uniform polynomial approximation | §8.6 (December 18), §8.7 (December 21) | §8.5 | Uniform convergence and the supremum norm |

### Part II

[Reserved for future chapters](sections/analysis-ii/). Add topics using the same
chapter-and-topic structure, then enable its input in `main.tex` when the course
begins.

### Appendices

- [Notation](sections/appendices/notation.tex)
- [Assumed knowledge](sections/appendices/assumed-knowledge.tex)
- [Solutions to exercises](sections/appendices/exercise-solutions.tex)
- [Formula sheet](sections/appendices/formula-sheet.tex)

The formula sheet also has a [standalone entry](formula-sheet.tex), sharing
the appendix source. Run `make formula-sheet` to build `build/formula-sheet.pdf`,
or open the entry in TeXShop and typeset it separately.
The two pages fit one US Letter sheet printed on both sides. Each entry
pairs a method with a problem from Problem Sets 1–12. The standalone
copy gives the handout number. The book and web edition link to the same
exercise in the chapter. The
[coverage audit](sections/appendices/README.md#formula-sheet-coverage-audit)
lists the selected problems and the other questions each method helps with.

Assumed knowledge recalls functions, their domains and codomains, and
injectivity, surjectivity, and bijectivity, with finite-set and Euclidean
examples. It also reviews divisibility, primes, GCD, lowest terms, and
the role of Euclid's lemma in prime-root irrationality arguments.
The [appendix changelog](sections/appendices/README.md#changelog)
records how this background supports the first-use definitions in the book.

## Lectures 9–13 source coverage

The December 18 import uses the 72 handwritten photographs supplied under
`scratch/LEC9-13`. The originals, full-resolution JPEG copies, and the
author's `MA-GY-6213-2026-syllabus (1).pdf` are preserved locally under
`images/LEC9-13/`. The syllabus's topic schedule confirms the existing nine
Analysis I chapters. The photographs supply additional material organised
by topic, including a final review that returns to earlier chapters.

| Lecture | Photographs | Main destinations |
| --- | --- | --- |
| 9 | IMG_9614–IMG_9625 (12) | §8.5 binomial moments, approximation and algebras. §9.1 periodic functions. §§7.1–7.5 partition, Riemann integrability, upper and lower sums and the fundamental theorem. |
| 10 | IMG_9626–IMG_9639, IMG_9642–IMG_9644 (17) | Chapter 7 proof of the fundamental theorem, integral properties, Riemann criterion, improper integrals and special functions. Numbers 9640 and 9641 were not included in the supplied folder. |
| 11 | IMG_9646–IMG_9659 (14) | §§5.3, 7.6, 4.2, 8.4, 8.5 and 9.1. Monotone discontinuities, Euler's constant, oscillatory integrals, the real and complex zeta series, polynomial completeness and harmonic analysis. |
| 12 | IMG_9660–IMG_9674 (15) | Chapter 9 projection, Bessel and Parseval, Legendre polynomials and Fourier approximation. §8.4 termwise power-series operations. Chapter 2 metric and topological review. |
| 13 | IMG_9675–IMG_9688 (14) | Chapters 2 and 5 topology, connectedness and compactness; §8.3 normed spaces, integral norms and Minkowski's inequality. The final exam-review topic reminders point back to their earlier treatment. |

The chapter source records give individual photo destinations and mathematical
qualifications, including portions shared across chapters.

- [Series and zeta function](sections/analysis-i/04-infinite-series-of-numbers/README.md)
- [Metric spaces and topology](sections/analysis-i/02-metric-spaces-and-topology/README.md)
- [Continuity](sections/analysis-i/05-continuity/README.md)
- [Riemann integration and improper integrals](sections/analysis-i/07-riemann-integration/README.md)
- [Function series, approximation and norms](sections/analysis-i/08-sequences-and-series-of-functions/README.md)
- [Fourier analysis](sections/analysis-i/09-fourier-analysis/README.md)

The numerical
Dirichlet test and uniform-limit integral theorem are marked supporting
editorial additions because the supplied pages give the related improper
integral test and the power-series integration rule, but omit those general
proofs. Additional editorial repairs distinguish finite radii from endpoint
convergence, correct the scope of the zeta series, separate pointwise and
mean-square convergence, and preserve statements for which the notes give
no proof. The Fourier chapter records the Hölder-continuity definition and
the mean-square convergence theorem. A precise pointwise convergence theorem
is absent from the supplied pages.

## Repository structure

```text
main.tex                 Book entry point and reading order
formula-sheet.tex        Standalone entry for the shared formula sheet
preamble.tex             Packages, typography, and page layout
macros.tex               Shared notation and theorem environments
bibliography.bib         Sources and citation keys
styles/                  Shared AMS bibliography style and bundled dependency
sections/
  front-matter/          Copyright, about these notes, acknowledgements, and introduction
  analysis-i/
    part.tex             Chapter order for Analysis I
    01-sets-and-foundations/
      chapter.tex        Chapter heading and topic order
      01-sets-and-countable-sets.tex
      06-supremum.tex
      ...
    ...
  analysis-ii/           Future second part
  appendices/            Notation, assumed knowledge, solutions, and formula sheet
problems/psNN.tex         Standalone problem sets
problems/psNN/NN-topic/
  problem.tex            Shared exercise statement
  solution.tex           Shared solution and figure inputs
figures/                 Mathematical diagrams and credited historical portraits
build/                   Generated PDFs and auxiliary files (ignored by Git)
Makefile                 Build, preview, and cleanup commands
AGENTS.md                Repository conventions for coding agents
CONTRIBUTING.md          Student contribution workflow
CUSTOMISATION.md         Local editor setup and machine-specific settings
LICENSE                  Apache License, Version 2.0
LICENSE-CC-BY-NC-ND-4.0.txt  Creative Commons license for original book content
THIRD_PARTY_NOTICES.md    Attribution and license scope for borrowed material
```

Each topic has its own file so students can work on different subjects without
editing one large document. Explicit `\input` lists in `part.tex` and
`chapter.tex` determine the reading order.

## Problem set placement map

The approval records below apply to the solutions before the proof review
of 22 December 2026. The new passages awaiting review are in Set 1 Q1 and
Q3, Set 3 Q1, Q2 and Q4, Set 4 Q1–3, Set 5 Q2 and Set 7 Q2, Q5 and Q8.
The chapter placements, exercise keys and solution sources are unchanged.

This map records the 104 exercises from Problem Sets 1--13. Of the 24
from Sets 1--3, 23 appear in Chapter 1. Set 3 Q3 follows the upper and
lower limits of a sequence in §3.4. All 24 have completed solutions.
Problem Set 4 adds eight questions to Chapters 3 and 4 and §8.4.
Q1--Q8 have the author's solutions, with all audited edits approved in the
appendix and handout. The ten solution photos in
`images/HW05/` match Problems 4--8 of Set 4 and share those identities.
Problem Set 5 adds nine questions to Chapter 5 and its function-sequence
question to §8.3. Its ten solutions are complete and approved.
Problem Set 6 adds ten questions to §§5.5, 8.3 and 8.4. All ten solutions await
the author's work.
Problem Set 7 adds ten questions to Chapter 6. All ten now have the author's
solutions. All solutions, mathematical repairs, and supporting diagrams are
approved. Q1 retains the author's expanded tail before its summation notation.
Source qualifications and prerequisite choices are recorded below.
Each exercise has a directory of the form
`problems/psNN/NN-topic/`, containing `problem.tex` and `solution.tex`.
The main chapters input only `problem.tex`. Solutions appear in
[Appendix C, Solutions to exercises](sections/appendices/exercise-solutions.tex),
grouped by the containing chapter, in book exercise order. Each appendix
entry repeats the complete shared `problem.tex` before
its `solution.tex` so it can be read on its own. The handouts input both
files, question first, so each statement and solution still has a single
shared source. There is no `exercises/` layer.

Problem Sets 8--13 add 42 exercises across topology, continuity,
differentiation, integration, function series and Fourier analysis. Set 8
reuses the eight proofs in the earlier standalone [solutions](output/latex/ps08-solutions.tex).
Its original [statements](output/markdown/MA-GY-6213-ps08.md) and standalone
solutions remain as source records. Approval of those eight proofs has
not been recorded. The 34 solutions for Sets 9--13 await the author's work.

Original homework titles and question numbers below identify the sources.
The first part of each key matches its handout stem, `psNN`. The book
numbers exercises by section. Use the stable labels below so references
follow each exercise if its number or page changes.
The standalone handouts retain their original question order and numbering.
The stable key in each row gives the exercise label `ex:<key>` and the
solution label `sol:<key>`. Each problem's `\solutionlink{<key>}` appends an
italic link to its solution's page at the end of the exercise in the main
body. The link is suppressed in handouts. The appendix's
`\solutionheading{<key>}` selects the original book exercise number.
The following `restatedproblem` environment uses the same bold, inline
exercise label as the main text, with the number linked back to the original.
It inputs the complete problem body while suppressing duplicate exercise
numbering, labels, and solution links. The shared solution follows immediately
after the restated problem.

| Problem set and question / source                                        | Content assessed                                                                         | Book section and placement                                                                                                                                                                                                                                                                                                    | Appendix order / solution source                                     | Stable key                              | Status                                                                                                                            |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| [HW01 Q1](problems/ps01/01-de-morgan/problem.tex)                        | De Morgan's laws for arbitrary families                                                  | [§1.1 Sets and countable sets](sections/analysis-i/01-sets-and-foundations/01-sets-and-countable-sets.tex), Sets and operations, immediately after family membership and complements                                                                                                                                   | [1](problems/ps01/01-de-morgan/solution.tex)                         | `ps01:de-morgan`                        | Included                                                                                                                          |
| [HW01 Q2](problems/ps01/02-power-set/problem.tex)                        | Iterated power sets and finite cardinality                                               | [§1.11 Power sets and the size of the real line](sections/analysis-i/01-sets-and-foundations/11-power-sets-and-real-numbers.tex), after the finite power-set formula                                                                                                                                                           | [18](problems/ps01/02-power-set/solution.tex)                         | `ps01:power-set`                        | Included                                                                                                                          |
| [HW01 Q3](problems/ps01/03-prime-roots/problem.tex)                      | Irrationality of prime roots                                                             | [§1.9 Roots and rational powers](sections/analysis-i/01-sets-and-foundations/09-roots-and-rational-powers.tex), Exercises on roots and boundaries, after root existence and a reference to Euclid's lemma proved in §1.2                                                                                                     | [8](problems/ps01/03-prime-roots/solution.tex)                      | `ps01:prime-roots`                      | Included                                                                                                                          |
| [HW01 Q4](problems/ps01/04-interval-to-reals/problem.tex)                | A bijection between an interval and the real line                                        | [§1.11 Power sets and the size of the real line](sections/analysis-i/01-sets-and-foundations/11-power-sets-and-real-numbers.tex), From the unit interval to the real line, immediately after the sigmoid bijection and a reminder of its inverse and the alternative tangent construction                                      | [19](problems/ps01/04-interval-to-reals/solution.tex)                 | `ps01:interval-to-reals`                | Included                                                                                                                          |
| [HW01 Q5](problems/ps01/05-open-to-closed-interval/problem.tex)          | A bijection between open and closed intervals                                            | [§1.11 Power sets and the size of the real line](sections/analysis-i/01-sets-and-foundations/11-power-sets-and-real-numbers.tex), From the unit interval to the real line, immediately after the endpoint-shift example                              | [20](problems/ps01/05-open-to-closed-interval/solution.tex)           | `ps01:open-to-closed-interval`          | Included                                                                                                                          |
| [HW01 Q6](problems/ps01/06-transcendental-cardinality/problem.tex)       | Countability of algebraic numbers; transcendental cardinality under CH                   | [§1.12 Comparing number systems](sections/analysis-i/01-sets-and-foundations/12-number-systems-and-cardinalities.tex), Exercises on transcendence, after polynomial root bounds, algebraic countability, and CH                                                             | [22](problems/ps01/06-transcendental-cardinality/solution.tex)        | `ps01:transcendental-cardinality`       | Included                                                                                                                          |
| [HW01 Q7](problems/ps01/07-linear-independence/problem.tex)              | Transcendence and linear independence over the rationals                                 | [§1.12 Comparing number systems](sections/analysis-i/01-sets-and-foundations/12-number-systems-and-cardinalities.tex), Exercises on transcendence, after transcendental existence and the polynomial definition                                                                                                     | [23](problems/ps01/07-linear-independence/solution.tex)               | `ps01:linear-independence`              | Included                                                                                                                          |
| [HW01 Q8](problems/ps01/08-square-cardinality/problem.tex)               | Digit interleaving, injections, and the cardinality of a square                          | [§1.11 Power sets and the size of the real line](sections/analysis-i/01-sets-and-foundations/11-power-sets-and-real-numbers.tex), From an interval to a square, after the completed real-line cardinality comparison, positional representation, Cantor–Bernstein, and Q4–Q5                                                   | [21](problems/ps01/08-square-cardinality/solution.tex)                | `ps01:square-cardinality`               | Included                                                                                                                          |
| [HW01 Q9](problems/ps01/09-irrational-roots/problem.tex)                 | Irrationality of roots of a positive irrational number                                   | [§1.9 Roots and rational powers](sections/analysis-i/01-sets-and-foundations/09-roots-and-rational-powers.tex), Exercises on roots and boundaries, after root existence and Q3                                                                                                                                               | [9](problems/ps01/09-irrational-roots/solution.tex)                 | `ps01:irrational-roots`                 | Included                                                                                                                          |
| [HW01 Q10](problems/ps01/10-countable-union/problem.tex)                 | Countable unions and diagonal enumeration                                                | [§1.1 Sets and countable sets](sections/analysis-i/01-sets-and-foundations/01-sets-and-countable-sets.tex), Combining countable sets, after diagonal traversal and the choice of lists                                                                                                                                         | [2](problems/ps01/10-countable-union/solution.tex)                   | `ps01:countable-union`                  | Included                                                                                                                          |
| [HW02 Q1](problems/ps02/01-nested-bounded-intervals/problem.tex)         | Why nested intervals must be closed                                                      | [§1.8 The completeness proof chain](sections/analysis-i/01-sets-and-foundations/08-completeness-equivalences.tex), Exercises on the nested interval hypotheses, after NIP and the earlier Archimedean proof                                                                                                                   | [5](problems/ps02/01-nested-bounded-intervals/solution.tex)         | `ps02:nested-bounded-intervals`         | Included                                                                                                                          |
| [HW02 Q2](problems/ps02/02-nested-closed-intervals/problem.tex)          | Why nested intervals must be bounded                                                     | [§1.8 The completeness proof chain](sections/analysis-i/01-sets-and-foundations/08-completeness-equivalences.tex), Exercises on the nested interval hypotheses, after NIP and the earlier Archimedean proof                                                                                                                   | [6](problems/ps02/02-nested-closed-intervals/solution.tex)          | `ps02:nested-closed-intervals`          | Included                                                                                                                          |
| [HW02 Q3](problems/ps02/03-nested-rational-intervals/problem.tex)        | Incompleteness of the rationals and relative closedness                                  | [§1.10 Denseness, closure, and completion](sections/analysis-i/01-sets-and-foundations/10-denseness-and-closure.tex), Closure is relative to an ambient space, after floor, rational density, relative closure, and squeeze estimates                                                                                             | [15](problems/ps02/03-nested-rational-intervals/solution.tex)        | `ps02:nested-rational-intervals`        | Included                                                                                                                          |
| [HW02 Q4](problems/ps02/04-decreasing-sequence/problem.tex)              | Monotonicity, Cauchy estimates, limits, infimum, and supremum                            | [§1.8 The completeness proof chain](sections/analysis-i/01-sets-and-foundations/08-completeness-equivalences.tex), Exercise on bounds and convergence, after the sum-of-integers identity, triangle inequality, Cauchy definition, and Archimedean estimates                                               | [7](problems/ps02/04-decreasing-sequence/solution.tex)              | `ps02:decreasing-sequence`              | Included                                                                                                                          |
| [HW02 Q5](problems/ps02/05-factorial-sequence/problem.tex)               | A bounded rational set with an irrational supremum                                       | [§1.10 Denseness, closure, and completion](sections/analysis-i/01-sets-and-foundations/10-denseness-and-closure.tex), The irrationality of e, after monotone convergence, geometric sums, the factorial-series definition, and its irrationality proof                                                                         | [17](problems/ps02/05-factorial-sequence/solution.tex)               | `ps02:factorial-sequence`               | Included                                                                                                                          |
| [HW02 Q6](problems/ps02/06-newton-iteration/problem.tex)                 | Newton iteration, fixed points, bounds, and monotone convergence                         | [§1.9 Roots and rational powers](sections/analysis-i/01-sets-and-foundations/09-roots-and-rational-powers.tex), What kind of limit can a recurrence produce?, after tangent slopes, limit laws, monotone convergence, and positive roots                                                                                                           | [13](problems/ps02/06-newton-iteration/solution.tex)                 | `ps02:newton-iteration`                 | Included                                                                                                                          |
| [HW03 Q1](problems/ps03/01-dedekind-infimum/problem.tex)                 | Greatest lower bound property directly from Dedekind cuts                                | [§1.8 The completeness proof chain](sections/analysis-i/01-sets-and-foundations/08-completeness-equivalences.tex), Exercise on the greatest lower bound property, after DC implies LUBP and the definitions of lower bounds and infimum                                                                                       | [4](problems/ps03/01-dedekind-infimum/solution.tex)                  | `ps03:dedekind-infimum`                 | Included; solution complete                                                                                                       |
| [HW03 Q2](problems/ps03/02-cubic-dedekind-cut/problem.tex)               | Cubic Dedekind partition, boundary, infimum, and supremum                                | [§1.9 Roots and rational powers](sections/analysis-i/01-sets-and-foundations/09-roots-and-rational-powers.tex), Exercises on roots and boundaries, after nonnegative root existence, cube monotonicity, and HW01 Q9                                                                                                          | [10](problems/ps03/02-cubic-dedekind-cut/solution.tex)               | `ps03:cubic-dedekind-cut`               | Included; solution complete                                                                                                       |
| [HW03 Q3](problems/ps03/03-oscillating-sequence/problem.tex)             | Subsequence limits, liminf, and limsup of an oscillating sequence                        | [§3.4 Upper and lower limits](sections/analysis-i/03-sequences-of-real-numbers/04-bounded-tail-limits.tex), after explicit subsequence selection, the sequence limit-point definition, tail-interval visual, extreme-limit-point proposition, convergence criterion, and sine-value reminder | [30](problems/ps03/03-oscillating-sequence/solution.tex)             | `ps03:oscillating-sequence`             | Included; solution complete                                                                                                       |
| [HW03 Q4](problems/ps03/04-fibonacci-ratios/problem.tex)                 | Fibonacci growth, bounded ratios, and a conditional limit                                | [§1.9 Roots and rational powers](sections/analysis-i/01-sets-and-foundations/09-roots-and-rational-powers.tex), Exercise on Fibonacci ratios, after induction, Archimedean growth, limit laws, and square-root existence                                                                                                     | [14](problems/ps03/04-fibonacci-ratios/solution.tex)                 | `ps03:fibonacci-ratios`                 | Included; solution complete                                                                                                       |
| [HW03 Q5](problems/ps03/05-rational-interval-cover/problem.tex)          | Rational interval covers, geometric-series length estimate, and completeness             | [§1.10 Denseness, closure, and completion](sections/analysis-i/01-sets-and-foundations/10-denseness-and-closure.tex), Geometric sums and short interval covers, after enumeration, density, closure versus completion, and the geometric-sum estimate                                                                                 | [16](problems/ps03/05-rational-interval-cover/solution.tex)          | `ps03:rational-interval-cover`          | Included; solution complete                                                                                                       |
| [HW03 Q6](problems/ps03/06-rational-exponent-laws/problem.tex)           | Products of roots and laws of positive rational exponents                                | [§1.9 Roots and rational powers](sections/analysis-i/01-sets-and-foundations/09-roots-and-rational-powers.tex), A rational exponent must be well defined, after integer power laws, root uniqueness, and independence of the fraction representation                                                                         | [12](problems/ps03/06-rational-exponent-laws/solution.tex)           | `ps03:rational-exponent-laws`           | Included; solution complete                                                                                                       |
| [HW03 Q7](problems/ps03/07-reverse-triangle-inequality/problem.tex)      | Reverse triangle inequality and its equality case                                        | [§1.4 Polynomial functions and absolute value](sections/analysis-i/01-sets-and-foundations/04-elementary-functions.tex), Distance and the triangle inequality, after the proof and the reverse-inequality argument                                                                                             | [3](problems/ps03/07-reverse-triangle-inequality/solution.tex)      | `ps03:reverse-triangle-inequality`      | Included; solution complete                                                                                                       |
| [HW03 Q8](problems/ps03/08-odd-roots/problem.tex)                        | Odd roots as increasing bijections of the real line                                      | [§1.9 Roots and rational powers](sections/analysis-i/01-sets-and-foundations/09-roots-and-rational-powers.tex), Exercise on odd roots of real numbers, after nonnegative root existence and power monotonicity                                                                                      | [11](problems/ps03/08-odd-roots/solution.tex)                        | `ps03:odd-roots`                        | Included; solution complete                                                                                                       |
| [HW04 Q1](problems/ps04/01-polynomial-root-limit/problem.tex)            | High roots of a polynomially growing sequence                                            | [§3.1 Convergent sequences](sections/analysis-i/03-sequences-of-real-numbers/01-convergent-sequences.tex), Exercises on root limits, after squeeze, geometric growth, and n-th-root limits, before the root-sequence plot                                                                                                     | [27](problems/ps04/01-polynomial-root-limit/solution.tex)            | `ps04:polynomial-root-limit`            | Included; solution complete; approved                                                                                             |
| [HW04 Q2](problems/ps04/02-exponential-root-limit/problem.tex)           | High roots with exponential and polynomial terms                                         | [§3.1 Convergent sequences](sections/analysis-i/03-sequences-of-real-numbers/01-convergent-sequences.tex), Exercises on root limits, after geometric sequences, fixed-base roots, and squeeze, before the full-width root-sequence plot                                                                                       | [28](problems/ps04/02-exponential-root-limit/solution.tex)           | `ps04:exponential-root-limit`           | Included; solution complete; audited edits approved                                                                               |
| [HW04 Q3](problems/ps04/03-alternating-series/problem.tex)               | Alternating-series convergence through the Cauchy criterion                              | [§4.1 Number series](sections/analysis-i/04-infinite-series-of-numbers/01-number-series.tex), after the Cauchy criterion, term test, and basic partial-sum examples                                                                                                                                                           | [31](problems/ps04/03-alternating-series/solution.tex)               | `ps04:alternating-series`               | Included; solution complete; audited edits approved                                                                               |
| [HW04 Q4](problems/ps04/04-shifted-root-series/problem.tex)              | Convergence with an arbitrary positive real shift and a telescoping sum                  | [§4.2 Comparison tests](sections/analysis-i/04-infinite-series-of-numbers/02-comparison-tests.tex), Exercises on comparison, after the majorant theorem and p-series                                                                                                                                                          | [32](problems/ps04/04-shifted-root-series/solution.tex)              | `ps04:shifted-root-series`              | Included; solution complete; audited edits approved                                                                               |
| [HW04 Q5](problems/ps04/05-lower-upper-comparison/problem.tex)           | Series comparison through lower and upper limits of term ratios                          | [§4.2 Comparison tests](sections/analysis-i/04-infinite-series-of-numbers/02-comparison-tests.tex), Exercises on comparison, after nonnegative partial-sum comparisons and §3.4 eventual tail bounds                                                                                                                          | [33](problems/ps04/05-lower-upper-comparison/solution.tex)           | `ps04:lower-upper-comparison`           | Included; solution complete; audited edits approved                                                                               |
| [HW04 Q6](problems/ps04/06-divergence-tests/problem.tex)                 | Ratio and root divergence tests using liminf                                             | [§4.2 Comparison tests](sections/analysis-i/04-infinite-series-of-numbers/02-comparison-tests.tex), after both tests, the term test, and eventual lower bounds                                                                                                                                                                | [34](problems/ps04/06-divergence-tests/solution.tex)                 | `ps04:divergence-tests`                 | Included; solution complete; audited edits approved                                                                               |
| [HW04 Q7](problems/ps04/07-scaled-power-series/problem.tex) | Absolute convergence of a scaled power series with an integer exponent | [§8.4 Power series](sections/analysis-i/08-sequences-and-series-of-functions/04-power-series.tex), after radius, ratio/root tests, p-series, and separate endpoint analysis | [93](problems/ps04/07-scaled-power-series/solution.tex) | `ps04:scaled-power-series` | Included; solution complete; approved |
| [HW04 Q8](problems/ps04/08-two-variable-am-gm/problem.tex)               | Two-variable AM--GM for nonnegative inputs and strictness                                | [§3.2 Monotone bounded sequence theorem](sections/analysis-i/03-sequences-of-real-numbers/02-monotone-bounded-sequence-theorem.tex), after the AM--GM applications, with positive roots and elementary algebra available                                                                                                      | [29](problems/ps04/08-two-variable-am-gm/solution.tex)               | `ps04:two-variable-am-gm`               | Included; solution complete; audited edits approved                                                                               |
| [HW05 Q1](problems/ps05/01-interval-fixed-point/problem.tex)             | A fixed point of an interval self-map and the equation x=1/(1+x^n)                       | [§5.3 Intermediate value theorem](sections/analysis-i/05-continuity/03-intermediate-value-theorem.tex), after intermediate values and the power-function application, with limit laws and roots available                                                                                                                     | [41](problems/ps05/01-interval-fixed-point/solution.tex)             | `ps05:interval-fixed-point`             | Included; solution complete; approved                                                                                             |
| [HW05 Q2](problems/ps05/02-uniform-continuity-boundedness/problem.tex)   | Boundedness from uniform continuity on a bounded interval, including nonclosed intervals | [§5.4 Uniform continuity](sections/analysis-i/05-continuity/04-uniform-continuity.tex), Exercises on uniform continuity, after its definition and Heine–Cantor, with finite partitions and the Archimedean property available                                                                                                 | [43](problems/ps05/02-uniform-continuity-boundedness/solution.tex)   | `ps05:uniform-continuity-boundedness`   | Included; solution complete; approved                                                                                             |
| [HW05 Q3](problems/ps05/03-odd-polynomial-root/problem.tex)              | Existence of a real zero of an odd-degree polynomial                                     | [§5.3 Intermediate value theorem](sections/analysis-i/05-continuity/03-intermediate-value-theorem.tex), after intermediate values and the power-function application, with polynomial continuity and elementary power estimates available                                                                                     | [42](problems/ps05/03-odd-polynomial-root/solution.tex)              | `ps05:odd-polynomial-root`              | Included; solution complete; approved                                                                                             |
| [HW05 Q4](problems/ps05/04-continuous-additive-function/problem.tex)     | Continuous additive functions and extension from rational to real inputs                 | [§5.1 Continuity](sections/analysis-i/05-continuity/01-continuity.tex), after sequential continuity, with rational density and field laws available from Chapter 1                                                                                                                                                            | [36](problems/ps05/04-continuous-additive-function/solution.tex)     | `ps05:continuous-additive-function`     | Included; solution complete; approved                                                                                             |
| [HW05 Q5](problems/ps05/05-composition-continuity/problem.tex)           | A direct epsilon–delta proof of continuity of a composition                              | [§5.1 Continuity](sections/analysis-i/05-continuity/01-continuity.tex), after Composition; the source explicitly requires the pointwise definition rather than the preceding sequential proof                                                                                                                                 | [37](problems/ps05/05-composition-continuity/solution.tex)           | `ps05:composition-continuity`           | Included; solution complete; approved                                                                                             |
| [HW05 Q6](problems/ps05/06-absolute-value-continuity/problem.tex)        | A direct proof that absolute value preserves continuity                                  | [§5.1 Continuity](sections/analysis-i/05-continuity/01-continuity.tex), after the definition and limit laws, using the reverse triangle inequality from Chapter 1                                                                                                                                                             | [35](problems/ps05/06-absolute-value-continuity/solution.tex)        | `ps05:absolute-value-continuity`        | Included; solution complete; approved                                                                                             |
| [HW05 Q7](problems/ps05/07-square-not-uniformly-continuous/problem.tex)  | Failure of uniform continuity of x^2 on the whole real line                              | [§5.4 Uniform continuity](sections/analysis-i/05-continuity/04-uniform-continuity.tex), Exercises on uniform continuity, after the common-delta definition and its negation in the Heine–Cantor proof                                                                                                                         | [44](problems/ps05/07-square-not-uniformly-continuous/solution.tex)  | `ps05:square-not-uniformly-continuous`  | Included; solution complete; approved                                                                                             |
| [HW05 Q8](problems/ps05/08-lipschitz-continuity/problem.tex)             | Lipschitz continuity and an algebraic estimate for 1/(1+x^2)                             | [§5.4 Uniform continuity](sections/analysis-i/05-continuity/04-uniform-continuity.tex), Exercises on uniform continuity, after its definition and elementary inequalities, without requiring differentiation                                                                                                                  | [45](problems/ps05/08-lipschitz-continuity/solution.tex)             | `ps05:lipschitz-continuity`             | Included; solution complete; approved                                                                                             |
| [HW05 Q9](problems/ps05/09-pointwise-not-uniform/problem.tex) | Pointwise convergence without uniform convergence on [0,1] | [§8.3 Uniform convergence](sections/analysis-i/08-sequences-and-series-of-functions/03-uniform-convergence.tex), in the section opening after the moving-input example | [85](problems/ps05/09-pointwise-not-uniform/solution.tex) | `ps05:pointwise-not-uniform` | Included; solution complete; approved |
| [HW05 Q10](problems/ps05/10-coercive-minimum/problem.tex)                | Existence and attainment of a finite infimum under a coercive lower bound                | [§5.2 Maximum (extreme value theorem)](sections/analysis-i/05-continuity/02-extreme-value-theorem.tex), after attainment of extrema, with infima, Bolzano–Weierstrass, and sequential continuity available                                                                                                                    | [40](problems/ps05/10-coercive-minimum/solution.tex)                 | `ps05:coercive-minimum`                 | Included; solution complete; approved                                                                                             |
| [HW06 Q1](problems/ps06/01-exponential-continuity/problem.tex) | Absolute/uniform exponential-series convergence and exp/log continuity | [§8.4 Power series](sections/analysis-i/08-sequences-and-series-of-functions/04-power-series.tex), Uniform convergence of the exponential series, after the M-test, Cauchy product, and exp/log construction | [92](problems/ps06/01-exponential-continuity/solution.tex) | `ps06:exponential-continuity` | Included; awaiting solution |
| [HW06 Q2](problems/ps06/02-arbitrary-base-exponential/problem.tex)       | Exponential range, positive-base powers, monotonicity                                    | [§5.5 The exponential and logarithm](sections/analysis-i/05-continuity/05-exponential-and-logarithm.tex), after the real-power construction                                                                                                                                                                                   | [46](problems/ps06/02-arbitrary-base-exponential/solution.tex)       | `ps06:arbitrary-base-exponential`       | Included; awaiting solution                                                                                                       |
| [HW06 Q3](problems/ps06/03-exponential-dominates-powers/problem.tex)     | Exponential decay against positive powers                                                | [§5.5 The exponential and logarithm](sections/analysis-i/05-continuity/05-exponential-and-logarithm.tex), Exponential and logarithmic limits, after positive-base powers and scaling laws                                                                                                                                            | [49](problems/ps06/03-exponential-dominates-powers/solution.tex)     | `ps06:exponential-dominates-powers`     | Included; awaiting solution                                                                                                       |
| [HW06 Q4](problems/ps06/04-exponential-scaling/problem.tex)              | Integer, rational, and real exponential scaling                                          | [§5.5 The exponential and logarithm](sections/analysis-i/05-continuity/05-exponential-and-logarithm.tex), after Q2 and the proved addition law, retained as a given in the exercise                                                                                                                                                  | [47](problems/ps06/04-exponential-scaling/solution.tex)              | `ps06:exponential-scaling`              | Included; awaiting solution                                                                                                       |
| [HW06 Q5](problems/ps06/05-logarithm-power-law/problem.tex)              | Logarithm of a positive real power                                                       | [§5.5 The exponential and logarithm](sections/analysis-i/05-continuity/05-exponential-and-logarithm.tex), immediately after Q4 with a linked reference to part (iii)                                                                                                                                                                 | [48](problems/ps06/05-logarithm-power-law/solution.tex)              | `ps06:logarithm-power-law`              | Included; awaiting solution                                                                                                       |
| [HW06 Q6](problems/ps06/06-logarithmic-boundary-limit/problem.tex)       | One-sided logarithmic boundary limit                                                     | [§5.5 The exponential and logarithm](sections/analysis-i/05-continuity/05-exponential-and-logarithm.tex), after exponential decay and logarithm laws                                                                                                                                                                                 | [50](problems/ps06/06-logarithmic-boundary-limit/solution.tex)       | `ps06:logarithmic-boundary-limit`       | Included; awaiting solution                                                                                                       |
| [HW06 Q7](problems/ps06/07-moving-peaks/problem.tex)                     | Pointwise convergence and nonuniform moving peaks                                        | [§8.3 Uniform convergence](sections/analysis-i/08-sequences-and-series-of-functions/03-uniform-convergence.tex), A further moving-input example, before properties of uniform limits, using the results of Q2 and Q3 in §5.5 | [86](problems/ps06/07-moving-peaks/solution.tex)                     | `ps06:moving-peaks`                     | Included; awaiting solution                                                                                                       |
| [HW06 Q8](problems/ps06/08-equicontinuous-boundedness/problem.tex) | Equicontinuity and propagation of a pointwise bound | [§8.3 Uniform convergence](sections/analysis-i/08-sequences-and-series-of-functions/03-uniform-convergence.tex), Equicontinuity, after the comparison of norms and the shared-modulus proof | [90](problems/ps06/08-equicontinuous-boundedness/solution.tex) | `ps06:equicontinuous-boundedness` | Included; awaiting solution |
| [HW06 Q9](problems/ps06/09-uniform-algebra/problem.tex)                  | Products and sums of uniformly convergent continuous functions                           | [§8.3 Uniform convergence](sections/analysis-i/08-sequences-and-series-of-functions/03-uniform-convergence.tex), Properties of uniform limits, after uniform-limit continuity and before the normed-space treatment | [87](problems/ps06/09-uniform-algebra/solution.tex)                  | `ps06:uniform-algebra`                  | Included; awaiting solution                                                                                                       |
| [HW06 Q10](problems/ps06/10-composed-power-series/problem.tex) | Radius under rational substitution and continuity | [§8.4 Power series](sections/analysis-i/08-sequences-and-series-of-functions/04-power-series.tex), after radius examples, endpoints, and HW04 Q7 | [94](problems/ps06/10-composed-power-series/solution.tex) | `ps06:composed-power-series` | Included; awaiting solution |
| [HW07 Q1](problems/ps07/01-contractive-fixed-point/problem.tex)          | Bounded derivative, Lipschitz estimate, contraction iteration, uniqueness                | [§6.3 Mean value theorems](sections/analysis-i/06-differentiation-and-applications/03-mean-value-theorems.tex), after derivative signs, with geometric tails and Cauchy completeness recalled                                                                                                                                 | [54](problems/ps07/01-contractive-fixed-point/solution.tex)          | `ps07:contractive-fixed-point`          | Included; author's solution supplied in chat, 2026-11-06; complete; approved; expanded tail restored                              |
| [HW07 Q2](problems/ps07/02-one-sided-derivatives/problem.tex)            | Continuity and unequal one-sided derivatives                                             | [§6.1 Differentiation](sections/analysis-i/06-differentiation-and-applications/01-differentiation.tex), Left and right derivatives, after the numbered definition and corner example, using the exponential limits from §5.5                                                                                    | [51](problems/ps07/02-one-sided-derivatives/solution.tex)            | `ps07:one-sided-derivatives`            | Included; author's solution supplied in chat, 2026-11-06; complete; approved                                                      |
| [HW07 Q3](problems/ps07/03-polynomial-rolle/problem.tex)                 | Polynomial primitive and Rolle's theorem                                                 | [§6.3 Mean value theorems](sections/analysis-i/06-differentiation-and-applications/03-mean-value-theorems.tex), immediately after Rolle's proof                                                                                                                                                                               | [53](problems/ps07/03-polynomial-rolle/solution.tex)                 | `ps07:polynomial-rolle`                 | Included; author's solution supplied in chat, 2026-11-06; complete; approved                                                      |
| [HW07 Q4](problems/ps07/04-symmetric-differences/problem.tex)            | Symmetric first and second differences                                                   | [§6.6 L'Hôpital's rules](sections/analysis-i/06-differentiation-and-applications/06-lhopital-rules.tex), exercises after the zero-quotient rule, higher derivatives, and Taylor                                                                                                                                               | [62](problems/ps07/04-symmetric-differences/solution.tex)            | `ps07:symmetric-differences`            | Included; author's solution supplied in chat, 2026-11-06; complete; approved                                                      |
| [HW07 Q5](problems/ps07/05-rational-maximum/problem.tex)                 | Sharp rational-function bound and equality case                                          | [§6.3 Mean value theorems](sections/analysis-i/06-differentiation-and-applications/03-mean-value-theorems.tex), after monotonicity and the contraction exercise                                                                                                                                                               | [55](problems/ps07/05-rational-maximum/solution.tex)                 | `ps07:rational-maximum`                 | Included; author's solution supplied in chat, 2026-11-06; complete; approved                                                      |
| [HW07 Q6](problems/ps07/06-decreasing-euler-approximants/problem.tex)    | Decreasing exponential approximants and limit                                            | [§6.6 L'Hôpital's rules](sections/analysis-i/06-differentiation-and-applications/06-lhopital-rules.tex), after the logarithmic calculation of the limit of the increasing approximants                                                         | [61](problems/ps07/06-decreasing-euler-approximants/solution.tex)    | `ps07:decreasing-euler-approximants`    | Included; author's monotonicity proof supplied in chat, 2026-11-06; complete with logarithmic limit added; approved               |
| [HW07 Q7](problems/ps07/07-trigonometric-logarithmic-limits/problem.tex) | Trigonometric and logarithmic zero-quotient limits                                       | [§6.6 L'Hôpital's rules](sections/analysis-i/06-differentiation-and-applications/06-lhopital-rules.tex), after symmetric differences and elementary derivatives                                                                                                                                                               | [63](problems/ps07/07-trigonometric-logarithmic-limits/solution.tex) | `ps07:trigonometric-logarithmic-limits` | Included; author's solution supplied in chat, 2026-11-06; complete; approved; second quotient needs a nonzero parameter           |
| [HW07 Q8](problems/ps07/08-power-sequence-limits/problem.tex)            | Limits of varying-base powers via logarithms                                             | [§6.6 L'Hôpital's rules](sections/analysis-i/06-differentiation-and-applications/06-lhopital-rules.tex), after the general logarithmic power-limit method and its exponential-approximant example, with a self-check immediately after the statement                                                                          | [64](problems/ps07/08-power-sequence-limits/solution.tex)            | `ps07:power-sequence-limits`            | Included; author's solution supplied in chat, 2026-11-06; complete; approved                                                      |
| [HW07 Q9](problems/ps07/09-self-power-derivative/problem.tex)            | Logarithmic differentiation of x^x                                                       | [§6.2 Inverse function theorem](sections/analysis-i/06-differentiation-and-applications/02-inverse-function-theorem.tex), after real-power derivatives and chain rule                                                                                                                                                                           | [52](problems/ps07/09-self-power-derivative/solution.tex)            | `ps07:self-power-derivative`            | Included; author's solution supplied in chat, 2026-11-06; complete; approved; faithful transcription without mathematical changes |
| [HW07 Q10](problems/ps07/10-self-power-limit/problem.tex)                | Boundary limit of x^x                                                                    | [§6.6 L'Hôpital's rules](sections/analysis-i/06-differentiation-and-applications/06-lhopital-rules.tex), after varying-base logarithmic limits                                                                                                                                                                                | [65](problems/ps07/10-self-power-limit/solution.tex)                 | `ps07:self-power-limit`                 | Included; author's solution supplied in chat, 2026-11-06; complete; approved                                                      |
| [HW08 Q1](problems/ps08/01-trigonometric-series/problem.tex) | Trigonometric Taylor series and Euler's formula | [§8.4 Power series](sections/analysis-i/08-sequences-and-series-of-functions/04-analytic-functions.tex) | [97](problems/ps08/01-trigonometric-series/solution.tex) | `ps08:trigonometric-series` | Included; existing standalone solution reused; approval unrecorded |
| [HW08 Q2](problems/ps08/02-logarithmic-series/problem.tex) | Logarithmic Taylor series and remainder | [§6.4 Taylor's theorem](sections/analysis-i/06-differentiation-and-applications/04-taylor-theorem.tex) | [57](problems/ps08/02-logarithmic-series/solution.tex) | `ps08:logarithmic-series` | Included; existing standalone solution reused; approval unrecorded |
| [HW08 Q3](problems/ps08/03-vanishing-derivatives/problem.tex) | Vanishing derivatives and Taylor's theorem | [§6.4 Taylor's theorem](sections/analysis-i/06-differentiation-and-applications/04-taylor-theorem.tex) | [56](problems/ps08/03-vanishing-derivatives/solution.tex) | `ps08:vanishing-derivatives` | Included; existing standalone solution reused; approval unrecorded |
| [HW08 Q4](problems/ps08/04-jensen/problem.tex) | Jensen's inequality | [§6.5 Convex functions](sections/analysis-i/06-differentiation-and-applications/05-convex-functions.tex) | [58](problems/ps08/04-jensen/solution.tex) | `ps08:jensen` | Included; existing standalone solution reused; approval unrecorded |
| [HW08 Q5](problems/ps08/05-young/problem.tex) | Young's inequality | [§6.5 Convex functions](sections/analysis-i/06-differentiation-and-applications/05-convex-functions.tex) | [59](problems/ps08/05-young/solution.tex) | `ps08:young` | Included; existing standalone solution reused; approval unrecorded |
| [HW08 Q6](problems/ps08/06-am-gm/problem.tex) | Arithmetic–geometric mean inequality | [§6.5 Convex functions](sections/analysis-i/06-differentiation-and-applications/05-convex-functions.tex) | [60](problems/ps08/06-am-gm/solution.tex) | `ps08:am-gm` | Included; existing standalone solution reused; approval unrecorded |
| [HW08 Q7](problems/ps08/07-bernstein-reciprocal/problem.tex) | Bernstein polynomial approximation of a reciprocal | [§8.5 Uniform polynomial approximation](sections/analysis-i/08-sequences-and-series-of-functions/05-polynomial-approximation.tex) | [98](problems/ps08/07-bernstein-reciprocal/solution.tex) | `ps08:bernstein-reciprocal` | Included; existing standalone solution reused; approval unrecorded |
| [HW08 Q8](problems/ps08/08-bernstein-quadratic/problem.tex) | Bernstein approximation of a quadratic | [§8.5 Uniform polynomial approximation](sections/analysis-i/08-sequences-and-series-of-functions/05-polynomial-approximation.tex) | [99](problems/ps08/08-bernstein-quadratic/solution.tex) | `ps08:bernstein-quadratic` | Included; existing standalone solution reused; approval unrecorded |
| [HW09 Q1](problems/ps09/01-integral-order/problem.tex) | Order preservation of the integral | [§7.4 Riemann sums](sections/analysis-i/07-riemann-integration/04-riemann-sums.tex) | [69](problems/ps09/01-integral-order/solution.tex) | `ps09:integral-order` | Included; awaiting solution |
| [HW09 Q2](problems/ps09/02-positive-integrals/problem.tex) | Positivity of integrals | [§7.4 Riemann sums](sections/analysis-i/07-riemann-integration/04-riemann-sums.tex) | [70](problems/ps09/02-positive-integrals/solution.tex) | `ps09:positive-integrals` | Included; awaiting solution |
| [HW09 Q3](problems/ps09/03-quadratic-riemann-sum/problem.tex) | Evaluate a quadratic integral by Riemann sums | [§7.4 Riemann sums](sections/analysis-i/07-riemann-integration/04-riemann-sums.tex) | [66](problems/ps09/03-quadratic-riemann-sum/solution.tex) | `ps09:quadratic-riemann-sum` | Included; awaiting solution |
| [HW09 Q4](problems/ps09/04-quadratic-average/problem.tex) | Integral average of a quadratic | [§7.4 Riemann sums](sections/analysis-i/07-riemann-integration/04-riemann-sums.tex) | [67](problems/ps09/04-quadratic-average/solution.tex) | `ps09:quadratic-average` | Included; awaiting solution |
| [HW09 Q5](problems/ps09/05-sampled-integral-limit/problem.tex) | Limits of sampled functions via integration | [§7.4 Riemann sums](sections/analysis-i/07-riemann-integration/04-riemann-sums.tex) | [68](problems/ps09/05-sampled-integral-limit/solution.tex) | `ps09:sampled-integral-limit` | Included; awaiting solution |
| [HW09 Q6](problems/ps09/06-variable-endpoint-limits/problem.tex) | Limits of integrals with variable endpoints | [§7.5 Fundamental theorem of calculus](sections/analysis-i/07-riemann-integration/05-fundamental-theorem-of-calculus.tex) | [71](problems/ps09/06-variable-endpoint-limits/solution.tex) | `ps09:variable-endpoint-limits` | Included; awaiting solution |
| [HW09 Q7](problems/ps09/07-uniform-limit-integral/problem.tex) | Uniform limits and integration | [§8.3 Uniform convergence and integration](sections/analysis-i/08-sequences-and-series-of-functions/03-uniform-convergence-and-integration.tex), after the integral estimate | [91](problems/ps09/07-uniform-limit-integral/solution.tex) | `ps09:uniform-limit-integral` | Included; awaiting solution |
| [HW09 Q8](problems/ps09/08-integrating-power-series/problem.tex) | Integration of power series | [§8.4 Power series](sections/analysis-i/08-sequences-and-series-of-functions/04-termwise-power-series.tex) | [95](problems/ps09/08-integrating-power-series/solution.tex) | `ps09:integrating-power-series` | Included; awaiting solution |
| [HW10 Q1](problems/ps10/01-discontinuous-antiderivative/problem.tex) | Integrated function with a jump | [§7.5 Fundamental theorem of calculus](sections/analysis-i/07-riemann-integration/05-fundamental-theorem-of-calculus.tex) | [72](problems/ps10/01-discontinuous-antiderivative/solution.tex) | `ps10:discontinuous-antiderivative` | Included; awaiting solution |
| [HW10 Q2](problems/ps10/02-integrated-step-function/problem.tex) | Integration and differentiability of a step-function integral | [§7.5 Fundamental theorem of calculus](sections/analysis-i/07-riemann-integration/05-fundamental-theorem-of-calculus.tex) | [73](problems/ps10/02-integrated-step-function/solution.tex) | `ps10:integrated-step-function` | Included; awaiting solution |
| [HW10 Q3](problems/ps10/03-trigonometric-substitution/problem.tex) | Integrals by trigonometric substitution | [§7.5 Substitution](sections/analysis-i/07-riemann-integration/05-fundamental-theorem-of-calculus.tex) | [77](problems/ps10/03-trigonometric-substitution/solution.tex) | `ps10:trigonometric-substitution` | Included; awaiting solution |
| [HW10 Q4](problems/ps10/04-variable-limit-differentiation/problem.tex) | Differentiation with variable integration limits | [§7.5 Fundamental theorem of calculus](sections/analysis-i/07-riemann-integration/05-fundamental-theorem-of-calculus.tex) | [74](problems/ps10/04-variable-limit-differentiation/solution.tex) | `ps10:variable-limit-differentiation` | Included; awaiting solution |
| [HW10 Q5](problems/ps10/05-integral-equations/problem.tex) | Integral equations | [§7.5 Fundamental theorem of calculus](sections/analysis-i/07-riemann-integration/05-fundamental-theorem-of-calculus.tex) | [75](problems/ps10/05-integral-equations/solution.tex) | `ps10:integral-equations` | Included; awaiting solution |
| [HW10 Q6](problems/ps10/06-sine-substitution/problem.tex) | Integral identity by sine substitution | [§7.5 Substitution](sections/analysis-i/07-riemann-integration/05-fundamental-theorem-of-calculus.tex) | [78](problems/ps10/06-sine-substitution/solution.tex) | `ps10:sine-substitution` | Included; awaiting solution |
| [HW10 Q7](problems/ps10/07-boundary-integration-by-parts/problem.tex) | Integration by parts with boundary conditions | [§7.5 Integration by parts](sections/analysis-i/07-riemann-integration/05-fundamental-theorem-of-calculus.tex) | [76](problems/ps10/07-boundary-integration-by-parts/solution.tex) | `ps10:boundary-integration-by-parts` | Included; awaiting solution |
| [HW10 Q8](problems/ps10/08-exponential-oscillatory-integral/problem.tex) | Improper oscillatory integral | [§7.6 Improper integrals](sections/analysis-i/07-riemann-integration/06-improper-integrals.tex) | [81](problems/ps10/08-exponential-oscillatory-integral/solution.tex) | `ps10:exponential-oscillatory-integral` | Included; awaiting solution |
| [HW11 Q1](problems/ps11/01-reciprocal-substitution/problem.tex) | Reciprocal substitution in improper integrals | [§7.6 Improper integrals](sections/analysis-i/07-riemann-integration/06-improper-integrals.tex) | [79](problems/ps11/01-reciprocal-substitution/solution.tex) | `ps11:reciprocal-substitution` | Included; awaiting solution |
| [HW11 Q2](problems/ps11/02-improper-power-integral/problem.tex) | Convergence of a power integral | [§7.6 Improper integrals](sections/analysis-i/07-riemann-integration/06-improper-integrals.tex) | [80](problems/ps11/02-improper-power-integral/solution.tex) | `ps11:improper-power-integral` | Included; awaiting solution |
| [HW11 Q3](problems/ps11/03-gaussian-tail/problem.tex) | Gaussian tail estimate | [§7.6 Improper integrals](sections/analysis-i/07-riemann-integration/06-improper-integrals.tex) | [83](problems/ps11/03-gaussian-tail/solution.tex) | `ps11:gaussian-tail` | Included; awaiting solution |
| [HW11 Q4](problems/ps11/04-cubic-oscillatory-integral/problem.tex) | Convergence of a cubic-phase integral | [§7.6 Improper integrals](sections/analysis-i/07-riemann-integration/06-improper-integrals.tex) | [82](problems/ps11/04-cubic-oscillatory-integral/solution.tex) | `ps11:cubic-oscillatory-integral` | Included; awaiting solution |
| [HW11 Q5](problems/ps11/05-euler-constant-estimate/problem.tex) | Euler's constant and logarithmic estimates | [§7.6 Euler's constant](sections/analysis-i/07-riemann-integration/06-euler-constant.tex) | [84](problems/ps11/05-euler-constant-estimate/solution.tex) | `ps11:euler-constant-estimate` | Included; awaiting solution |
| [HW11 Q6](problems/ps11/06-trigonometric-completeness/problem.tex) | Trigonometric completeness via uniform approximation | [§9.1 Fourier series](sections/analysis-i/09-fourier-analysis/01-fourier-series.tex) | [100](problems/ps11/06-trigonometric-completeness/solution.tex) | `ps11:trigonometric-completeness` | Included; awaiting solution |
| [HW12 Q1](problems/ps12/01-riemann-lebesgue-lemma/problem.tex) | Riemann–Lebesgue lemma | [§9.2 Convergence of Fourier series](sections/analysis-i/09-fourier-analysis/02-convergence-of-fourier-series.tex) | [101](problems/ps12/01-riemann-lebesgue-lemma/solution.tex) | `ps12:riemann-lebesgue-lemma` | Included; awaiting solution |
| [HW12 Q2](problems/ps12/02-square-wave/problem.tex) | Square-wave Fourier series and Parseval's identity | [§9.2 Convergence of Fourier series](sections/analysis-i/09-fourier-analysis/02-convergence-of-fourier-series.tex) | [102](problems/ps12/02-square-wave/solution.tex) | `ps12:square-wave` | Included; awaiting solution |
| [HW12 Q3](problems/ps12/03-rectified-sine/problem.tex) | Fourier series of a half-wave rectified sine | [§9.2 Convergence of Fourier series](sections/analysis-i/09-fourier-analysis/02-convergence-of-fourier-series.tex) | [103](problems/ps12/03-rectified-sine/solution.tex) | `ps12:rectified-sine` | Included; awaiting solution |
| [HW12 Q4](problems/ps12/04-discrete-metric/problem.tex) | Verification of the discrete metric | [§2.1 Metric spaces](sections/analysis-i/02-metric-spaces-and-topology/01-metric-spaces.tex) | [24](problems/ps12/04-discrete-metric/solution.tex) | `ps12:discrete-metric` | Included; awaiting solution |
| [HW12 Q5](problems/ps12/05-fourier-series-quadratic/problem.tex) | Fourier series of a quadratic and Parseval identity | [§9.2 Convergence of Fourier series](sections/analysis-i/09-fourier-analysis/02-convergence-of-fourier-series.tex) | [104](problems/ps12/05-fourier-series-quadratic/solution.tex) | `ps12:fourier-series-quadratic` | Included; awaiting solution |
| [HW12 Q6](problems/ps12/06-power-series-operations/problem.tex) | Termwise operations on power series | [§8.4 Power series](sections/analysis-i/08-sequences-and-series-of-functions/04-termwise-power-series.tex) | [96](problems/ps12/06-power-series-operations/solution.tex) | `ps12:power-series-operations` | Included; awaiting solution |
| [HW12 Q7](problems/ps12/07-open-preimages/problem.tex) | Continuity and preimages of open sets | [§5.1 Continuity](sections/analysis-i/05-continuity/01-continuity.tex) | [38](problems/ps12/07-open-preimages/solution.tex) | `ps12:open-preimages` | Included; awaiting solution |
| [HW13 Q1](problems/ps13/01-discrete-topology/problem.tex) | Open sets, connectedness and continuity in a discrete space | [§5.1 Continuity](sections/analysis-i/05-continuity/01-continuity.tex) | [39](problems/ps13/01-discrete-topology/solution.tex) | `ps13:discrete-topology` | Included; awaiting solution |
| [HW13 Q2](problems/ps13/02-bounded-metric/problem.tex) | Construction of a bounded metric | [§2.1 Metric spaces](sections/analysis-i/02-metric-spaces-and-topology/01-metric-spaces.tex) | [25](problems/ps13/02-bounded-metric/solution.tex) | `ps13:bounded-metric` | Included; awaiting solution |
| [HW13 Q3](problems/ps13/03-equivalent-metrics/problem.tex) | Topologically equivalent metrics | [§2.2 Open, closed and compact sets](sections/analysis-i/02-metric-spaces-and-topology/02-open-closed-and-compact-sets.tex) | [26](problems/ps13/03-equivalent-metrics/solution.tex) | `ps13:equivalent-metrics` | Included; awaiting solution |
| [HW13 Q4](problems/ps13/04-equivalent-p-norms/problem.tex) | Equivalence of finite-dimensional p-norms | [§8.3 Comparing norms and notions of convergence](sections/analysis-i/08-sequences-and-series-of-functions/03-normed-space-examples.tex), after the comparison of norms | [88](problems/ps13/04-equivalent-p-norms/solution.tex) | `ps13:equivalent-p-norms` | Included; awaiting solution |
| [HW13 Q5](problems/ps13/05-minkowski-sums/problem.tex) | Minkowski inequality for finite sums | [§8.3 Comparing norms and notions of convergence](sections/analysis-i/08-sequences-and-series-of-functions/03-normed-space-examples.tex), after integral Minkowski and the comparison of norms | [89](problems/ps13/05-minkowski-sums/solution.tex) | `ps13:minkowski-sums` | Included; awaiting solution |

Placement follows the material assessed and the available prerequisites.
HW02 Q3 follows the floor function, rational density, and relative closure.
HW02 Q4 follows the Archimedean property used to choose its indices.
The Newton and Fibonacci exercises now follow positive-root existence and
the limit laws; Newton also follows monotone convergence. HW02 Q5 uses the
factorial-series definition of e, so its solution needs no Taylor theorem.
The Taylor-remainder identification with exp(1) is retained as a later
application in [§6.4 Taylor's theorem](sections/analysis-i/06-differentiation-and-applications/04-taylor-theorem.tex).
HW01 Q6 and Q7 follow the comparison of number systems in §1.12. Q6
retains its requested proof using CH in the appendix. The main text proves
the same equality without CH.

Homework 03 was transcribed from the two-page assignment
`HW3 Intro to Math Analysis I (1).pdf` (MA-GY-6213, due October 2, 2026).
Q2 follows the root theorem needed to identify its cubic boundary. The
source's `B` membership typo is corrected to subset notation in part (a),
and Q4 explicitly interprets increasing as nondecreasing. Q3 assumes the
usual elementary sine values. Q5 follows a proved geometric-sum estimate;
its surrounding text distinguishes
small total covering length from metric incompleteness. The Week 3 topic
summary is source metadata rather than an additional exercise. The assignment
PDF supplied no solutions. The author's proof for Homework 03 Q1 is preserved,
and Questions 2–8 now have complete shared solutions in the same plain-English
style, with TikZ diagrams where they clarify the reasoning.

Homework 04 was transcribed from the two-page assignment
`HW4 Intro to Math Analysis I.pdf` (MA-GY-6213, due October 9, 2026).
Page 1 contains Q1--Q5, with roman subparts in Q5; page 2 contains
Q6--Q8, with roman subparts in Q6. All mathematical conditions and hints
are retained. In particular, Q4 allows any positive real shift, Q7 allows
every integer exponent, and Q8 includes zero inputs. Q6's classroom
introduction is recast as mathematical prose, with the original wording
kept in a source comment. The Week 4 topic summary remains internal metadata.
The assignment supplied no solutions. The author has now supplied solutions
to all eight questions, and the earlier audited edits are approved. The factorisation,
squeeze arguments, and alternating-tail pairings in Q1--Q3 are
preserved, with eventual bounds, root parentheses, and parity endpoints
made explicit. Q4--Q8 retain the author's rationalisation, comparison,
divergence, root-test, and square-expansion arguments. New explanations in
Q1 and Q7 from the 4 November editorial pass remain pending. The earlier
approved working retains its normal text colour in both outputs.
Appendix order is Q1, Q2, Q8, Q3, Q4, Q5, Q6, Q7,
matching the book, while the standalone handout preserves Q1--Q8.

Homework 05 was transcribed from `MA-GY-6213-hw5.pdf`
(MA-GY-6213, due October 16, 2026). Page 1 contains Q1--Q6; page 2
contains Q7--Q10, with parts (a)--(b) in Q8--Q10. Preserve the fixed-point
application and n=1 request, nonclosed intervals in Q2, the definition-based
proof requests in Q5--Q6, the Lipschitz estimate, the sequence's endpoint
values, and the full coercivity hint. The source PDF supplied no solutions.
All ten shared solutions and their supporting diagrams are complete, and
their earlier revisions are approved. Q2 preserves the author's finite-chain
method with the approved corrections. The 4 November editorial refinements
in Q2 and Q8 remain pending at their changed spans. Earlier approved working
retains its normal text colour in both the handout and appendix.
The handout keeps Q1--Q10 in that order. The relative book and appendix
order is Q6, Q4, Q5, Q10, Q1, Q3, Q2, Q7, Q8, Q9. The existing
HW04 Q7 remains in §8.4 after the HW06 additions described below.

The assignment's Week 5 summary confirms coverage in §§5.1--5.4,
§8.1, and §8.3. Explicit left/right continuity and monotone-function
definitions, plus the decreasing-inverse case, are pending clarifications.
The manuscript proves approximation by continuous piecewise linear
functions, a more specific form of the summary's “piecewise continuous”
wording. Week numbers remain internal metadata. The photos in `images/HW05/`
still belong to HW04 Q4--Q8; they do not supply this assignment's solutions.

Homework 06 was reconstructed from the two-page `MA-GY-6213-hw6 (2).pdf`
(MA-GY-6213, due October 30, 2026). Page 1 supplies Q1--Q4, with Roman
subparts in Q1 and Q4; page 2 supplies Q5--Q10, with Roman subparts in
Q7--Q9. Preserve every hint, positive-base and endpoint condition, and the
references to Q4(iii) and Q2/Q3, using linked exercise identities in the
book. Q9(i)'s C[a,b] context is explicit in the preceding normed-space treatment;
without bounded continuous-function hypotheses, its product assertion
would not hold in that generality. The source supplies no solutions.
The handout retains Q1--Q10. Book and appendix order is Q2, Q4, Q5, Q3,
Q6, Q7, Q9, Q8, Q1, then HW04 Q7 and Q10. All ten HW06 solution
files say Awaiting solution. The folder LEC06 contains differentiation
pages headed Lecture 7. The initial import therefore supplied only minimal
function-series prerequisites. The author's subsequent explicit request
authorises pending editorial completion of every HW06 background topic;
see the [topic coverage audit](sections/analysis-i/08-sequences-and-series-of-functions/README.md#homework-06-topic-coverage).
The missing source pages have not been represented as transcribed material.

The two pages of `MA-GY-6213-hw6 (4).pdf` were compared visually with these
shared statements on 4 November 2026. All ten mathematical questions match
the earlier source, so their identities, placements, and solutions remain
unchanged. The current `LEC06/IMG_9411`--`IMG_9418` are new photographs of
the differentiation pages previously imported as `IMG_9350`--`IMG_9357`.
They do not supply the missing uniform-series source.

Homework 07 was reconstructed from the two-page `MA-GY-6213-hw7 (1).pdf`
(due November 6, 2026). Page 1 supplies Q1--Q4 and all their Roman subparts.
Page 2 supplies Q5--Q10. The author supplied solutions to Q2--Q10 in chat
on 6 November 2026 and approved all pending HW07 edits, including diagrams
and domain clarifications, the same day. The author subsequently supplied
Q1's three-part solution, retaining the mean-value argument, explicit
contraction steps, full geometric-tail calculation, and uniqueness
contradiction. All repairs and its illustrative diagram are now approved.
The author's expanded tail is restored before sigma notation, with a note
on truncating the list for short tails.
Q6's supplied proof stops after
monotonicity, so its requested limit is completed using the same logarithmic
method. Q8 applies L'Hôpital to real-variable extensions before restricting
to integers. Q10 consistently approaches zero from the positive domain.
Book and appendix order is Q2, Q9, Q3, Q1, Q5, Q6, Q4, Q7, Q8, Q10.
The handout retains Q1--Q10. Source statements remain faithful, with approved
margin clarifications for Q6's unspecified domain and Q10's positive-domain
limit. Q7's nonzero parameter requirement appears in the body, so this
essential qualification stays with its question in both document layouts.
Q6 follows the logarithmic limit calculation in §6.6 and recalls
monotonicity from §6.3. Q4 follows Taylor and L'Hôpital so both approaches and
its original hint are available. The source's mistaken Week 6 topic heading
is internal metadata only.

Problem Sets 8--13 were reconstructed from the supplied two-page MA-GY-6213
assignments, stored locally in `images/supplied/`. All question conditions,
subparts, hints and cross-references are retained, with source page and
question numbers recorded in each shared statement.

| Assignment PDF | Original date | Source coverage |
| --- | --- | --- |
| `MA-GY-6213-hw8 (2).pdf` | Due November 13, 2026 | Page 1 Q1--Q4; page 2 Q5--Q8. Week 9. |
| `MA-GY-6213-hw9 (2).pdf` | Due November 20, 2026 | Page 1 Q1--Q4; page 2 Q5--Q8. Week 10. |
| `MA-GY-6213-hw10 (2).pdf` | Due November 30, 2026 | Page 1 Q1--Q3; page 2 Q4--Q8. Week 11. |
| `MA-GY-6213-hw11 (2).pdf` | Due December 4, 2026 | Page 1 Q1--Q3; page 2 Q4--Q6. Week 12. |
| `MA-GY-6213-hw12 (1).pdf` | Due December 11, 2026 | Page 1 Q1--Q3 (Q3 continues on page 2); page 2 Q4--Q7. Week 13. |
| `MA-GY-6213-hw13.pdf` | Assigned December 9, 2026, for practice and interest only | Page 1 Q1--Q2; page 2 Q3--Q5. Week 14. |

The source week summaries are recorded by the assignment dates above.
Homework 08 also recommends G. Pólya and G. Szegő, *Problems and Theorems
in Analysis I* (Springer-Verlag, 1983). Homework 11 closes with a
Thanksgiving greeting. The course-calendar material remains in the sources.

Set 8 reuses the proofs from its standalone solutions article, with keys
aligned to the shared exercise labels. Q1 presents its two numbered series
as separate equations so the print and web editions resolve both links.
Its logarithm exercise follows
Taylor's theorem and its Bernstein exercises follow the binomial-moment
identities. Set 9 places termwise integration after the uniform-limit
theorem, with later power-series operations following that example.
Sets 10 and 11 follow the fundamental theorem of calculus, substitution,
integration by parts, improper-integral tests and the Euler constant.
Set 11 Q5 also draws on Set 8's logarithmic series. Set 12 Q3 explicitly
extends the specified function periodically and retains the given
convergence assumption. Q5 uses the integration estimate proved from
mean-square convergence.
For Set 13, the discrete-space question follows continuity and open
preimages, and the bounded-metric and norm questions follow their
respective definitions. Set 12's plotting requests remain part of the
exercise statements. Sets 9--13 have no supplied solutions.

Keep a row for each problem supplied for the book, including deferred ones.
Use **Included**, **Not yet included**, or **Deferred**; record a reason and
planned location when deferring a question. Update this map whenever a
question is added, moved, removed from the book, or relabelled, and whenever
a chapter or section changes its location. An `Included` row must correspond
to exactly one main-text input of `problem.tex` and one appendix pair of
`problem.tex` (inside `restatedproblem`) followed by `solution.tex`. Keep
the appendix inputs and the order column synchronized with the main text,
and check the links in both directions. Beyond this appendix restatement,
cross-reference an exercise when it is relevant again instead of repeating it.

Let problems flow naturally in handouts and the solutions appendix. Do not
insert forced page breaks between problems; adjust local spacing and figure
placement when needed. Keep handout-specific layout in the handout entry
files. Inside a shared solution, wrap a handout-only layout hint in
`\handoutonly{...}` so it does not affect the book.
Start new handouts from `problems/template.tex`, preserving its TeXShop engine
directives and path setup for both supported working directories. Use
`\problemset{N}` to set the title and local problem numbering. In shared
text use `\autoref{ex:psNN:topic}` for individual exercise references.

## Build the notes

Use a LaTeX installation with pdfLaTeX, Tufte-LaTeX, hyperref, aliascnt,
caption, marginfix, needspace, biblatex, Biber, xurl, latexmk, and
makeindex, plus Make, Python 3 and Poppler’s `pdftoppm`. The project has
been built with TeX Live 2025.

Run in `books/maths-analysis/`.

```sh
make book
```

The book is written to `build/main.pdf`. Bibliography and index passes are
managed by the build.

| Command                | Purpose                                                                                                    |
| ---------------------- | ---------------------------------------------------------------------------------------------------------- |
| `make` or `make book`  | Build the book.                                                                                            |
| `make formula-sheet`   | Build the standalone formula sheet into `build/formula-sheet.pdf`.                                         |
| `make problem SET=ps02` | Build Problem Set 2 at `build/problems/ps02.pdf`. The default is Set 1. |
| `make problems`        | Build each `problems/ps*.tex` into `build/problems/`.                                                      |
| `make check` | Build the book, standalone formula sheet and every problem set from both the book directory and `problems/`. |
| `make check-texshop` | Build every problem set from `problems/`, matching TeXShop's working directory. |
| `make watch`           | Rebuild the book when sources change; stop with Ctrl-C.                                                    |
| `make watch-problems` | Watch Problem Set 1. Use `SET=ps02` for Set 2. |
| `make clean`           | Remove generated PDFs and auxiliary build files.                                                           |

To build a single problem set, run `make problem SET=ps02` and open
`build/problems/ps02.pdf` in your PDF viewer. For continuous rebuilding, run
`make watch-problems SET=ps02`. The watcher rebuilds when the handout or its
included sources change. Both commands use the filename without `.tex` for
`SET`. The older `HW` selector still works. New `problems/psNN.tex` files work with these
commands automatically and are included by `make problems`. Stop either
watcher with Ctrl-C. The watch commands do not launch a PDF viewer automatically.

In TeXShop, open `problems/psNN.tex` and press **Cmd-T** to compile that
problem set. You can also typeset a nested `problem.tex` or `solution.tex`.
Its root directive selects the corresponding handout. TeXShop writes the
PDF beside the source. See the
[TeXShop setup guide](CUSTOMISATION.md#texshop-problem-set-previews).

`make check` runs both problem set build modes automatically. The book-directory
builds write to `build/problems/`; the TeXShop checks run inside `problems/`
and write PDFs and auxiliary files there. Their caches are separate, so a
successful root build cannot mask a broken subdirectory build. A failure in
either mode fails the check. `make clean` removes output from both locations.

For Overleaf, upload the contents of `books/maths-analysis/` as the project,
select `main.tex`, and use pdfLaTeX. Run Make commands from the book directory;
standalone problem sets also support compilation from `problems/`.

## Published PDFs

Each change to the rendered manuscript on `main` publishes a new Analysis
edition. For example, tag `maths-analysis-v1` contains
`introduction-to-mathematical-analysis-v1.pdf`. [Mathematical Analysis releases](https://github.com/lbxa/xyzmaths/releases?q=tag%3Amaths-analysis-v)

## Local customisation

See [CUSTOMISATION.md](CUSTOMISATION.md) for TeXShop and LaTeX Workshop setup.
Share portable team settings in the XYZ Maths workspace. Keep machine-specific
tool paths and personal preferences in your editor's User `settings.json`,
outside the repository.

## Contributing

Explanations, proof corrections, examples, diagrams, and proofreading are
welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for editing conventions,
validation, and pull request guidance. Add your name and optional contribution
details to the [acknowledgements](sections/front-matter/acknowledgements.tex).

## License and attribution

Except where otherwise indicated, the book's original text and illustrations,
including their editable sources, are licensed under
[Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](https://creativecommons.org/licenses/by-nc-nd/4.0/).
The full license is included in [LICENSE-CC-BY-NC-ND-4.0.txt](LICENSE-CC-BY-NC-ND-4.0.txt).
You may copy and share the material for noncommercial purposes with appropriate
credit and a license link. Commercial use and distribution of modified versions
require separate permission unless otherwise permitted by law. Private
adaptations are permitted under the license; distributing them is not.

This change does not revoke permissions already granted for any material
previously distributed under CC BY 4.0. See the
[Creative Commons guidance on changing licenses](https://creativecommons.org/faq/#what-if-i-change-my-mind-about-using-a-cc-license).

Build scripts, typesetting infrastructure, and retained Tufte-LaTeX template
and specimen material remain under the [Apache License, Version 2.0](LICENSE).
Other credited third-party material retains its stated terms. See
[third-party notices](THIRD_PARTY_NOTICES.md) for source credits, exceptions,
and modifications made for these notes.

## Historical context and portraits

The [history inventory](docs/history-inventory.md) records the sources and
editorial decisions behind historical notes. It also preserves the original
survey of 103 formal statements. The margins give readers room to explore
the problems that led to a result, try a numerical example or see how a
method works in another field. A reader can skip them without losing a
step of a proof.

The book includes 27 compact portrait reproductions with caption citations.
The [portrait ledger](figures/portraits/README.md) records acquisition hashes,
the separate CC BY-SA 4.0 reproduction licence, institutional image sources,
and original-object provenance that still needs verification. No contemporary
likeness is asserted for ancient or medieval figures without evidence.

References use the shared alphabetic AMS style from [styles/](styles/README.md),
with Biber-generated author/year labels and an author/year/title-ordered
bibliography. Publication details and links use structured BibLaTeX metadata.

## Changelog

### 2026-12-22

- Rebuild the two-page formula sheet around the exam scope of Problem
  Sets 1–12. Put the first step beside each formula and give an example
  from the handouts. Keep Problem Set 13 in the book for later study.
- State Stone–Weierstrass on compact metric spaces in §8.7 and
  derive the complex case with conjugation. Apply the real theorem
  to the circle in §9.1 to prove trigonometric density.
- Shorten the arguments for Cantor–Bernstein, the bounded metric and
  the squeeze theorem. Keep the calculus proof of the metric inequality
  as a second method.
- Combine repeated estimates in the proofs on series, continuity,
  integration, function norms and Fourier coefficients. Retain the
  choices of bounds and indices needed to check the estimates.
- Shorten twelve worked solutions. In Set 4 Q3 the unpaired term of
  an alternating tail may be zero. Use nonnegativity in both bounds.

### 2026-12-21

- Expand §1.12 around Lucas's three pages on number systems. Include the
  fraction grid, the interval tests and a comparison of cardinality,
  closure and completeness. Keep the original section anchor and the
  exercise order.
- Give algebraic and transcendental numbers separate introductions in
  §1.12 before comparing the sets. Move the counting proof and Set 1
  Q6–7 with them, retaining the exercise keys and appendix order.
- Keep all nine chapter numbers and revise section order with the author's
  approval. Follow the rational approximations in Chapter 1 through the
  completeness argument. Move tail limits to §3.4, the Basel problem to
  §4.2 and the Jacobian example to §6.2.
- Construct exponentials, logarithms and real powers in §5.5 after numerical
  series and continuous inverses. Derive the inverse derivative before the
  mean value and Taylor applications. Use the integral inequalities only
  after Riemann sums and the fundamental theorem supply their hypotheses.
- Give improper integrals and uniform polynomial approximation their own
  sections in §§7.6 and 8.7. Extend the zeta series to complex arguments in
  §8.6. Build Fourier approximation from projections and mean-square error.
- Synchronise the 104 exercise locations, appendix pairs, formula sheet,
  notation and history links. Preserve problem set numbering and the
  original order in each handout.

### 2026-12-18

- Align all 104 numbered exercise keys, their solutions and related labels
  with the `psNN` handout names. Redirect earlier web bookmarks to the new
  anchors.
- Add 51 optional margin notes across the nine Analysis I chapters.
  Pair historical accounts with the mathematics they illuminate and
  use short experiments to make abstract distinctions tangible. Record
  the [sources and scope of the notes](docs/history-inventory.md#december-margin-notes)
  and mark the additions for review.
- Add 26 explanatory diagrams and redraw nine in Chapters 2 and 4–9.
  Use the same scales for comparable quantities so readers can measure
  changes in a partition, a norm or an approximation. Keep diagrams in
  editable TikZ and use the same figures in print and on the web.
- Include all 42 questions from Problem Sets 8--13 in topic order and
  Appendix C. Build six independent handouts in assignment order. Reuse
  the eight existing Set 8 solutions and mark the other 34 as awaiting
  solution. Keep the source page records and update the placement map.
- Import the 72 photographs from Lectures 9–13. Complete the reserved
  integration and Fourier chapters and extend continuity, topology,
  approximation, power series and norms at their existing syllabus locations.
  Preserve the supplied proof strategies and diagrams, mark editorial
  repairs for review and record omitted proofs and repeated topics in the
  chapter source records.

### 2026-12-17

- Use the part number alone on dividers and in the contents. Keep
  the stable part labels for links and show the manuscript's chapter
  numbers in the web and print contents.

### 2026-12-16

- Use [problem sets and exercises](../../AGENTS.md#problem-sets-and-exercises)
  so readers can work independently of the course calendar. Keep the original
  order in each set, use exercise numbers in the chapters and appendix, and
  retain the original headers and due dates in the source records.

### 2026-12-12

- Keep the `maths-analysis` address and release tags for *Mathematical Analysis*.
  The PDF filename follows the printed title, so the reader must also recognise
  `introduction-to-mathematical-analysis-vN.pdf` for earlier editions.
- Follow the [shared title page and preview rules](../linear-algebra/README.md#2026-12-12)
  when regenerating this book or publishing a new edition.

### 2026-12-02

- Follow the [shared math-spacing convention](../../AGENTS.md#shared-book-conventions)
  so named functions such as `\exp` retain their usual spacing.
- Use (i), (ii), (iii), … for exercise subquestions throughout the book,
  solutions, web edition, and handouts so a reference identifies the same
  part in every edition. [Shared book conventions](../../AGENTS.md#shared-book-conventions)

### 2026-11-20

- Keep the syllabus, notation, bibliography, and editorial approvals in this
  book so the shared XYZ Maths authoring workflows follow the progression of
  Analysis I and II. [Analysis guide](AGENTS.md)
- Publish each changed Analysis manuscript as its own `maths-analysis-vN`
  GitHub release. When the SHA-256 checksum of `latexmk`’s tracked inputs
  (including Biber’s bibliography) changes, compare both PDFs with the same
  toolchain and timestamp to distinguish a corrected hyperlink from a
  nonprinting TeX edit.
  [Release policy](../../docs/book-tooling.md#published-pdfs)

### 2026-11-06

- The author approved all remaining pending book content. Remove current
  review wrappers and use approved historical helpers throughout, retaining
  explicit omissions and awaiting-solution notices. Preserve expanded terms
  before compact notation because the concrete pattern builds clarity.
- Import the author's HW07 Q1 solution, completing all ten shared solutions.
  Preserve the MVT argument, contraction calculations, geometric-tail bound,
  completeness step, and uniqueness contradiction. Mark focused repairs
  pending, including continuity as a consequence of differentiability,
  the constant used in each part, the other input/index orderings, and a
  short-tail-safe expansion. Add an alternating contraction diagram to show
  that shrinking steps can change direction. Earlier approvals remain intact.
- Add explicit shifted-index finite and infinite geometric sums to the
  shared formula sheet, including the factored form, endpoint conditions,
  and the reminder to factor out the first power. Retain the two-page
  standalone layout.
- Add the author's finite geometric-tail formula beside the formula sheet's
  sequence Cauchy criterion. Retain the existing general finite and infinite
  geometric sums and the two-sided, one-sheet standalone layout.
- The author approved all pending content in §§6.1, 6.2, and 6.5. Restore
  normal text colour for their exposition, results, proofs, diagram captions,
  and historical margin material without changing the mathematics. Shared
  history helpers now accept a starred form for approved items, retaining
  the existing pending default everywhere else.
- The author approved all pending HW07 edits. Remove review wrappers from
  Q2--Q10 solutions, their three diagram captions, and the associated domain
  clarifications. Preserve mathematical content, exercise identities, and
  Q1's awaiting-solution status. Unrelated chapter additions retain their
  existing review status.
- Import the author's HW07 Q2--Q10 solutions from chat into the existing
  shared files. Retain their squeeze arguments, polynomial primitive,
  L'Hôpital calculations, derivative sign chains, and logarithmic strategy.
  Mark focused hypothesis and domain repairs pending, complete Q6's omitted
  limit, and add three TikZ margin diagrams. Preserve Q1's awaiting status,
  all ten HW06 notices, exercise identities, and appendix order.
- Add the project-specific
  [problem set solutions skill](../../.agents/skills/problem-set-solutions-to-book/SKILL.md).
  Supplied proofs remain the author's work. Preserve their strategy and voice,
  repair mathematical gaps locally, and mark amendments at the changed spans.
  A materially different proof needs separate review rather than silent
  substitution. Route authored solutions from the assignment, lecture, and
  editor skills to this workflow.

### 2026-11-05

- Explain logarithms as order-preserving transformations of positive functions
  in §6.2, before the exponential-approximants example. Add a proof and a
  full-width comparison of increasing, decreasing, peaked, and valley-shaped
  functions with their logarithms. The author approved this section,
  diagram caption, and the corresponding approximants introduction.
- Explain the logarithmic method for variable-power limits in §6.5, using
  continuity to recover the power limit from a finite limit of the exponent.
  Keep the conditions explicit and link the general method to the existing
  example and HW07 Q8 self-check. Preserve all shared exercise identities,
  placements, and awaiting-solution status.
- Promote the left and right derivative definitions to a dedicated subsection
  and numbered definition in §6.1, with separate displayed limits and index
  entries. Preserve the corner example and HW07 Q2 placement, and mark the
  replacement pending review.

### 2026-11-04

- Review the included book with the editor skill. Remove unrelated topology,
  integration, and notation specimens, add a mathematical introduction and
  notation reference, clarify proof mechanisms and prerequisites, and
  standardise prose and automatic references. Preserve syllabus and exercise
  order. Record scope, corrections, and remaining author decisions in the
  [editorial review](docs/editorial-review.md). Revised passages remain pending.
- Remove the empty List of Tables after removing its three specimen entries.
  The List of Theorems continues after the List of Figures. Remove the unused
  Tufte documentation helpers and eleven unreferenced specimen PDFs, retaining
  the framework attribution and licences.
- Convert and inspect all 17 current LEC06/LEC07 pages. Reconcile the repeated
  differentiation material and add the new Taylor, convexity, analytic-function,
  and Bernstein-approximation content within the existing syllabus order.
  Add three source-native TikZ illustrations and cited historical context.
- Compare the new HW06 PDF without duplicating existing questions. Import
  all ten HW07 statements and pending solution files, with a portable handout,
  topic-based main-text placement, and complete appendix restatements.
  The map now records 62 questions. New editorial mathematics remains pending.

### 2026-10-30

- Publish the main book as a versioned PDF through GitHub Actions whenever
  changes land on `main`. Derive the PDF filename from the book title and
  retain each version in GitHub Releases and as a workflow artifact.
- Complete the HW06 topic coverage with pending theory in Chapters 4, 6,
  and 8, as expressly authorised after the source import. Preserve the
  syllabus order, all 52 exercise identities, appendix order, and the
  formula sheet's Homework 01--04 scope. The
  [coverage audit](sections/analysis-i/08-sequences-and-series-of-functions/README.md#homework-06-topic-coverage)
  distinguishes definitions, proved results, and stated differentiation rules.
- Present the mathematical text as a self-contained book, without in-text
  references to unpublished lectures or handwritten class notes, because
  readers outside the class cannot consult them. Credit Professor Yisong
  Yang of NYU Courant in the acknowledgements; retain original wording and
  provenance internally, explicit assumptions and proof omissions in the
  exposition, and citations to retrievable published sources. Apply this
  rule to margin notes and shared homework statements as well as chapters.
- Import the eight LEC06 photographs into Chapter 6 before adding HW06.
  Preserve their actual Lecture 7 heading only as internal provenance,
  the six syllabus sections, supplied proof status, and pending corrections;
  do not reconstruct an absent preceding lecture from the homework summary.
- Add all ten HW06 questions once as shared statements with awaiting-solution
  files, a portable handout, and complete appendix restatements. Keep source
  Roman subparts and linked hints; place function-sequence questions in §8.3
  and exponential/power-series questions in §8.6, with the deliberate Q7
  forward dependency explained. The map now records 52 exercise identities.
- Enable extended URL wrapping for long historical-source permalinks and
  remove the specimen's stale link to the replaced class-option paragraph.
  Preserve the shared citation style and actual hyperlink targets.

### 2026-10-28

- Treat historical context as part of learning mathematics: brief margin
  notes should explain the original problem, chronology, peers or
  predecessors, and fields influenced so readers understand the circumstances
  of a result's creation. Cite primary evidence for attribution and portrait
  sources, distinguishing documented provenance from later reproduction;
  anecdotes and eponyms alone do not establish discovery.
- Append all 42 exercise solution links in italic text at the ends of the
  exercises in the main body. Remove their former margin positioning code;
  retain link suppression in handouts and appendix restatements, with the
  rationale recorded in the [appendix changelog](sections/appendices/README.md#changelog).
- Merge the new citation style from `main`, retaining historical annotations
  and the larger portrait layout. Use the shared alphabetic AMS/Biber setup
  and structured source metadata in both the book and handouts.
- Enlarge single historical portraits to the full margin width and paired
  portraits to 49% each with a 2% gap, retaining native proportions without
  small height caps so readers can recognise the faces beside the names.
  Keep specimen table captions and sample prose in the main column so they
  cannot overlap the enlarged portraits.

- Use the alphabetic AMS variant, with author/year labels such as `[Can83]`
  and `[Rod20]`, following the author's [reference paper](https://mntruell.com/math.pdf).
  The purpose is to identify sources while reading, so preserve this label
  choice when changing bibliography packages or entry typography.
- Match that paper's entry typography with author initials, upright article
  and webpage titles, italic journal and book titles, and
  `volume(issue):pages, year` details, refining the initial typography below.
  Keep label generation, repeated author names, comma-separated citation
  groups, and DOI/URL formatting in the [shared style](styles/README.md),
  using stable keys and structured metadata so the book and handouts stay
  consistent without manually typed labels or publication details.

### 2026-10-27

- Inventory named mathematics and add historical margin context throughout
  Analysis I. Add 27 credited portrait reproductions and their source/rights
  ledger, retaining pending-review status and existing exercise placements.
  Historical references use the shared citation style after the main merge.

- Use CC BY-NC-ND 4.0 for the book's original text and illustrations to permit credited noncommercial sharing while restricting commercial use and distribution of adaptations. Replace the license text, copyright notice, and official badge together; retain Apache and other third-party terms and any permissions already granted under earlier CC BY 4.0 releases.
- Use the alphabetic AMS style throughout the book and handouts, with abbreviated author/year citation labels such as `[Can83]` and `[Rod20]` and references ordered alphabetically by author, year, and title. Follow the label convention in the author's [reference paper](https://mntruell.com/math.pdf) so citations identify their sources by name. Bundle the BibLaTeX style sources and license so Biber builds also work in standalone and subdirectory workflows; keep journal volumes bold and place years before issue numbers and pages.
- Expand the shared formula sheet for the Homework 01--04 exam topics, with reusable proof patterns rather than copied solutions. Record all 32 questions in the appendix coverage audit; keep additions pending and preserve book topic order in the shared topic files.
- Provide `formula-sheet.tex` as a standalone entry that inputs the same source as the appendix. Include it in `make check` and cleanup so separate compilation stays usable without maintaining duplicate formulas.
- Keep topic order consistent between the main text and its summaries, recaps, and reference appendices. Organise the formula sheet as finite-sum background, sequences in Chapter 3 order, and infinite series; group new material with its topic instead of appending it in editing order. Preserve the syllabus framework and explicit prerequisite recalls.

### 2026-10-26

- Keep final answers and proof conclusions unboxed in the book and homework
  handouts. Shared display and proof-ending styles already identify the result;
  extra outlines add unnecessary emphasis and disrupt the book's restrained
  typography. The rule is recorded in [AGENTS.md](AGENTS.md#editorial-principles).
- Initially license the book's original text and illustrations under CC BY 4.0 and
  display the official, unmodified CC BY badge with a license link on the
  copyright page. Preserve Apache 2.0 for the typesetting infrastructure and
  retained Tufte material, and retain other third-party terms rather than
  implying that the book's license replaces them. The current license policy
  is recorded in the 2026-10-27 entry above.
- Reserve a blank, unnumbered Introduction in the front matter before Analysis I for
  the author's broad perspective on analysis and common tools and techniques
  to know before beginning the course material. Keep About these notes and
  Introduction as separate chapter headings within
  `sections/front-matter/introduction.tex`, and leave the Introduction content
  for the author to write.
- Order the front matter as title, copyright, contents and reference lists,
  Acknowledgements, About these notes, and Introduction. Keep Introduction
  immediately before Analysis I so the mathematical orientation leads
  directly into the course material, with both introduction headings in
  `sections/front-matter/introduction.tex`.

### 2026-10-21

- Anchor book solution links to the final exercise-heading baseline using saved text and margin-column positions. Keep their collision handling in the shared margin scheduler, and decide short-page breaks before the exercise begins so its link cannot land on the preceding page. Position records settle through the normal repeated LaTeX passes; handouts and appendix restatements still suppress solution links.
- Keep competing figure captions away from exercise-heading links by placing the root-sequence plot after its exercises and the paired-subsequence diagram beside the proof's convergence display. Preserve the shared 12pt margin gap, 6pt bottom reserve, and Tufte float-height handling.

### 2026-10-16

- The author approved all Homework 05 solutions for submission. Remove their
  review wrappers, including Q2's inline corrections and all figure captions,
  while preserving the approved proofs and diagrams. Mark all ten placement
  rows approved and rebuild the handout in both working directories and the book.
- Complete Homework 05 Q1 and Q3--Q10 at the author's request, with explicit
  intermediate steps and six TikZ margin figures. Use the intermediate value
  theorem for fixed points and odd-degree roots, rational approximation for
  additive functions, direct continuity definitions, an algebraic Lipschitz
  estimate, moving peaks for nonuniform convergence, and a bounded minimising
  sequence for coercivity. Mark the new solutions pending review; retain Q2
  and its existing review status. Preserve all placements and stable keys.
- Audit Homework 05 Q2 while retaining the author's chaining argument.
  Fix one anchor in the domain, construct a uniformly short chain for arbitrary
  inputs, correct the cancellation and strict bounds, and define a global
  constant. Make reciprocal unboundedness explicit; mark only changed spans
  and added justifications pending review.
- Add the author's requested margin visuals to the Homework 05 Q2 draft
  solution: a finite chain of small input steps and the reciprocal curve near
  its excluded endpoint. Keep captions and body references pending review.
- Make `make check` build every discovered homework from both working
  directories, using separate caches. Add `make check-texshop` for focused
  subdirectory checks and include those generated files in `make clean`.
- Carry the tested TeXShop setup into `problems/template.tex` and record its
  requirements in `AGENTS.md`. Require root and subdirectory builds for new
  handouts and path changes, and keep nested fragments rooted at their own
  homework entry rather than the book.
- Make all standalone homework files work from both the repository root and
  `problems/`, so TeXShop can find the shared preamble, nested inputs, figures,
  and bibliography. Select its `pdflatexmk` engine for complete builds and
  retain nested root directives pointing to the corresponding homework.
  Document the setup in [CUSTOMISATION.md](CUSTOMISATION.md#texshop-problem-set-previews).

### 2026-10-15

- Import all ten Homework 05 questions from the supplied two-page PDF as
  shared statements, complete appendix restatements, and `problems/ps05.tex`.
  Place nine after their Chapter 5 prerequisites and Q9 after uniform
  convergence in §8.3; update all 42 map rows and appendix ordering.
  Retain all source hints and subparts, and mark each missing solution
  as awaiting solution. Verify the topic list against the new notes and
  mark small one-sided-continuity and monotonicity clarifications pending.
- Restore Tufte's standard height handling for ordinary and full-width
  figures. Remove the earlier caption-height override, which pushed main
  text below margin captions. Retain stacking for dedicated margin figures.
- Convert all 13 HEIC images in `images/LEC05` with `scripts/jpeg.sh` and
  transcribe their mathematical content into the existing Chapter 5 sections
  and §§8.1 and 8.3. The separate whiteboard photo completes the source's
  uniform-continuity proof. Preserve the lecturer's section order and all
  homework placements.
- Add ten TikZ margin figures and replace the unrelated specimens throughout
  the affected chapters. Retain reserved syllabus headings without inventing
  material for the missing topics. Keep source transcriptions in normal text
  and mark substantive corrections, proof completions, and supporting
  explanations with the shared pending-review component.
- Record continuity and approximation decisions in the new
  [Chapter 5 changelog](sections/analysis-i/05-continuity/README.md#changelog)
  and function-limit decisions in the
  [Chapter 8 changelog](sections/analysis-i/08-sequences-and-series-of-functions/README.md#changelog).

### 2026-10-09

- Record the author's approval of all Homework 04 edits, including
  Q4--Q8 supplied in `images/HW05/`, and remove all review wrappers in
  the shared solutions. Retain the approved content in normal text colour
  in both the handout and appendix.
- Transcribe the author's solutions to Homework 04 Q4--Q8 from the ten
  HEIC photos in `images/HW05/`, converted to JPEG with `scripts/jpeg.sh`.
  Match their statements to the existing exercise identities, retaining
  placement and appendix order. Mark only substantive corrections and
  additions with the shared pending-review component. Compare finite
  partial sums on the appropriate tails, choose strict liminf thresholds,
  and handle every integer exponent and both power-series endpoints.
  Reuse the convergence-band figure for the author's geometric recall.
- Queue margin notes and complete margin figures with `marginfix` in the
  shared preamble, maintaining a 12pt separation and 6pt bottom reserve.
  Treat offsets as preferred positions and measure side captions' full height
  so stacked charts cannot overlap or run off the page as pagination changes.
  Move excess content intact to the next page; use main-text or full-width
  figures when a single chart and caption cannot fit one margin readably.
- Audit the author's Homework 04 Q1--Q3 solutions while retaining their
  approaches. Establish the eventual polynomial bounds before taking
  limits, keep parentheses around the full base of an n-th root, and
  account for both finite-tail parities in the alternating-series proof.
  Mark only corrections and additions as drafts using the shared review
  component, and record their review status in the placement map. Preserve
  unchanged author text in its normal colour so each pending edit is visible.
- Keep the all-pairs Cauchy condition `m,n >= N` and explain its
  equivalence to `m > n >= N` through symmetry and the zero diagonal.
  Ordered indices make the series tail sum natural; they do not impose
  a stronger condition or restrict the comparison to consecutive terms.
- Import all eight Homework 04 questions as shared statements, a standalone
  handout, and complete appendix restatements with pending solution notices.
  Place Q1--Q2 and Q8 in Chapter 3, Q3--Q6 in Chapter 4, and Q7 in §8.6
  after the tools needed for their full statements, including endpoint tests.
  Preserve original question and roman subpart numbering in the handout;
  update the map and appendix to follow book exercise order.
- Add an automatically generated List of Theorems after the List of Tables,
  using the same front-matter heading and entry style on a new page.
  Entries use the numbered theorem blocks' optional titles, current numbers,
  and page links, so keep theorem titles descriptive rather than maintaining
  a separate catalogue by hand.
- Standardise additions awaiting author review with the `pendingreview`
  environment and inline `\pendingreviewtext` command in `macros.tex`.
  Use muted slate blue (`#486581`) to distinguish pending passages calmly
  from accepted text; remove the wrapper only after author approval, as
  described in [the style guide](AGENTS.md#style--contribution-conventions).
- Give AM–GM a numbered proposition and its sequence application a
  corresponding worked example, using the shared environments to separate
  the general result from its use.
- Present lecture questions and tasks as worked examples with mathematical
  titles and the shared `example` environment, so the manuscript explains
  the mathematics without classroom-prompt headings. Keep the original
  prompts in source comments and preserve the separate homework exercise
  system; use established tools to supply the example's reasoning.
- Keep the rendered manuscript independent of the semester schedule.
  Week numbers, lecture dates or numbers, import batches, and coverage
  progress are internal provenance, retained in README records, filenames,
  and TeX comments; reader-facing text follows mathematical topics and
  chapter or section references so the book remains useful across semesters.
  Keep assumptions and omitted-proof notices explicit. The corresponding
  style rule is in [AGENTS.md](AGENTS.md#editorial-principles).
- Import all visible material from the 17 Week 4 lecture photos, retaining
  the syllabus chapter and section titles and order. Develop sequence
  examples in Chapter 3, series and convergence tests in Chapter 4, and
  power-series examples in §8.6. Keep Chapter 1's proofs and homework
  placements, using cross-references and short recalls for prerequisites.
- Add six TikZ figures for convergence bands, squeeze bounds, root
  sequences, harmonic blocks, geometric upper bounds, and power-series
  endpoints. Use actual sequence terms where plotted, physical markers,
  and the shared thin diagram styles.
- Correct the lecture's geometric-limit slip, series-tail indices, and
  geometric bounds in the ratio and root tests. The chosen bound must lie
  above the limsup and below 1. Distinguish the endpoint cases for
  `x^n/n^s` and the two different exponents in `(1+1/n)^n` and
  `(1+1/n)^(1/n)`.
- Retain AM–GM and Euler's evaluation as stated results where proofs were
  not supplied. The logical review adds proofs identifying the binomial
  limit with the factorial-series `e` and establishing a power-series
  radius from comparison and a supremum; these use only earlier tools.
  Make the separate real-exponent assumptions explicit. Present the
  limit-law bounds and alternating
  series as worked examples, with classroom prompts kept in source comments.
  No continuity definition is visible in
  the supplied pages, and part of the final photo is obscured.

### 2026-10-05

- Add a portrait Formula sheet appendix with two columns for sequences and series, explicit hypotheses, and elementary summation identities. Place it after the solutions to preserve existing appendix references and homework ordering. Its compact layout is local to the sheet, with room to add later course topics.

### 2026-10-03

- Connect upper and lower limits in §1.9 to sequence limit points before HW03 Q3. Explain how increasing indices select actual terms, illustrate nested tail bounds, and prove that their limiting endpoints are the extreme subsequence limits. Explain why one convergent subsequence describes only selected terms, while a bounded sequence with a single limit point converges as a whole. Keep the distinction between an interval bounding all limit points and the set of limit points itself visible.
- Keep ordinary diagram strokes at the shared thin weight described in [the TikZ style guide](AGENTS.md#tikz-diagram-design). Extra drawing styles can override the inherited width, so check their resolved settings to prevent new geometric figures from looking heavier than the surrounding diagrams.
- Use the `caption` package in the shared preamble for bold figure and table labels followed by a full stop. Preserve Tufte's margin font and alignment, and place hyperlink targets at the captions because Tufte assembles them in separate margin boxes.
- Clear the pending list-end state after the full-width chapter title in `preamble.tex`. With the current LaTeX kernel, that state can overwrite the chapter's paragraph hook and make the first section after introductory prose lose its normal spacing; preserve the existing `titlesec` spacing rather than adding manual gaps to chapter files.
- Use `\autoref` for numbered object references throughout the book and handouts, with full capitalised names, parenthesised equation numbers, and `§` for sections. Centralise the convention in `macros.tex` to avoid inconsistent manual prefixes; alias counters distinguish the kinds of mathematical results without changing their shared numbering.
- Load `hyperref` late in both document classes, followed by the shared `caption` setup, preserving the contents and margin styling. Prepare PDF author metadata from the unexpanded author, and supply a plain-text optional author when possible, because Tufte's pre-expanded formatting can fail during metadata conversion.
- Keep the lecturer's syllabus chapters and sections, including their titles and order, as the book's organising framework. Improve the arrangement of explanations, proofs, examples, and exercises within that framework rather than replacing it with a new outline.
- Introduce the tools an argument needs before its substantial use, and place homework only after the student has the tools to solve it. Early motivation may name a later result, but its proof and assessed applications must follow the prerequisites.

The [Chapter 1 changelog](sections/analysis-i/01-sets-and-foundations/README.md#changelog)
records the revised sequence for the first three weeks.
The [Chapter 6 changelog](sections/analysis-i/06-differentiation-and-applications/README.md#changelog)
records the later placement of the retained Taylor application.
