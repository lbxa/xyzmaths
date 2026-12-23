---
title: "Sequences and series of functions"
group: "Part I"
order: 13
part: "Part I"
chapter: 8
page: "181"
outline: [{"id": "sec:analysis-i:sequences-of-functions", "title": "8.1 Sequences of functions", "level": 2}, {"id": "sec:analysis-i:series-of-functions", "title": "8.2 Series of functions", "level": 2}, {"id": "sec:analysis-i:uniform-convergence", "title": "8.3 Uniform convergence", "level": 2}, {"id": "a-further-moving-input-example", "title": "A further moving-input example", "level": 3}, {"id": "properties-of-uniform-limits", "title": "Properties of uniform limits", "level": 3}, {"id": "uniform-convergence-and-arithmetic-operations", "title": "Uniform convergence and arithmetic operations", "level": 4}, {"id": "the-normed-space-cab", "title": "The normed space C[a,b]", "level": 3}, {"id": "comparing-norms-and-notions-of-convergence", "title": "Comparing norms and notions of convergence", "level": 3}, {"id": "norms-on-finite-dimensional-spaces", "title": "Norms on finite-dimensional spaces", "level": 4}, {"id": "integral-norms-of-continuous-functions", "title": "Integral norms of continuous functions", "level": 4}, {"id": "comparison-of-norms", "title": "Comparison of norms", "level": 4}, {"id": "equicontinuity", "title": "Equicontinuity", "level": 3}, {"id": "sec:analysis-i:uniform-convergence-and-integration", "title": "Uniform convergence and integration", "level": 3}, {"id": "sec:analysis-i:cauchy-criterion-for-uniform-convergence", "title": "Cauchy criterion for uniform convergence", "level": 3}, {"id": "the-criterion-for-a-series", "title": "The criterion for a series", "level": 4}, {"id": "the-weierstrass-majorant-test", "title": "The Weierstrass majorant test", "level": 4}, {"id": "sec:analysis-i:power-series", "title": "8.4 Power series", "level": 2}, {"id": "computing-the-radius-and-controlling-interior-intervals", "title": "Computing the radius and controlling interior intervals", "level": 3}, {"id": "uniform-convergence-of-the-exponential-series", "title": "Uniform convergence of the exponential series", "level": 3}, {"id": "algebraic-and-transcendental-functions", "title": "Algebraic and transcendental functions", "level": 3}, {"id": "the-geometric-power-series", "title": "The geometric power series", "level": 3}, {"id": "a-family-with-different-endpoints", "title": "A family with different endpoints", "level": 3}, {"id": "sec:analysis-i:termwise-power-series", "title": "Differentiating and integrating a power series", "level": 3}, {"id": "sec:analysis-i:analytic-functions", "title": "Analytic functions and the multiplicity of a zero", "level": 3}, {"id": "sec:analysis-i:complex-zeta", "title": "The zeta series for complex exponents", "level": 3}, {"id": "sec:analysis-i:polynomial-approximation", "title": "8.5 Uniform polynomial approximation", "level": 2}, {"id": "the-binomial-moments", "title": "The binomial moments", "level": 3}, {"id": "sec:analysis-i:algebras-of-functions", "title": "Algebras of continuous functions", "level": 3}]
---

# Chapter 8. Sequences and series of functions {id="ch:analysis-i:sequences-and-series-of-functions"}

:span[In [§ 5.5](/notes/maths-analysis/analysis-i/continuity/#sec:analysis-i:exponential-and-logarithm) we built the exponential function from a sequence of polynomials. Its first few approximations are]{class="pending-review"}

$$
\begin{aligned}
E_0(x)&=1,\\
E_1(x)&=1+x,\\
E_2(x)&=1+x+\frac{x^2}{2!},\\
E_3(x)&=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}.
\end{aligned}
$$

:span[At each fixed $x$, we know that $E_n(x)\to e^x$. Each polynomial is easy to differentiate and integrate. Can we recover the derivative or the integral of the exponential by passing to the limit in these calculations?]{class="pending-review"}

Suppose a sequence of functions $(f_n)$ converges to $f$ on $[a,b]$. If $f_n\in C[a,b]$ for every $n$, must $f\in C[a,b]$? When can we interchange limits, so that $\lim_{n\to\infty}\lim_{x\to x_0} f_n(x)
=\lim_{x\to x_0}\lim_{n\to\infty} f_n(x)$? Can we differentiate the limit, obtaining $(\lim_{n\to\infty} f_n)'=\lim_{n\to\infty} f_n'$? Can we integrate the limit, obtaining $\int_a^b f(x)\,dx
=\lim_{n\to\infty}\int_a^b f_n(x)\,dx$?

:span[The continuity question has a simple counterexample.]{class="pending-review"} Consider the polynomials $f_n(x)=x^n$ on $[0,1]$. For each fixed $x<1$, the powers $x^n$ tend to zero, while $1^n=1$ for every $n$. Thus the pointwise limit is

$$
f(x)=\lim_{n\to\infty}x^n=
  \begin{cases}
    0,&0\le x<1,\\
    1,&x=1.
  \end{cases}
$$

Every function $f_n$ is continuous, yet the limiting function is discontinuous at $1$, as shown in [Figure 8.1](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:analysis-i:truncated-powers).

::::figure{id="fig:analysis-i:truncated-powers"}

[![The graphs of x^n for n=1,2,4,8,16 from left to right, and their pointwise limit on \[0,1\].](/notes/maths-analysis/figures/truncated-powers.svg){.tikz-diagram}](/notes/maths-analysis/figures/truncated-powers.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.1. The graphs of $x^n$ for $n=1,2,4,8,16$ from left to right, and their pointwise limit on $[0,1]$.

:::

::::

Pointwise convergence alone cannot guarantee that continuity survives the limit. This motivates the stronger notion of uniform convergence, which will guarantee the continuity of the limit in [§ 8.3](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#sec:analysis-i:uniform-convergence).

For series of functions, the convergence conditions form the hierarchy in [Figure 8.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:convergence-pyramid). Each higher tier implies those below it. :span[Begin at the base and follow the partial sums. We shall see in [§ 8.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#sec:analysis-i:power-series) why the exponential series on $[0,1]$ reaches the highest tier, normal convergence.]{class="pending-review"}

::::figure{id="fig:functions:convergence-pyramid"}

[![Convergence conditions for \\sum\_\{n=0\}^\{\\infty\}f\_n(x) on D=\[0,1\]. In each tail criterion, N\\to\\infty.](/notes/maths-analysis/figures/convergence-pyramid.svg){.tikz-diagram}](/notes/maths-analysis/figures/convergence-pyramid.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.2. Convergence conditions for $\sum_{n=0}^{\infty}f_n(x)$ on $D=[0,1]$. In each tail criterion, $N\to\infty$.

:::

::::

## 8.1 Sequences of functions {id="sec:analysis-i:sequences-of-functions"}

Let $f_n:D\to\mathbb{R}$ be a function for each $n\in\mathbb{N}$. For a fixed $x\in D$, the values $f_n(x)$ form a sequence of real numbers. Its limit may depend on the input $x$. :span[Applied to the partial sums of a function series, the pointwise condition gives the convergence tier outlined in [Figure 8.3](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:pyramid-sequences).]{class="pending-review"}

:::::div{class="margin-figure"}

::::figure{id="fig:functions:pyramid-sequences"}

[![ Pointwise convergence in the hierarchy of Figure 8.2.](/notes/maths-analysis/figures/convergence-pyramid-sequences.svg){.tikz-diagram}](/notes/maths-analysis/figures/convergence-pyramid-sequences.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.3. :span[Pointwise convergence in the hierarchy of [Figure 8.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:convergence-pyramid).]{class="pending-review"}

:::

::::

:::::

:::div{id="thm:analysis-i:pointwise-convergence" class="result definition"}

**Definition 8.1.1 (Pointwise convergence).** The sequence $(f_n)$ converges *pointwise* to $f:D\to\mathbb{R}$ if $f_n(x)\to f(x)$ for every $x\in D$. Equivalently,

$$
\begin{gathered}
      \forall x\in D\quad\forall\varepsilon>0\quad\exists N\in\mathbb{N}\\
      \forall n\ge N\quad |f_n(x)-f(x)|<\varepsilon.
    \end{gathered}
$$

Here $N$ may depend on both $\varepsilon$ and $x$.

:::

:::div{id="ex:analysis-i:truncated-powers" class="result example"}

**Example 8.1.2 (A discontinuous limit of continuous functions).** On $[0,\infty)$, define

$$
f_n(x)=
    \begin{cases}
      x^n,&0\le x\le1,\\
      1,&x>1.
    \end{cases}
$$

Every $f_n$ is continuous. At a fixed $0\le x<1$, the geometric sequence $x^n$ tends to zero. At $x=1$ and at every $x>1$, the value is always one. Thus the pointwise limit is

$$
f(x)=
    \begin{cases}
      0,&0\le x<1,\\
      1,&x\ge1.
    \end{cases}
$$

This function is discontinuous at $1$. Its restriction to $[0,1]$ is the pointwise limit shown in [Figure 8.1](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:analysis-i:truncated-powers).

:::

:::div{id="ex:analysis-i:truncated-roots" class="result example"}

**Example 8.1.3 (Truncated roots).** On $(0,\infty)$, define

$$
g_n(x)=
    \begin{cases}
      x^{1/n},&0<x\le1,\\
      1,&x>1.
    \end{cases}
$$

For each fixed $0<x\le1$, the root sequence $x^{1/n}$ tends to one. For $x>1$, the value is already one. Hence $g_n(x)\to1$ for every $x>0$, as illustrated in [Figure 8.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:analysis-i:truncated-roots).

:::

If we extend every $g_n$ continuously to $0$ by setting $g_n(0)=0$, the pointwise limit on $[0,\infty)$ becomes

$$
g(x)=
    \begin{cases}
      0,&x=0,\\
      1,&x>0.
    \end{cases}
$$

The extended limit is discontinuous at $0$, even though each extended $g_n$ is continuous there. The original domain $(0,\infty)$ excludes precisely this point.

:::::div{class="margin-figure"}

::::figure{id="fig:analysis-i:truncated-roots"}

[![Truncated roots for n=2 (gray) and n=16 (black), on the domain x\>0. The dashed line is the limit 1. The open origin is excluded from each graph.](/notes/maths-analysis/figures/truncated-roots.svg){.tikz-diagram}](/notes/maths-analysis/figures/truncated-roots.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.4. Truncated roots for $n=2$ (gray) and $n=16$ (black), on the domain $x>0$. The dashed line is the limit $1$. The open origin is excluded from each graph.

:::

::::

:::::

:::div{id="ex:analysis-i:reciprocal-powers" class="result example"}

**Example 8.1.4 (A transition at one).** On $[0,\infty)$, let

$$
h_n(x)=\frac{1}{1+x^n}.
$$

If $0\le x<1$, then $x^n\to0$, so $h_n(x)\to1$. At $x=1$, every term equals $1/2$. If $x>1$, then $x^n\to\infty$, so $h_n(x)\to0$. Consequently,

$$
h(x)=\lim_{n\to\infty}h_n(x)=
    \begin{cases}
      1,&0\le x<1,\\
      \dfrac12,&x=1,\\
      0,&x>1.
    \end{cases}
$$

The transition becomes increasingly sharp near $1$, as shown in [Figure 8.5](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:analysis-i:reciprocal-powers).

:::

:::::div{class="margin-figure"}

::::figure{id="fig:analysis-i:reciprocal-powers"}

[![Reciprocal powers for n=2 (gray) and n=16 (black). The dashed graph is the pointwise limit. All curves pass through (1,1/2), which remains the limit’s value at 1.](/notes/maths-analysis/figures/reciprocal-powers.svg){.tikz-diagram}](/notes/maths-analysis/figures/reciprocal-powers.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.5. Reciprocal powers for $n=2$ (gray) and $n=16$ (black). The dashed graph is the pointwise limit. All curves pass through $(1,1/2)$, which remains the limit’s value at $1$.

:::

::::

:::::

## 8.2 Series of functions {id="sec:analysis-i:series-of-functions"}

A series of functions is studied through its partial sums, just as a series of numbers is. The input remains a variable throughout the argument. :span[[Figure 8.6](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:pyramid-series) outlines the first stages of our study of series, from defining the partial sums to distinguishing pointwise and uniform convergence.]{class="pending-review"}

:::::div{class="margin-figure"}

::::figure{id="fig:functions:pyramid-series"}

[![ The three lower tiers of Figure 8.2.](/notes/maths-analysis/figures/convergence-pyramid-series.svg){.tikz-diagram}](/notes/maths-analysis/figures/convergence-pyramid-series.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.6. :span[The three lower tiers of [Figure 8.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:convergence-pyramid).]{class="pending-review"}

:::

::::

:::::

:::div{id="thm:analysis-i:function-series" class="result definition"}

**Definition 8.2.1 (Series of functions).** Let $f_n:D\to\mathbb{R}$ for $n=0,1,2,\ldots$, and put

$$
S_N(x)=\sum_{n=0}^{N}f_n(x).
$$

The series $\sum_{n=0}^{\infty}f_n(x)$ converges *pointwise* on $D$ if $S_N(x)$ has a finite limit $S(x)$ for every $x\in D$. It converges *absolutely at $x$* if $\sum_{n=0}^{\infty}|f_n(x)|<\infty$.

:::

The pointwise tier of [Figure 8.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:convergence-pyramid) contains the series with terms $f_n(x)=(1-x)x^n$ on $[0,1]$. Its partial sums are $S_N(x)=1-x^{N+1}$, so its pointwise limit is discontinuous at $1$, just as in the chapter introduction. The terms are nonnegative on $[0,1]$, so the series converges absolutely at every input.

:::div{class="pending-review"}

Can a single partial sum approximate the function to a prescribed accuracy throughout $[0,1]$? Here the error is

$$
S(x)-S_N(x)=
    \begin{cases}
      x^{N+1},&0\le x<1,\\
      0,&x=1.
    \end{cases}
$$

For every $N$ the error can be made arbitrarily close to one by taking $x$ sufficiently close to one from below. The next section makes this distinction between a fixed input and an entire interval precise.

:::

## 8.3 Uniform convergence {id="sec:analysis-i:uniform-convergence"}

::::div{class="pending-review"}

Recall from [Definition 8.1.1](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:pointwise-convergence) that $(f_n)$ converges *pointwise* to $f$ on $D$ if $f_n(x)\to f(x)$ for each fixed $x\in D$. For a given $\varepsilon>0$, the index $N$ beyond which the error stays below $\varepsilon$ may depend on $x$.[^87]

:::notes{id="footnotes-86"}

[^87]: Cauchy’s 1821 claim about sums of continuous functions needed stronger convergence hypotheses. He returned to the question in 1853 ([Cauchy 1821](/notes/maths-analysis/references/#ref-Cauchy1821), ch. VI)([Cauchy 1853](/notes/maths-analysis/references/#ref-Cauchy1853)). The modern uniform requirement supplies one error bound for every point, exactly what the continuity-preservation proof below needs. The majorant bound in [Theorem 8.3.24](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:weierstrass-m-test) gives a practical way to obtain that uniform control. This distinction also matters when exchanging limits and integration.

:::

For example, when $0\le x<1$, the values $f_n(x)=x^n$ form a geometric sequence converging to zero. At $n=10$, the error is less than $0.001$ at $x=0.5$ and greater than $0.9$ at $x=0.99$.

::::

Uniform convergence requires one $N$ that works simultaneously for every input. :span[For a function series, the same distinction applies to its partial sums, as outlined in [Figure 8.7](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:pyramid-uniform).]{class="pending-review"}

:::::div{class="margin-figure"}

::::figure{id="fig:functions:pyramid-uniform"}

[![ Uniform convergence strengthens pointwise convergence in Figure 8.2.](/notes/maths-analysis/figures/convergence-pyramid-uniform.svg){.tikz-diagram}](/notes/maths-analysis/figures/convergence-pyramid-uniform.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.7. :span[Uniform convergence strengthens pointwise convergence in [Figure 8.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:convergence-pyramid).]{class="pending-review"}

:::

::::

:::::

:::div{id="thm:analysis-i:uniform-convergence" class="result definition"}

**Definition 8.3.1 (Uniform convergence).** The sequence $f_n:D\to\mathbb{R}$ converges *uniformly* to $f:D\to\mathbb{R}$ if

$$
\begin{gathered}
      \forall\varepsilon>0\quad\exists N\in\mathbb{N}\quad\forall x\in D\\
      \forall n\ge N\quad |f_n(x)-f(x)|<\varepsilon.
    \end{gathered}
$$

Here $N$ may depend on $\varepsilon$, but it is independent of $x$.

:::

Uniform convergence implies pointwise convergence, since its single choice of $N$ works at any fixed $x$. The converse need not hold. For the truncated powers in [Example 8.1.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#ex:analysis-i:truncated-powers), take $x_n=2^{-1/n}<1$. Then

$$
|f_n(x_n)-f(x_n)|=x_n^n=\frac12
$$

for every $n$. These moving inputs prevent any one $N$ from giving an error below $1/2$ throughout the domain. Each fixed input still has the pointwise limit found earlier. :span[Follow the horizontal line at height $1/2$ in [Figure 8.8](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:moving-half-height). Its intersection with the graph moves towards $1$ but always lies to the left of it, where the limit function is zero.]{class="pending-review"}

::::figure{id="fig:functions:moving-half-height"}

[![ Each dot at height 1/2 gives a moving input x\_n=2^\{-1/n\}. The area under x^n on \[0,1\] shrinks to zero even though the height at 1 stays fixed.](/notes/maths-analysis/figures/moving-half-height.svg){.tikz-diagram}](/notes/maths-analysis/figures/moving-half-height.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.8. :span[Each dot at height $1/2$ gives a moving input $x_n=2^{-1/n}$. The area under $x^n$ on $[0,1]$ shrinks to zero even though the height at $1$ stays fixed.]{class="pending-review"}

:::

::::

:span[For a series of functions, uniform convergence means that its partial sums $S_N$ converge uniformly to its sum $S$. The series in [§ 8.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#sec:analysis-i:series-of-functions) has the same moving error as the powers, with $n=N+1$. Thus it converges absolutely at each input and still fails to converge uniformly.]{class="pending-review"}

::statement{key="ps05:pointwise-not-uniform"}

### A further moving-input example {id="a-further-moving-input-example"}

:span[A sequence of continuous functions can also have a continuous pointwise limit while its peak moves towards an endpoint. The following exercise gives such a sequence.]{class="pending-review"} :span[For the pointwise limit, recall the exponential representation of a positive base and the decay estimate in]{class="pending-review"} [Exercise 5.5.3](/notes/maths-analysis/analysis-i/continuity/#ex:ps06:arbitrary-base-exponential) and [Exercise 5.5.6](/notes/maths-analysis/analysis-i/continuity/#ex:ps06:exponential-dominates-powers). :span[For the uniform question, compare the size of the peak with the value at a fixed input.]{class="pending-review"}

::statement{key="ps06:moving-peaks"}

### Properties of uniform limits {id="properties-of-uniform-limits"}

:span[The pointwise limit of the polynomials at the beginning of this chapter is discontinuous at $1$. A uniform bound on the approximation error gives us a way to rule out such a loss of continuity.]{class="pending-review"}

:::div{id="thm:analysis-i:uniform-limit-continuity" class="result theorem"}

**Theorem 8.3.4 (Uniform limits preserve continuity).** Let $f_n:[a,b]\to\mathbb{R}$ be continuous for every $n\in\mathbb{N}$. If $f_n\to f$ uniformly on $[a,b]$, then $f$ is continuous on $[a,b]$.

:::

:::div{class="proof"}

*Proof.* Let $\varepsilon>0$. Uniform convergence gives an $N\in\mathbb{N}$ such that

$$
\forall x\in[a,b]\quad
    |f_N(x)-f(x)|<\frac{\varepsilon}{3}.
$$

We now keep this index $N$ fixed. Fix $t\in[a,b]$. Since $f_N$ is continuous at $t$, there is a $\delta>0$ such that $|f_N(s)-f_N(t)|<\varepsilon/3$ whenever $s\in[a,b]$ and $|s-t|<\delta$. For such $s$, adding and subtracting the two values of $f_N$ gives

$$
\begin{aligned}
    |f(s)-f(t)|
      &=\bigl|f(s)-f_N(s)+f_N(s)-f_N(t)+f_N(t)-f(t)\bigr|\\
      &\le |f(s)-f_N(s)|
        \mathbin{+}|f_N(s)-f_N(t)|
        +|f_N(t)-f(t)|\\
      &<\frac{\varepsilon}{3}+\frac{\varepsilon}{3}
        +\frac{\varepsilon}{3}
       =\varepsilon.
  
\end{aligned}
$$

Thus $f$ is continuous at $t$. Since $t$ was arbitrary, $f$ is continuous on $[a,b]$. ◻

:::

#### Uniform convergence and arithmetic operations {id="uniform-convergence-and-arithmetic-operations"}

The notation $C[a,b]$ denotes the continuous real-valued functions on $[a,b]$, where $a<b$. :span[By [Theorem 8.3.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-limit-continuity), every uniformly convergent sequence in this space has its limit in the same space. We can also ask whether passing to uniform limits commutes with addition, subtraction and multiplication of functions.]{class="pending-review"}

In the next question, membership in $C[a,b]$ is essential in part (i). On the entire real line a continuous function need not be bounded.

::statement{key="ps06:uniform-algebra"}

### The normed space $C[a,b]$ {id="the-normed-space-cab"}

:span[For two continuous functions on a closed bounded interval, the largest absolute difference is finite. This single number measures how closely the functions agree throughout the interval. We can interpret it as a distance in the space of continuous functions, using the normed-space framework of [Definition 2.1.4](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#thm:analysis-i:normed-space).]{class="pending-review"}

Pointwise addition and scalar multiplication,

$$
(f+g)(x)=f(x)+g(x),\qquad (cf)(x)=cf(x),
$$

make this a real vector space. Continuity is preserved by these operations.

:::div{id="thm:analysis-i:supremum-norm" class="result definition"}

**Definition 8.3.6 (The supremum norm on continuous functions).** In the sense of [Definition 2.1.4](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#thm:analysis-i:normed-space), the *supremum norm* on $C[a,b]$ is

$$
\|h\|_\infty=\sup_{x\in[a,b]}|h(x)|
      =\max_{x\in[a,b]}|h(x)|.
$$

:::

The maximum exists and is finite by [Theorem 5.2.1](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:extreme-value). Nonnegativity, definiteness, and homogeneity follow from the corresponding properties of absolute value. For the triangle inequality, every $x\in[a,b]$ satisfies

$$
|f(x)+g(x)|\le |f(x)|+|g(x)|
    \le\|f\|_\infty+\|g\|_\infty.
$$

Taking the maximum proves the remaining norm axiom.

The distance $\|f-g\|_\infty$ is the largest vertical separation of the two graphs at the same input. :span[Because the maximum is attained, the error is smaller than $\varepsilon$ at every input exactly when this distance is smaller than $\varepsilon$.]{class="pending-review"} Thus

$$
f_n\longrightarrow f\text{ uniformly on }[a,b]
  \quad\Longleftrightarrow\quad
  \|f_n-f\|_\infty\longrightarrow0.
$$

For example, $f_n(x)=x/n$ on $[0,1]$ has distance $1/n$ from the zero function. One bound controls its error at every input. [^88]

:::notes{id="footnotes-87"}

[^88]: :span[Suppose the brightness at each pixel of a screen settles to within a given tolerance. Wait for the slowest pixel and the whole screen has settled. On a finite screen there is always a last pixel to settle. On an interval the waiting times can grow without bound.]{class="pending-review"}

:::

### Comparing norms and notions of convergence {id="comparing-norms-and-notions-of-convergence"}

:::div{class="pending-review"}

The supremum norm measures the largest error at any input. We could also measure an error by combining its values over the whole interval. Would convergence with respect to this new measure still imply uniform convergence?

To develop such norms, imagine measuring a function at just $n$ inputs. The errors form a vector in $\mathbb{R}^n$, and taking the largest magnitude gives the finite analogue of the supremum norm. We can compare this maximum with norms that account for every coordinate.

:::

#### Norms on finite-dimensional spaces {id="norms-on-finite-dimensional-spaces"}

We can measure the size of a vector by combining its coordinates in several ways. Fix a real exponent $1\le p<\infty$. The real-power notation and its properties are given in [Definition 5.5.2](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:logarithm-real-powers).

:::div{id="thm:analysis-i:finite-dimensional-p-norm" class="result definition"}

**Definition 8.3.7 (Vector p-norms).** For $x=(x_1,\ldots,x_n)\in\mathbb{R}^n$, let

$$
\|x\|_p=\left(\sum_{i=1}^n|x_i|^p\right)^{1/p},
    \qquad
    \|x\|_\infty=\max_{1\le i\le n}|x_i|.
$$

:::

:span[When $p=1$, we sum the magnitudes of the coordinates. When $p=2$, we obtain the Euclidean length. Larger values of $p$ place greater emphasis on the coordinates of largest magnitude.]{class="pending-review"}

The quantity $\|x\|_p$ increases when the magnitude of a coordinate increases. The triangle inequality for this norm is itself a substantive result.

:::div{id="thm:analysis-i:minkowski-sums" class="result theorem"}

**Theorem 8.3.8 (Minkowski’s inequality for finite sums).** For $x,y\in\mathbb{R}^n$ and $p\ge1$,

$$
\begin{aligned}
    \left(\sum_{i=1}^n|x_i+y_i|^p\right)^{1/p}
    &\le\left(\sum_{i=1}^n|x_i|^p\right)^{1/p}\\
    &\quad+\left(\sum_{i=1}^n|y_i|^p\right)^{1/p}.
  
\end{aligned}
$$

:::

The general inequality is stated here without proof. It supplies the triangle inequality for $\|\cdot\|_p$. Definiteness and homogeneity follow directly from the defining formula.

:::div{class="pending-review"}

Fix $x=(3/5,3/5)$ in the plane. Its three norms are $6/5$, $3\sqrt{2}/5$ and $3/5$ for $p=1,2,\infty$, respectively. In [Figure 8.9](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:norm-balls) the same point lies outside the diamond and inside both the disk and the square.

:::

::::figure{id="fig:functions:norm-balls"}

[![ The shaded sets satisfy \\\|x\\\|\_p\\le1. All three reach the same distance along the axes. Along the diagonal, the square reaches furthest.](/notes/maths-analysis/figures/norm-balls.svg){.tikz-diagram}](/notes/maths-analysis/figures/norm-balls.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.9. :span[The shaded sets satisfy $\|x\|_p\le1$. All three reach the same distance along the axes. Along the diagonal, the square reaches furthest.]{class="pending-review"}

:::

::::

:::div{id="thm:analysis-i:limiting-vector-norm" class="result proposition"}

**Proposition 8.3.9 (The maximum norm as a limit).** For each fixed $x\in\mathbb{R}^n$,

$$
\lim_{p\to\infty}\|x\|_p
      =\max_{1\le i\le n}|x_i|=\|x\|_\infty.
$$

:::

::::div{class="pending-review"}

:::div{class="proof"}

*Proof.* Put $M=\max_{1\le i\le n}|x_i|$. There is a coordinate whose magnitude equals $M$, and all $n$ terms are at most $M^p$. Thus

$$
M\le\|x\|_p\le n^{1/p}M.
$$

Since $n^{1/p}\to1$ as $p\to\infty$, the squeeze theorem gives the required limit. ◻

:::

::::

This limit is a pointwise statement about how the $p$-norms evaluate a fixed vector.

#### Integral norms of continuous functions {id="integral-norms-of-continuous-functions"}

We can replace the coordinate sum of $p$th powers by an integral over a whole interval. :span[This gives us a family of norms on $C[a,b]$ that we can compare with the supremum norm.]{class="pending-review"}

:::div{id="thm:analysis-i:integral-p-norm" class="result definition"}

**Definition 8.3.10 (Integral p-norm).** Let $a<b$ and $f\in C[a,b]$. For $1\le p<\infty$, define

$$
\|f\|_p=\left(\int_a^b |f(x)|^p\,dx\right)^{1/p}.
$$

:::

:span[For $p=1$, the distance $\|f-g\|_1$ is the area between the graphs of $f$ and $g$. A large vertical difference confined to a narrow interval can contribute very little to this area. This is one reason to expect a different notion of convergence.]{class="pending-review"}

The integrand is continuous on $[a,b]$, so its integral exists. The positivity and homogeneity conditions for a norm follow from nonnegativity of $|f|^p$ and homogeneity of absolute value. :span[For definiteness, if $|f(x_0)|>0$ at some point $x_0$, continuity gives a subinterval of positive length on which $|f|$ is bounded below by a positive constant. The integral of $|f|^p$ must then be positive. Hence $\|f\|_p=0$ implies $f=0$ on $[a,b]$.]{class="pending-review"}

:::div{id="thm:analysis-i:minkowski-integral" class="result theorem"}

**Theorem 8.3.11 (Minkowski’s integral inequality).** Let $f,g\in C[a,b]$ and $p\ge1$. Then

$$
\begin{aligned}
    \left(\int_a^b|f(x)+g(x)|^p\,dx\right)^{1/p}
      &\le\left(\int_a^b|f(x)|^p\,dx\right)^{1/p}\\
      &\quad+\left(\int_a^b|g(x)|^p\,dx\right)^{1/p}.
  
\end{aligned}
$$

:::

::::div{class="proof"}

*Proof.* If $\|f\|_p=0$ or $\|g\|_p=0$, the corresponding function is identically zero, so equality holds. Let $A=\|f\|_p>0$ and $B=\|g\|_p>0$. The function $h(t)=t^p$ is convex for $t\ge0$ when $p\ge1$. :span[For $p=1$ it is linear. For $p>1$, $h''(t)=p(p-1)t^{p-2}\ge0$ on $(0,\infty)$, so [Proposition 6.5.2](/notes/maths-analysis/analysis-i/differentiation-and-applications/#thm:analysis-i:convex-second-derivative) gives convexity there. The convexity inequality extends to zero by continuity of $h$ at zero from [§ 5.5](/notes/maths-analysis/analysis-i/continuity/#sec:analysis-i:exponential-and-logarithm).]{class="pending-review"} Applying [Definition 6.5.1](/notes/maths-analysis/analysis-i/differentiation-and-applications/#thm:analysis-i:convex-function) to $h$ gives

$$
[su+(1-s)v]^p\le su^p+(1-s)v^p
$$

for $0\le s\le1$ and $u,v\ge0$.

:::div{class="pending-review"}

Apply this inequality at each $x\in[a,b]$ with

$$
s=\frac{A}{A+B},\quad
      u(x)=\frac{|f(x)|}{A},\quad v(x)=\frac{|g(x)|}{B}.
$$

These weights give

$$
su(x)+(1-s)v(x)=\frac{|f(x)|+|g(x)|}{A+B}.
$$

On the right, $u$ and $v$ each have $p$-norm one, since

$$
\int_a^b u(x)^p\,dx=\frac{\|f\|_p^p}{A^p}=1,\qquad
      \int_a^b v(x)^p\,dx=\frac{\|g\|_p^p}{B^p}=1.
$$

Integrating the convexity inequality therefore gives

$$
\int_a^b\left(\frac{|f(x)|+|g(x)|}{A+B}\right)^p\,dx
        \le s+(1-s)=1.
$$

:::

The pointwise inequality $|f(x)+g(x)|\le|f(x)|+|g(x)|$ and the monotonicity of integration :span[give $\|f+g\|_p^p\le(A+B)^p$. Taking $p$th roots yields]{class="pending-review"} $\|f+g\|_p\le A+B=\|f\|_p+\|g\|_p$. ◻

::::

Minkowski’s inequality supplies the triangle inequality, completing the verification that $\|\cdot\|_p$ is a norm on $C[a,b]$.

:span[As in the finite-dimensional case, the integral norms recover the largest magnitude in the limit as $p$ increases. The proof uses continuity to find an interval of positive length near a maximum, playing the role of a largest coordinate in the finite sum.]{class="pending-review"}

:::div{id="thm:analysis-i:limiting-integral-norm" class="result theorem"}

**Theorem 8.3.12 (Integral norms and the supremum norm).** For $a<b$ and $f\in C[a,b]$,

$$
\lim_{p\to\infty}\|f\|_p=\|f\|_\infty.
$$

:::

::::::div{class="proof"}

*Proof.* By [Theorem 5.2.1](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:extreme-value), the continuous function $|f|$ attains its maximum at some $x_0\in[a,b]$. Let $\eta=|f(x_0)|=\|f\|_\infty$. Since $|f(x)|\le\eta$ for all $x\in[a,b]$, we have

$$
\begin{aligned}
    \|f\|_p
      &\le\left(\int_a^b\eta^p\,dx\right)^{1/p}\\
      &=\eta(b-a)^{1/p},
  
\end{aligned}
$$

:span[and this upper bound tends to $\eta$ as $p\to\infty$.]{class="pending-review"} :span[If $\eta=0$, the result follows immediately. Assume $\eta>0$ and fix $0<\varepsilon<\eta$.]{class="pending-review"} Continuity of $|f|$ at $x_0$ gives $\delta>0$ such that

$$
\bigl||f(x)|-|f(x_0)|\bigr|<\varepsilon
$$

whenever $x\in[a,b]$ and $|x-x_0|<\delta$. In particular $|f(x)|>\eta-\varepsilon>0$ throughout this neighbourhood.

:::div{class="pending-review"}

Set

$$
J=[x_0-\delta/2,x_0+\delta/2]\cap[a,b],
$$

which is an interval of positive length $\ell$ even if $x_0=a$ or $x_0=b$. Every point of $J$ satisfies the preceding strict neighbourhood estimate. [Figure 8.10](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:maximum-interval) shows the one-sided interval that remains when the maximum occurs at $b$.

:::

:::::div{class="margin-figure"}

::::figure{id="fig:functions:maximum-interval"}

[![ The shaded rectangle has height \\eta-\\varepsilon and width \\ell. Taking pth powers gives a lower bound of \\ell(\\eta-\\varepsilon)^p for the integral of \|f\|^p.](/notes/maths-analysis/figures/maximum-interval.svg){.tikz-diagram}](/notes/maths-analysis/figures/maximum-interval.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.10. :span[The shaded rectangle has height $\eta-\varepsilon$ and width $\ell$. Taking $p$th powers gives a lower bound of $\ell(\eta-\varepsilon)^p$ for the integral of $|f|^p$.]{class="pending-review"}

:::

::::

:::::

Using nonnegativity of the integrand outside $J$, we get

$$
\begin{aligned}
    \|f\|_p&\ge\left(\int_J|f(x)|^p\,dx\right)^{1/p}\\
      &\ge(\eta-\varepsilon)\ell^{1/p}.
  
\end{aligned}
$$

:::div{class="pending-review"}

For this fixed $\varepsilon$, the length $\ell$ is positive and independent of $p$. Thus the lower bound tends to $\eta-\varepsilon$. Combining the two bounds, we have

$$
\eta-2\varepsilon<\|f\|_p<\eta+\varepsilon
$$

for all sufficiently large $p$. Since $\varepsilon$ can be arbitrarily small, $\|f\|_p\to\eta=\|f\|_\infty$.

:::

 ◻

::::::

#### Comparison of norms {id="comparison-of-norms"}

:span[The preceding theorem lets $p$ tend to infinity for a fixed function. To study the convergence of a sequence of functions, we must instead fix the norm and let the functions vary. If a small error in one norm always guarantees a small error in another, then we can relate convergence in the two norms.]{class="pending-review"}

Two norms $\|\cdot\|_1$ and $\|\cdot\|_2$ on the same vector space are *equivalent* if there exist constants $c,C>0$ such that

$$
c\|x\|_1\le\|x\|_2\le C\|x\|_1
  \qquad\text{for every }x.
$$

The constants must be independent of the vector. This condition guarantees that convergence in either norm implies convergence in the other. [^89]

:::notes{id="footnotes-88"}

[^89]: :span[Two instruments have errors $(3,0)$ and $(2,2)$ on a pair of tests. Which would you buy? The first has the smaller total error, $3$ against $4$. The second has the smaller worst error, $2$ against $3$. Equivalent norms can rank the instruments in opposite orders.]{class="pending-review"}

:::

:::div{id="thm:analysis-i:finite-dimensional-norm-equivalence" class="result theorem"}

**Theorem 8.3.13 (Equivalence of norms in finite dimension).** All norms on a fixed finite-dimensional vector space are equivalent.

:::

The theorem is stated here without proof. In infinite-dimensional spaces equivalence depends on the particular norms. [Theorem 8.3.12](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:limiting-integral-norm) already gives the one-sided bound

$$
\|f\|_p\le (b-a)^{1/p}\|f\|_\infty.
$$

Thus on $C[a,b]$, convergence in the supremum norm implies convergence in the integral norm for each fixed $p\ge1$.

:::div{class="pending-review"}

On $[0,1]$ consider the continuous functions $f_n(x)=x^n$ from the earlier truncated-power example. They satisfy

$$
\|f_n\|_\infty=1,\qquad
    \|f_n\|_p=(np+1)^{-1/p}\longrightarrow0
$$

for each fixed $p\ge1$. Thus $f_n$ converges to the zero function in every integral $p$-norm. Uniform convergence to zero fails because the error at $x=1$ is always $1$. At $p=1$ the norm is exactly the shaded area in [Figure 8.8](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:moving-half-height). This shows that a positive constant in the reverse norm bound need not exist. Thus the supremum norm gives strictly stronger convergence than the integral norm on this function space.

:::

[^90]

:::notes{id="footnotes-89"}

[^90]: :span[Try the two limits in opposite orders. For fixed $n$, letting $p\to\infty$ gives the maximum $1$, however narrow the peak. For fixed $p$, letting $n\to\infty$ gives $0$, however large $p$ is. Taking the second limit leaves each answer unchanged.]{class="pending-review"}

:::

::statement{key="ps13:equivalent-p-norms"}

::statement{key="ps13:minkowski-sums"}

### Equicontinuity {id="equicontinuity"}

:span[The supremum norm measures the vertical error between functions. We now ask how a uniformly convergent sequence of continuous functions varies with its input. Can a single choice of $\delta$ in the continuity condition work for every member of the sequence?]{class="pending-review"}

:::div{id="thm:analysis-i:equicontinuity" class="result definition"}

**Definition 8.3.16 (Equicontinuity).** A family $(f_n)$ on $[a,b]$ is *equicontinuous* if, for each $t\in[a,b]$ and $\varepsilon>0$, there is a $\delta>0$ such that

$$
\forall n\in\mathbb{N}\quad\forall x\in[a,b]\quad
    |x-t|<\delta\ \Longrightarrow\ |f_n(x)-f_n(t)|<\varepsilon.
$$

The same $\delta$ works for every $n$, although it may depend on $t$ and $\varepsilon$.

:::

Individual continuity allows the choice of $\delta$ to change with $n$. Equicontinuity requires a shared choice. For example, the functions $f_n(x)=nx$ on $[0,1]$ are individually continuous but are not equicontinuous at zero. For any $\delta>0$, fix $0<x<\min\{\delta,1\}$ and then choose $n>1/x$. The input lies within $\delta$ of zero, but $|f_n(x)-f_n(0)|>1$. :span[The dots in [Figure 8.11](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:shrinking-inputs) show where each line first reaches height one. These inputs $1/n$ come arbitrarily close to zero.]{class="pending-review"}

:::::div{class="margin-figure"}

::::figure{id="fig:functions:shrinking-inputs"}

[![ For f\_n(x)=nx on \[0,1\], staying below the top of the strip requires x\<1/n. No interval \[0,\\delta) of positive length works for every n.](/notes/maths-analysis/figures/shrinking-inputs.svg){.tikz-diagram}](/notes/maths-analysis/figures/shrinking-inputs.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.11. :span[For $f_n(x)=nx$ on $[0,1]$, staying below the top of the strip requires $x<1/n$. No interval $[0,\delta)$ of positive length works for every $n$.]{class="pending-review"}

:::

::::

:::::

:::div{id="thm:analysis-i:uniform-convergence-equicontinuity" class="result proposition"}

**Proposition 8.3.17 (Uniform convergence gives equicontinuity).** If a sequence in $C[a,b]$ converges uniformly, it is equicontinuous.

:::

:::div{class="proof"}

*Proof.* Its limit $f$ is continuous by [Theorem 8.3.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-limit-continuity). Fix $t\in[a,b]$ and $\varepsilon>0$. Choose $N$ so that $\|f_n-f\|_\infty<\varepsilon/3$ for $n\ge N$. Continuity of $f$ at $t$ gives a $\delta_0>0$ for which $|f(x)-f(t)|<\varepsilon/3$ when $|x-t|<\delta_0$. For each of the finitely many indices $n<N$, continuity of $f_n$ at $t$ supplies a $\delta_n>0$ with $|f_n(x)-f_n(t)|<\varepsilon$ when $|x-t|<\delta_n$. :span[Set $\delta=\min\{\delta_0,\delta_1,\ldots,\delta_{N-1}\}>0$ and let $x\in[a,b]$ satisfy $|x-t|<\delta$.]{class="pending-review"} For the early indices the desired estimate is already valid. :span[For $n\ge N$, the same supremum-norm bound applies at both $x$ and $t$. Thus $|f_n(x)-f(x)|<\varepsilon/3$ and $|f(t)-f_n(t)|<\varepsilon/3$. Since $\delta\le\delta_0$, continuity of $f$ gives $|f(x)-f(t)|<\varepsilon/3$ as well. The triangle inequality now gives]{class="pending-review"}

$$
\begin{aligned}
    |f_n(x)-f_n(t)|
      &\le |f_n(x)-f(x)|+|f(x)-f(t)|+|f(t)-f_n(t)|\\
      &\textcolor{pendingreviewcolor}{<\frac{\varepsilon}{3}+\frac{\varepsilon}{3}
        +\frac{\varepsilon}{3}=\varepsilon.}
  
\end{aligned}
$$

:span[The choice of $\delta$ works for every $n$, and $t$ was arbitrary. This proves equicontinuity on $[a,b]$.]{class="pending-review"} ◻

:::

The converse fails. The constant functions $f_n(x)=(-1)^n$ are equicontinuous with any $\delta>0$, but do not even converge pointwise.

:::div{id="thm:analysis-i:uniform-equicontinuity" class="result proposition"}

**Proposition 8.3.18 (A shared modulus on a closed interval).** If $(f_n)$ is equicontinuous on $[a,b]$, then for every $\varepsilon>0$ there is $\delta>0$ such that

$$
\begin{gathered}
      \forall n\in\mathbb{N}\quad\forall x,t\in[a,b]\\
      |x-t|<\delta\ \Longrightarrow\ |f_n(x)-f_n(t)|<\varepsilon.
    \end{gathered}
$$

Here $\delta$ is independent of both $n$ and the base point $t$.

:::

:::div{class="proof"}

*Proof.* Otherwise there are $\varepsilon_0>0$, indices $n_k$, and points $x_k,t_k\in[a,b]$ such that $|x_k-t_k|<1/k$ and $|f_{n_k}(x_k)-f_{n_k}(t_k)|\ge\varepsilon_0$. By [Theorem 3.3.1](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#thm:analysis-i:bolzano-weierstrass), a subsequence of $(t_k)$ converges to some $t\in[a,b]$. The corresponding $(x_k)$ also converges to $t$. Equicontinuity at $t$, with tolerance $\varepsilon_0/3$, makes both $|f_{n_k}(x_k)-f_{n_k}(t)|$ and $|f_{n_k}(t_k)-f_{n_k}(t)|$ smaller than $\varepsilon_0/3$ along the late part of that subsequence. The triangle inequality contradicts their separation by at least $\varepsilon_0$. ◻

:::

::statement{key="ps06:equicontinuous-boundedness"}

### Uniform convergence and integration {id="sec:analysis-i:uniform-convergence-and-integration"}

:::div{class="pending-review"}

For $f_n,f\in C[a,b]$, the supremum norm $\|f_n-f\|_\infty$ measures the greatest vertical distance between their graphs. Multiplying by the interval length $b-a$ gives an upper bound for the area between the graphs. Under uniform convergence this bound tends to zero. [Figure 8.12](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:pyramid-integration) marks the corresponding condition for the partial sums of a series.

:::

:::::div{class="margin-figure"}

::::figure{id="fig:functions:pyramid-integration"}

[![ Uniform convergence and the stronger tiers of Figure 8.2 supply the required error bound for integration.](/notes/maths-analysis/figures/convergence-pyramid-integration.svg){.tikz-diagram}](/notes/maths-analysis/figures/convergence-pyramid-integration.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.12. :span[Uniform convergence and the stronger tiers of [Figure 8.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:convergence-pyramid) supply the required error bound for integration.]{class="pending-review"}

:::

::::

:::::

::::::div{class="pending-review"}

:::div{id="thm:analysis-i:uniform-limit-integral" class="result theorem"}

**Theorem 8.3.20 (Integrating a uniform limit of continuous functions).** Suppose $f_n\in C[a,b]$ and $f_n\to f$ uniformly on $[a,b]$. Then $f$ is continuous and Riemann integrable, and

$$
\lim_{n\to\infty}\int_a^b f_n(x)\,dx=\int_a^b f(x)\,dx.
$$

:::

:::div{class="proof"}

*Proof.* By [Theorem 8.3.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-limit-continuity), $f$ is continuous. The functions $f$ and $f_n$ are therefore Riemann integrable by [Theorem 7.3.2](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:continuous-integrability). If $\varepsilon>0$, choose $N$ so that for $n\ge N$,

$$
\sup_{x\in[a,b]}|f_n(x)-f(x)|<\frac{\varepsilon}{b-a}.
$$

The linearity and order properties of the integral give

$$
\begin{aligned}
    \left|\int_a^b f_n(x)\,dx-\int_a^b f(x)\,dx\right|
    &\le\int_a^b|f_n(x)-f(x)|\,dx\\
    &<\varepsilon.
  
\end{aligned}
$$

Thus the integrals converge to the integral of $f$. ◻

:::

The factor $1/(b-a)$ in the error bound compensates for the width of the interval. In [Figure 8.13](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:uniform-integral-bound) the enclosing rectangle has area $\varepsilon$.

:::::div{class="margin-figure"}

::::figure{id="fig:functions:uniform-integral-bound"}

[![ The dark area bounds the difference between the integrals in absolute value. Uniform convergence puts the entire error curve below the top edge of the rectangle for all sufficiently large n.](/notes/maths-analysis/figures/uniform-integral-bound.svg){.tikz-diagram}](/notes/maths-analysis/figures/uniform-integral-bound.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.13. :span[The dark area bounds the difference between the integrals in absolute value. Uniform convergence puts the entire error curve below the top edge of the rectangle for all sufficiently large $n$.]{class="pending-review"}

:::

::::

:::::

In particular, if the series $\sum_{k=0}^{\infty}g_k$ consists of continuous functions and converges uniformly on $[a,b]$, applying the theorem to its partial sums gives

$$
\int_a^b\sum_{k=0}^{\infty}g_k(x)\,dx
    =\sum_{k=0}^{\infty}\int_a^b g_k(x)\,dx.
$$

We will use this term-by-term rule for power series on closed intervals strictly inside their radius of convergence.

::::::

::statement{key="ps09:uniform-limit-integral"}

### Cauchy criterion for uniform convergence {id="sec:analysis-i:cauchy-criterion-for-uniform-convergence"}

:::div{class="pending-review"}

To integrate a series of continuous functions term by term using [Theorem 8.3.20](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-limit-integral), we must first establish uniform convergence of its partial sums. Even when the sum is unknown, we can compare two partial sums directly.

For a sequence of functions $(f_n)$, the Cauchy criterion asks whether we can make $|f_m(x)-f_n(x)|$ arbitrarily small by taking $m,n\ge N$, with one $N$ for all $x$. [Figure 8.14](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:pyramid-cauchy) shows how the criterion and the Weierstrass majorant test apply to series.

:::

:::::div{class="margin-figure"}

::::figure{id="fig:functions:pyramid-cauchy"}

[![ The upper four tiers of Figure 8.2 arise from the uniform Cauchy criterion and the Weierstrass majorant test.](/notes/maths-analysis/figures/convergence-pyramid-cauchy.svg){.tikz-diagram}](/notes/maths-analysis/figures/convergence-pyramid-cauchy.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.14. :span[The upper four tiers of [Figure 8.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:convergence-pyramid) arise from the uniform Cauchy criterion and the Weierstrass majorant test.]{class="pending-review"}

:::

::::

:::::

:::div{id="thm:analysis-i:uniformly-cauchy" class="result definition"}

**Definition 8.3.22 (Uniformly Cauchy sequence).** A sequence $f_n:D\to\mathbb{R}$ is *uniformly Cauchy* if

$$
\begin{gathered}
      \forall\varepsilon>0\quad\exists N\in\mathbb{N}\\
      \forall m,n\ge N\quad\forall x\in D\quad
      |f_m(x)-f_n(x)|<\varepsilon.
    \end{gathered}
$$

:::

:::div{id="thm:analysis-i:uniform-cauchy-criterion" class="result theorem"}

**Theorem 8.3.23 (Uniform Cauchy criterion).** A sequence of real-valued functions on $D$ converges uniformly if and only if it is uniformly Cauchy.

:::

:::div{class="proof"}

*Proof.* If $f_n\to f$ uniformly, choose $N$ so that $|f_n(x)-f(x)|<\varepsilon/2$ for every $n\ge N$ and $x\in D$. Then the triangle inequality gives $|f_m(x)-f_n(x)|<\varepsilon$ for all $m,n\ge N$ and $x\in D$.

Conversely, suppose $(f_n)$ is uniformly Cauchy. At each fixed $x$, the sequence $(f_n(x))$ is Cauchy in $\mathbb{R}$, so completeness gives a finite limit $f(x)$. Given $\varepsilon>0$, choose $N$ from the uniform Cauchy property with tolerance $\varepsilon/2$. For fixed $n\ge N$ and $x\in D$, let $m\to\infty$ in that estimate to get

$$
|f(x)-f_n(x)|\le\frac{\varepsilon}{2}<\varepsilon.
$$

The index $N$ is independent of $x$, which proves uniform convergence. ◻

:::

For a sequence in $C[a,b]$, the condition is precisely that $\|f_m-f_n\|_\infty\to0$ as $m,n\to\infty$. The limit belongs to $C[a,b]$ by [Theorem 8.3.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-limit-continuity). Thus Cauchy sequences for the supremum norm have limits in this same normed space.

#### The criterion for a series {id="the-criterion-for-a-series"}

:span[When we know the sum $S$, the error in its $N$th partial sum is the entire remaining tail,]{class="pending-review"}

$$
S(x)-S_N(x)=\sum_{n=N+1}^{\infty}f_n(x).
$$

:::div{class="pending-review"}

For $m>n$, the difference of two partial sums is the finite tail

$$
S_m(x)-S_n(x)=\sum_{k=n+1}^{m}f_k(x).
$$

We can estimate this sum before we know whether the series converges.

:::

Apply [Theorem 8.3.23](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-cauchy-criterion) to the partial sums in [Definition 8.2.1](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:function-series). The series $\sum_{n=0}^{\infty}f_n$ converges uniformly on $D$ exactly when

$$
\begin{gathered}
    \forall\varepsilon>0\quad\exists N\in\mathbb{N}\\
    \forall m>n\ge N\quad\forall x\in D\quad
    \left|\sum_{k=n+1}^{m}f_k(x)\right|<\varepsilon.
  \end{gathered}
$$

:span[The bound must hold for every length of the tail and every input, as in [Figure 8.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:convergence-pyramid).]{class="pending-review"}

Uniform convergence of the individual terms $f_n$ to zero is necessary for uniform convergence of the series, but is insufficient by itself. Indeed, if $S_N\to S$ uniformly, then for $N\ge1$,

$$
|f_N(x)|\le |S_N(x)-S(x)|+|S_{N-1}(x)-S(x)|,
$$

and both errors become uniformly small. For example, the constant functions $f_n(x)=1/(n+1)$ tend uniformly to zero on every nonempty domain, whereas their series is harmonic and diverges at every input.

#### The Weierstrass majorant test {id="the-weierstrass-majorant-test"}

:span[One way to control all the finite tails at once is to bound each term by a number that works at every input. If those numbers have a finite sum, their tails give the required bound.]{class="pending-review"}

:::div{id="thm:analysis-i:weierstrass-m-test" class="result theorem"}

**Theorem 8.3.24 (Weierstrass $M$-test).** Suppose $f_n:D\to\mathbb{R}$ and there are numbers $M_n\ge0$ such that

$$
\forall x\in D\quad |f_n(x)|\le M_n,\qquad
    \sum_{n=0}^{\infty}M_n<\infty.
$$

Then both $\sum f_n$ and $\sum |f_n|$ converge uniformly on $D$. In particular, $\sum f_n(x)$ converges absolutely at every input. Writing $S=\sum f_n$ and $S_N=\sum_{n=0}^N f_n$, we have

$$
\forall x\in D\quad
    |S(x)-S_N(x)|\le\sum_{n=N+1}^{\infty}M_n.
$$

:::

:::div{class="proof"}

*Proof.* The convergent numerical series $\sum M_n$ has arbitrarily small tails. For $m>n$ and every $x\in D$,

$$
\left|\sum_{k=n+1}^{m}f_k(x)\right|
      \le\sum_{k=n+1}^{m}|f_k(x)|
      \le\sum_{k=n+1}^{m}M_k.
$$

The same estimate holds with $f_k$ replaced by $|f_k|$. The uniform Cauchy criterion therefore proves both uniform-convergence claims. Letting $m\to\infty$ in the estimate with $n=N$ gives the stated remainder bound. Absolute convergence at each input also follows from comparison with $\sum M_n$. ◻

:::

The majorant $M_n$ must be independent of $x$ on the whole domain under consideration. Once it is found, a numerical tail estimate controls all functional errors at once. If every $f_n$ is continuous on $[a,b]$, its partial sums are continuous. The sum is then continuous by [Theorem 8.3.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-limit-continuity).

The strongest condition in [Figure 8.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:convergence-pyramid) is called *normal convergence*. It is the condition $\sum_{n=0}^{\infty}\sup_{x\in D}|f_n(x)|<\infty$. With $M_n=\sup_{x\in D}|f_n(x)|$, the $M$-test shows that normal convergence implies *uniform absolute convergence*, meaning that the series $\sum_{n=0}^{\infty}|f_n|$ converges uniformly on $D$. Uniform absolute convergence gives both absolute convergence at each input and uniform convergence of the original series. [^91]

:::notes{id="footnotes-90"}

[^91]: :span[Suppose the $k$th echo of a sound has amplitude at most $2^{-k}$ at every instant, with the first echo numbered $1$. Keep the first ten echoes. Even if all the remaining echoes peak together, their combined amplitude is at most $1/1024$.]{class="pending-review"}

:::

:::div{id="ex:analysis-i:uniform-geometric-tail" class="result example"}

**Example 8.3.25 (A uniform geometric tail).** For $0<r<1$ and $x\in[-r,r]$, we have $|x^n|\le r^n$. The $M$-test proves absolute and uniform convergence of $\sum_{n=0}^{\infty}x^n$ there, with the explicit estimate

$$
\left|\frac1{1-x}-\sum_{n=0}^{N}x^n\right|
      \le\frac{r^{N+1}}{1-r}.
$$

On the larger interval $(-1,1)$ the series is pointwise absolutely convergent but is not uniformly convergent. Uniform convergence would force $x^n$ to tend uniformly to zero, whereas $\sup_{|x|<1}|x^n|=1$ for every $n$.

:::

## 8.4 Power series {id="sec:analysis-i:power-series"}

:span[In [Example 8.3.25](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#ex:analysis-i:uniform-geometric-tail), the bound $|x^n|\le r^n$ on $[-r,r]$ gave uniform convergence for $0<r<1$. If each power has a coefficient $c_n$, the corresponding bound is $|c_nx^n|\le |c_n|r^n$. The values of $r$ for which $\sum_{n=0}^{\infty}|c_n|r^n$ converges now depend on the coefficients.]{class="pending-review"}

:span[For fixed $x$, a power series is a numerical series,]{class="pending-review"} so the tests from [§ 4.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#sec:analysis-i:comparison-tests) apply. :span[We will determine where a power series converges at individual inputs, then find intervals on which a summable uniform majorant guarantees normal convergence and hence uniform convergence. [Figure 8.15](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:pyramid-power-series) outlines these three conditions.]{class="pending-review"}

:::::div{class="margin-figure"}

::::figure{id="fig:functions:pyramid-power-series"}

[![ Pointwise convergence at fixed inputs and normal convergence on smaller closed intervals connect the study of power series to uniform convergence in Figure 8.2.](/notes/maths-analysis/figures/convergence-pyramid-power-series.svg){.tikz-diagram}](/notes/maths-analysis/figures/convergence-pyramid-power-series.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.15. :span[Pointwise convergence at fixed inputs and normal convergence on smaller closed intervals connect the study of power series to uniform convergence in [Figure 8.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:convergence-pyramid).]{class="pending-review"}

:::

::::

:::::

:::div{id="thm:analysis-i:power-series" class="result definition"}

**Definition 8.4.1 (Power series and radius of convergence).** A *power series centred at zero* has the form

$$
\sum_{n=0}^{\infty}c_nx^n,
$$

where the coefficients $c_n$ are fixed real numbers. Its *radius of convergence* is a number $R\in[0,+\infty]$ such that the series converges absolutely for $|x|<R$ and diverges for $|x|>R$. The points $x=\pm R$, when $0<R<\infty$, must be examined separately.

:::

:::div{id="thm:analysis-i:power-series-radius" class="result proposition"}

**Proposition 8.4.2.** Every real power series centred at zero has a radius of convergence $R\in[0,+\infty]$ with the properties in the preceding definition.

:::

:::div{class="proof"}

*Proof.* At $x=0$ the constant term is $c_0$ and every other term vanishes, so the series converges there. Suppose it converges at some $x_0\ne0$. Its terms tend to zero by [Proposition 4.1.3](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#thm:analysis-i:series-term-test), so there is a number $B>0$ such that $|c_nx_0^n|\le B$ for every $n\ge0$. If $|x|<|x_0|$, then

$$
|c_nx^n|\le B\left(\frac{|x|}{|x_0|}\right)^n.
$$

The geometric majorant converges. Thus convergence at any nonzero point implies absolute convergence at every point closer to zero.

Let $S$ consist of the nonnegative values $r$ where the power series converges absolutely. This set contains $0$. If $S$ is bounded above, let $R=\sup S$. Otherwise let $R=+\infty$. If $|x|<R$, there is an $r\in S$ with $|x|<r$. The preceding comparison then proves absolute convergence at $x$. For $R=0$ this interior condition is empty, while convergence at zero remains.

If $R<\infty$ and the series converged at a point with $|x|>R$, choose $t$ with $R<t<|x|$. The same comparison would give absolute convergence at $t$, so $t\in S$, contradicting that $R$ is an upper bound. The series therefore diverges for $|x|>R$. This proves all the required properties. Boundary behaviour when $0<R<\infty$ still requires separate tests. ◻

:::

An infinite radius means absolute convergence for every real $x$.

### Computing the radius and controlling interior intervals {id="computing-the-radius-and-controlling-interior-intervals"}

For the series $\sum c_nx^n$, set

$$
L=\limsup_{n\to\infty}|c_n|^{1/n}.
$$

Then

$$
R=\frac1L,\qquad \frac10=+\infty,\qquad \frac1{+\infty}=0.
$$

Indeed, for $x\ne0$ the upper limit of the $n$th roots of the terms is $|x|L$. A value below $1$ gives absolute convergence by [Theorem 4.2.6](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#thm:analysis-i:root-test). A value above $1$ gives infinitely many terms whose absolute values exceed a fixed geometric sequence with ratio greater than $1$, so the terms fail to tend to zero. These arguments also cover $L=0$ and $L=+\infty$. If the coefficients are eventually nonzero and $|c_{n+1}/c_n|\to\ell$, the ratio test gives the alternative formula $R=1/\ell$, with the same conventions. Neither formula decides the finite endpoints.

:::div{id="thm:analysis-i:power-series-local-uniform" class="result proposition"}

**Proposition 8.4.3 (Uniform convergence inside the radius).** If a power series has radius $R>0$, it converges absolutely and uniformly on every $[-r,r]$ with $0\le r<R$. Its sum is continuous on $(-R,R)$.

:::

:::div{class="proof"}

*Proof.* For $0<r<R$, set $M_n=|c_n|r^n$. The numerical series $\sum M_n$ converges by the radius property, and $|c_nx^n|\le M_n$ for every $x\in[-r,r]$. Apply [Theorem 8.3.24](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:weierstrass-m-test). At $r=0$ only the constant term remains. Each partial sum is a polynomial, hence continuous, so [Theorem 8.3.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-limit-continuity) makes the sum continuous on every such interval. Every point of $(-R,R)$ lies in the interior of one of them. ◻

:::

Uniform convergence on each smaller closed interval need not mean uniform convergence on the whole open interval. :span[The geometric series in [Example 8.3.25](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#ex:analysis-i:uniform-geometric-tail) illustrates this distinction.]{class="pending-review"}

### Uniform convergence of the exponential series {id="uniform-convergence-of-the-exponential-series"}

:::div{class="pending-review"}

Return to the polynomials $E_N$ in the chapter opening. In [§ 5.5](/notes/maths-analysis/analysis-i/continuity/#sec:analysis-i:exponential-and-logarithm) the ratio test gave $E_N(x)\to E(x)$ for each fixed $x\in\mathbb{R}$. In the language of power series, the radius is infinite. How large an interval can we cover with a single bound on the error?

:::

On every $[-r,r]$, the bounds $|x^n/n!|\le r^n/n!$ have a convergent numerical sum by the ratio test. By [Theorem 8.3.24](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:weierstrass-m-test) and [Theorem 8.3.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-limit-continuity), $E$ is continuous there, hence on $\mathbb{R}$.

:::div{class="pending-review"}

More precisely, the $M$-test gives the uniform estimate

$$
\sup_{|x|\le r}|E(x)-E_N(x)|
      \le\sum_{k=N+1}^{\infty}\frac{r^k}{k!}\longrightarrow0.
$$

No such estimate can hold on all of $\mathbb{R}$. For $x>0$ the error is at least $x^{N+1}/(N+1)!$, which is unbounded for each fixed $N$. Thus the series converges normally on each bounded interval and fails to converge uniformly on the whole line.

:::

:span[In the next exercise, compare this proof of continuity with the direct estimate at zero in [Theorem 5.5.1](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:exponential-properties).]{class="pending-review"}

::statement{key="ps06:exponential-continuity"}

### Algebraic and transcendental functions {id="algebraic-and-transcendental-functions"}

:span[The exponential is a limit of polynomials. Could it satisfy a polynomial equation in $x$ and $e^x$? The growth comparison in [Exercise 5.5.6](/notes/maths-analysis/analysis-i/continuity/#ex:ps06:exponential-dominates-powers) suggests how to rule this out.]{class="pending-review"}

:::div{id="thm:analysis-i:algebraic-function" class="result definition"}

**Definition 8.4.5 (Algebraic and transcendental functions).** A real-valued function $f$ on a nonempty open interval $I$ is *algebraic* if there is a nonzero polynomial $P(X,Y)$ with real coefficients such that

$$
\forall x\in I\quad P(x,f(x))=0.
$$

A function for which no such polynomial exists is *transcendental*.

:::

For a polynomial function $f(x)=p(x)$, take $P(X,Y)=Y-p(X)$. For $f(x)=p(x)/q(x)$ on an interval where $q$ never vanishes, take $P(X,Y)=q(X)Y-p(X)$. The root function $f(x)=\sqrt{x}$ on $(0,\infty)$ is algebraic because $f(x)^2-x=0$.

The classification concerns a polynomial relation between input and output. Here the coefficients may be arbitrary real numbers. Thus even the constant function $f(x)=\pi$ is algebraic, using $Y-\pi=0$, although $\pi$ is a transcendental number over $\mathbb{Q}$.

:::div{id="ex:analysis-i:transcendental-functions" class="result example"}

**Example 8.4.6 (Why the exponential and logarithm are transcendental).** Suppose a nonzero polynomial relation held for $E$ on $\mathbb{R}$. Write it as $\sum_{k=0}^{m}p_k(x)E(x)^k=0$, with $p_m$ a nonzero polynomial. A relation with $m=0$ would already make a nonzero polynomial vanish everywhere, which is impossible. For $m\ge1$, division by $E(x)^m$ gives

$$
p_m(x)=-\sum_{k=0}^{m-1}p_k(x)E(-(m-k)x).
$$

Each term on the right tends to zero as $x\to\infty$. Indeed, if $d$ is the degree of a nonzero $p_k$, choose an integer $N>d$. For $x\ge1$, there is a constant $C$ with $|p_k(x)|\le Cx^d$, while the positive-term series gives, for $c=m-k>0$,

$$
E(cx)\ge\frac{(cx)^N}{N!},\qquad
    |p_k(x)|E(-cx)\le\frac{CN!}{c^N}x^{d-N}\longrightarrow0.
$$

This would make $p_m(x)\to0$, which no nonzero polynomial can do as $x\to\infty$. Thus $E$ is transcendental on $\mathbb{R}$.

If a nonzero polynomial $P$ satisfied $P(t,\ln t)=0$ for all $t>0$, substituting $t=E(x)$ would give $P(E(x),x)=0$ for every real $x$. Interchanging the two polynomial variables produces a forbidden polynomial relation for $E$. Hence $\ln$ is transcendental on $(0,\infty)$ as well. This concerns the whole function. For example, its individual value $E(0)=1$ is rational.

:::

### The geometric power series {id="the-geometric-power-series"}

:span[The exponential series converges at every real input. What can happen when the radius is finite?]{class="pending-review"} The series $\sum_{n=0}^{\infty}x^n$ has radius $R=1$, since [§ 4.1](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#sec:analysis-i:number-series) proves that it converges exactly for $|x|<1$. Neither endpoint is included. At $x=1$ every term is $1$. At $x=-1$ the terms alternate between $1$ and $-1$. In both cases the terms fail to tend to zero. [^92]

:::notes{id="footnotes-91"}

[^92]: :span[How much of $1/(1-x)$ do the first ten terms miss? For $0<x<1$ the remainder is $x^{10}/(1-x)$, so the missing fraction is $x^{10}$. At $x=0.5$ it is less than a tenth of one per cent. At $x=0.99$ it exceeds ninety per cent.]{class="pending-review"}

:::

### A family with different endpoints {id="a-family-with-different-endpoints"}

:span[Dividing the geometric terms by powers of $n$ can change convergence at either endpoint while leaving the radius fixed.]{class="pending-review"} Let $s\ge0$ be a real number and consider

$$
F_s(x)=\sum_{n=1}^{\infty}\frac{x^n}{n^s}.
$$

:span[At $x=1$ we recover the $p$-series from [§ 4.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#sec:analysis-i:real-power-series-tests). At $x=-1$ we get the alternating series from [Example 4.4.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#ex:analysis-i:alternating-power-series). What happens between these endpoints?]{class="pending-review"}

:::div{class="pending-review"}

By [Proposition 3.1.4](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#thm:analysis-i:root-sequence-limits), $n^{1/n}\to1$. Since $t\mapsto t^{-s}$ is continuous for $t>0$ by [§ 5.5](/notes/maths-analysis/analysis-i/continuity/#sec:analysis-i:exponential-and-logarithm), the coefficients $c_n=1/n^s$ satisfy

$$
|c_n|^{1/n}=(n^{1/n})^{-s}\longrightarrow1.
$$

The root formula gives $R=1$ for every $s\ge0$. Thus the series converges absolutely for $|x|<1$ and diverges for $|x|>1$.

:::

At $x=1$, this is the $p$-series, which converges exactly when $s>1$. At $x=-1$, it is $\sum(-1)^n/n^s$, which converges for $s>0$. For $s=0$, the terms do not tend to zero. [Table 8.1](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#tab:power-series-intervals) lists the resulting intervals, and [Figure 8.16](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:power-series-endpoints) shows which endpoints belong to each interval.

:::::div{id="tab:power-series-intervals"}

::::tabular{widths="0,0"}

:::caption

Table 8.1. Intervals of convergence for $F_s$.

:::

| Exponent  | Interval of convergence |
|:----------|:------------------------|
| $s=0$     | $(-1,1)$                |
| $0<s\le1$ | $[-1,1)$                |
| $s>1$     | $[-1,1]$                |

::::

:::::

:::::div{class="margin-figure"}

::::figure{id="fig:power-series-endpoints"}

[![All three cases have radius 1. Open or filled endpoint markers record the separate tests at -1 and 1. The radius alone does not settle them.](/notes/maths-analysis/figures/power-series-endpoints.svg){.tikz-diagram}](/notes/maths-analysis/figures/power-series-endpoints.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.16. All three cases have radius $1$. Open or filled endpoint markers record the separate tests at $-1$ and $1$. The radius alone does not settle them.

:::

::::

:::::

The following exercise introduces a scale factor in the coefficients. Use the series tests for the interior and exterior, then examine absolute convergence at each endpoint separately.

::statement{key="ps04:scaled-power-series"}

The next question composes a power series with a rational function. Check the domain of that rational function as well as the convergence interval of the series in its own variable.

::statement{key="ps06:composed-power-series"}

### Differentiating and integrating a power series {id="sec:analysis-i:termwise-power-series"}

The root formula for the radius of convergence also determines where we can differentiate or integrate a power series term by term. Multiplying or dividing a coefficient by its index does not change :span[the upper limit of the $n$th roots of the absolute coefficients]{class="pending-review"} because $n^{1/n}\to1$ as $n\to\infty$. [^93]

:::notes{id="footnotes-92"}

[^93]: :span[Uniform convergence alone gives little control over slopes. The ripples $f_n(x)=\sin(nx)/n$ fit between the lines $y=\pm1/n$, yet every graph passes through the origin with slope $1$. The limiting graph is horizontal.]{class="pending-review"}

:::

:::div{id="thm:analysis-i:termwise-power-series" class="result theorem"}

**Theorem 8.4.9 (Term-by-term operations on a power series).** Let $f(x)=\sum_{n=0}^{\infty}a_nx^n$ have radius of convergence $R>0$. For every $|x|<R$,

$$
\begin{aligned}
    f'(x)&=\sum_{n=1}^{\infty}na_nx^{n-1},\\
    \int_0^x f(t)\,dt&=\sum_{n=0}^{\infty}\frac{a_n}{n+1}x^{n+1}.
  
\end{aligned}
$$

Both resulting series have radius $R$.

:::

:span[The finite endpoints still need to be tested separately for each series. Equal radii guarantee agreement only on the open interval of convergence.]{class="pending-review"}

::::div{class="proof"}

*Proof.* Set $L=\limsup_{n\to\infty}|a_n|^{1/n}$. For the new coefficients,

$$
\limsup_{n\to\infty}|na_n|^{1/n}
      =\limsup_{n\to\infty}|a_n|^{1/n}=L.
$$

Similarly $(n+1)^{-1/n}\to1$, so dividing $a_n$ by $n+1$ leaves the upper limit unchanged. The root formula gives radius $R$ for the power series with these coefficients. Shifting their powers by one also leaves the radius unchanged, since at any fixed $x\ne0$ this multiplies the series by $x$ or $1/x$.

:::div{class="pending-review"}

Fix $r$ with $0<r<R$. On $[-r,r]$, the series for $f$ and the proposed derivative converge uniformly by [Proposition 8.4.3](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:power-series-local-uniform). Write $P_N(x)=\sum_{n=0}^N a_nx^n$ and let $g$ be the uniform limit of $P_N'$ on this interval. This limit is continuous by [Theorem 8.3.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-limit-continuity). Since

$$
P_N(x)=a_0+\int_0^x P_N'(t)\,dt,
$$

applying [Theorem 8.3.20](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-limit-integral) on the interval between $0$ and $x$ gives $f(x)=a_0+\int_0^x g(t)\,dt$. For every interior $x$, [Theorem 7.5.2](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:integral-as-antiderivative) yields $f'(x)=g(x)$.

Applying the same uniform-limit integral theorem directly to $P_N$ gives the asserted integral series.

:::

Since $r$ may be chosen arbitrarily close to $R$, both identities hold throughout $(-R,R)$. ◻

::::

:::div{id="ex:analysis-i:geometric-series-calculus" class="result example"}

**Example 8.4.10 (The differentiated and integrated geometric series).** For $-1<x<1$, the geometric identity is

$$
1+x+x^2+\cdots+x^n+\cdots=\frac1{1-x}.
$$

Differentiating it term by term yields

$$
1+2x+3x^2+\cdots+nx^{n-1}+\cdots=\frac1{(1-x)^2}.
$$

Thus the differentiated series also equals the square of the original geometric sum. Integrating that original sum from $0$ to $x$ gives

$$
x+\frac{x^2}{2}+\frac{x^3}{3}+\cdots
      =-\ln(1-x).
$$

Both operations preserve radius one, although the integrated series also converges at $x=-1$ by the alternating-series test.

:::

::statement{key="ps09:integrating-power-series"}

::statement{key="ps12:power-series-operations"}

### Analytic functions and the multiplicity of a zero {id="sec:analysis-i:analytic-functions"}

:::div{id="thm:analysis-i:analytic-function" class="result definition"}

**Definition 8.4.13 (Real analytic function).** A function is *analytic at $a$* if, on some neighbourhood of $a$, it equals a convergent power series

$$
f(x)=\sum_{k=0}^{\infty}b_k(x-a)^k.
$$

It is analytic on an open interval if this holds at every point.

:::

A convergent power series can be differentiated term by term at every point strictly inside its radius of convergence by [Theorem 8.4.9](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:termwise-power-series), after translating the centre to zero. Repeated application gives $b_k=f^{(k)}(a)/k!$, so an analytic function equals its Taylor series locally. Taylor’s theorem alone does not assert this equality. Its remainder must tend to zero.

Suppose $f(a)=0$ and its local series has a first nonzero coefficient $b_m$, where $m\ge1$. Factoring gives

$$
f(x)=(x-a)^m g(x),\qquad
  g(x)=\sum_{j=0}^{\infty}b_{m+j}(x-a)^j,\qquad g(a)=b_m\ne0.
$$

The shifted series converges on the same neighbourhood. Continuity makes $g$ nonzero sufficiently close to $a$, so $a$ is an isolated zero. The integer $m$ is its *multiplicity*. If every coefficient vanishes, the function is zero on a neighbourhood and this argument does not assign a finite multiplicity.

:::div{id="ex:analysis-i:simple-exponential-zero" class="result example"}

**Example 8.4.14 (A simple zero of an exponential difference).** The function $e^x$ never vanishes, but

$$
e^x-1=x\left(1+\frac{x}{2!}+\frac{x^2}{3!}+\cdots\right).
$$

The factor in parentheses is continuous and has value $1$ at zero. Thus zero is a root of multiplicity one of $e^x-1$.

:::

:::div{id="ex:analysis-i:euler-identity" class="result example"}

**Example 8.4.15 (Trigonometric series and Euler’s identity).** Taylor’s theorem gives

$$
\cos x=\sum_{n=0}^{\infty}\frac{(-1)^n x^{2n}}{(2n)!},\qquad
    \sin x=\sum_{n=0}^{\infty}\frac{(-1)^n x^{2n+1}}{(2n+1)!}.
$$

Indeed, successive derivatives cycle through sine and cosine with signs, and have absolute value at most one. The remainder after degree $N$ is bounded by $|x|^{N+1}/(N+1)!$, which tends to zero for fixed $x$ by the ratio test.

Define $e^z=\sum_{k=0}^{\infty}z^k/k!$ for $z\in\mathbb{C}$. The ratio test applied to absolute values proves convergence. Its even and odd terms can therefore be separated. Since $i^{2n}=(-1)^n$ and $i^{2n+1}=i(-1)^n$, the two displayed series give

$$
e^{ix}=\cos x+i\sin x.
$$

In particular $e^{i\pi}+1=0$. No complex differentiation is used.

:::

:::div{class="pending-review"}

The addition law also extends to complex arguments. The real and imaginary parts of each series converge absolutely, so we can apply the Cauchy product to each pair of real series. The binomial calculation in [Theorem 5.5.1](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:exponential-properties) then gives $e^{z+w}=e^ze^w$ for $z,w\in\mathbb{C}$. For real $u,v$,

$$
e^{u+iv}=e^u(\cos v+i\sin v),\qquad |e^{u+iv}|=e^u.
$$

:::

::statement{key="ps08:trigonometric-series"}

### The zeta series for complex exponents {id="sec:analysis-i:complex-zeta"}

:span[We can now answer the question in [§ 4.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#sec:analysis-i:riemann-zeta). How much does an imaginary part change the size of $n^{-s}$? For $s=\sigma+i\tau$, with $\sigma,\tau$ real and $\sigma>1$, define]{class="pending-review"}

$$
\zeta(s)=\sum_{n=1}^{\infty}\frac1{n^s},
  \qquad n^{-s}=e^{-s\ln n}.
$$

:::div{class="pending-review"}

The addition law gives $e^{-s\ln n}=n^{-\sigma}e^{-i\tau\ln n}$. The factor $e^{-i\tau\ln n}$ has modulus $1$, so $|n^{-s}|=n^{-\sigma}$. Thus the series of absolute values is the real $p$-series with exponent $\sigma=\operatorname{Re}(s)>1$. It bounds both the real and the imaginary parts term by term in absolute value, so both sums converge.

There is a meromorphic continuation of $\zeta$ to the complex plane, with a pole at $s=1$. This continuation, which we do not construct here, has zeros at the negative even integers,

$$
\zeta(-2k)=0,\qquad k=1,2,\ldots.
$$

These are its trivial zeros. The Riemann hypothesis asks whether all the nontrivial zeros have real part $1/2$. It is a conjecture about the continued function. The original series definition by itself does not describe the zeros outside its half-plane of absolute convergence. In [Figure 8.17](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:series:zeta-half-plane), the entire line in the conjecture lies to the left of the shaded half-plane.

:::

::::figure{id="fig:series:zeta-half-plane"}

[![ The series converges absolutely for \\operatorname\{Re\}s\>1. The open circle marks the pole at 1. The two real zeros shown and the dashed line in the Riemann hypothesis concern the continuation.](/notes/maths-analysis/figures/zeta-half-plane.svg){.tikz-diagram}](/notes/maths-analysis/figures/zeta-half-plane.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.17. :span[The series converges absolutely for $\operatorname{Re}s>1$. The open circle marks the pole at $1$. The two real zeros shown and the dashed line in the Riemann hypothesis concern the continuation.]{class="pending-review"}

:::

::::

## 8.5 Uniform polynomial approximation {id="sec:analysis-i:polynomial-approximation"}

Taylor polynomials use derivatives at one point. Uniform polynomial approximation asks for small error on an entire interval and requires only continuity, even for a function with corners. :span[For example, can a polynomial approximate $|x|$ on $[-1,1]$ to within $1/1000$ everywhere, including at the corner? The highlighted condition in [Figure 8.18](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:pyramid-approximation) asks us to meet the same error bound at every point.]{class="pending-review"}

:::::div{class="margin-figure"}

::::figure{id="fig:functions:pyramid-approximation"}

[![ A sequence of approximating polynomials converges uniformly when \\\|P\_n-f\\\|\_\\infty\\to0.](/notes/maths-analysis/figures/convergence-pyramid-integration.svg){.tikz-diagram}](/notes/maths-analysis/figures/convergence-pyramid-integration.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.18. :span[A sequence of approximating polynomials converges uniformly when $\|P_n-f\|_\infty\to0$.]{class="pending-review"}

:::

::::

:::::

:::div{id="thm:analysis-i:weierstrass-approximation" class="result theorem"}

**Theorem 8.5.1 (Weierstrass approximation theorem).** If $f\in C[a,b]$ with $a<b$, then for every $\varepsilon>0$ there exists a polynomial $P$ such that

$$
\forall x\in[a,b]\quad |f(x)-P(x)|<\varepsilon.
$$

:::

[^94]

:::notes{id="footnotes-93"}

[^94]: Sergei Bernstein’s 1912 paper offers a proof of Weierstrass’s theorem based on probability ([Bernstein 1912](/notes/maths-analysis/references/#ref-Bernstein1912)). The weights below are binomial probabilities. They average nearby sampled values and concentrate around the input as $n$ grows. This connects uniform approximation to concentration of random averages. Sergei Bernstein is a different mathematician from Felix Bernstein of [Theorem 1.11.3](/notes/maths-analysis/analysis-i/sets-and-foundations/#thm:analysis-i:cantor-bernstein).

:::

:::div{class="proof"}

*Proof by Bernstein polynomials.* First suppose $[a,b]=[0,1]$. For $n\ge1$, define

$$
w_{n,k}(x)=\binom nk x^k(1-x)^{n-k},\qquad
    B_nf(x)=\sum_{k=0}^n w_{n,k}(x)f(k/n).
$$

Polynomial values at endpoints use the usual constant-power convention. The binomial theorem gives $w_{n,k}(x)\ge0$ and $\sum_{k=0}^n w_{n,k}(x)=1$ on $[0,1]$. [^95] The identities $k\binom nk=n\binom{n-1}{k-1}$ and $k(k-1)\binom nk=n(n-1)\binom{n-2}{k-2}$ give

$$
\sum_{k=0}^n\frac{k}{n}w_{n,k}(x)=x,\qquad
    \sum_{k=0}^n\left(\frac{k}{n}-x\right)^2w_{n,k}(x)
       =\frac{x(1-x)}n\le\frac1{4n}.
$$

For the second identity, first sum $k(k-1)$ and $k$ to obtain $\sum k^2w_{n,k}=n(n-1)x^2+nx$, and expand the square. For $n=1$ the $k(k-1)$ terms are all zero, so the same identity holds.

By the extreme value theorem, $|f|\le M$ for some $M>0$. By uniform continuity, choose $\delta>0$ such that $|f(u)-f(v)|<\varepsilon/2$ whenever $|u-v|<\delta$. Since the weights sum to one,

$$
|B_nf(x)-f(x)|
      \le\sum_{k=0}^n w_{n,k}(x)|f(k/n)-f(x)|.
$$

Split the sum according to whether $|k/n-x|<\delta$ or $|k/n-x|\ge\delta$. The first part is at most $\varepsilon/2$. For the second part, use $|f(k/n)-f(x)|\le2M$ and $1\le(k/n-x)^2/\delta^2$. Thus, for every $x\in[0,1]$,

$$
|B_nf(x)-f(x)|\le\frac{\varepsilon}{2}
      +\frac{2M}{\delta^2}\frac{x(1-x)}n
      \le\frac{\varepsilon}{2}+\frac{M}{2n\delta^2}.
$$

Taking $n>M/(\varepsilon\delta^2)$ makes the last expression strictly less than $\varepsilon$. The choice is independent of $x$, proving uniform convergence.

For a general interval, apply this construction to $g(t)=f(a+(b-a)t)$ on $[0,1]$. Substituting $t=(x-a)/(b-a)$ in an approximating polynomial gives a polynomial in $x$ with the same error bound on $[a,b]$. ◻

:::

:::notes{id="footnotes-94"}

[^95]: :span[Replace the four values in $B_3f$ by four points in the plane and you have a cubic Bézier curve. At $x=1/2$ the weights are $1,3,3,1$ divided by $8$. Drag either inner control point up by $8$ millimetres in a drawing program and the point halfway through the parameter interval moves up by $3$ millimetres.]{class="pending-review"}

:::

### The binomial moments {id="the-binomial-moments"}

The two identities used in the proof can be understood through probability. If a discrete random variable $X$ has possible values $x_i$ with probabilities $p_i$ and the indicated sums converge, its first and second moments are

$$
\mathrm E(X)=\sum_i x_i p_i,\qquad
  \mathrm E(X^2)=\sum_i x_i^2 p_i.
$$

The term “moment” is analogous to the calculation of a moment of mass about a point. In a first moment, the probability plays the role of the mass and the value $x_i$ plays the role of its signed displacement.

Write $\mu=\mathrm E(X)$. The variance measures the expected squared deviation from this mean. Expanding the square gives

$$
\begin{aligned}
  \operatorname{Var}(X)&=\mathrm E((X-\mu)^2)\\
    &=\mathrm E(X^2)-2\mu\mathrm E(X)+\mu^2\\
    &=\mathrm E(X^2)-\bigl(\mathrm E(X)\bigr)^2.
\end{aligned}
$$

In a Bernoulli trial, $X$ is $1$ with probability $p$ and $0$ with probability $1-p$, where $0\le p\le1$. The endpoints describe constant random variables, so the variance there is zero. In general,

$$
\mathrm E(X)=p,\qquad \mathrm E(X^2)=p,
  \qquad \operatorname{Var}(X)=p(1-p).
$$

Perform $n$ independent trials $X_1,\ldots,X_n$ with the same probability $p$ and form their sum $Y=X_1+\cdots+X_n$. Its possible values $k=0,\ldots,n$ have probabilities

$$
p_k=\binom nk p^k(1-p)^{n-k}.
$$

Expectations add for any finite sum, and variances add for independent variables. Therefore

$$
\mathrm E(Y)=np,\qquad \operatorname{Var}(Y)=np(1-p).
$$

In the Bernstein polynomial proof, $p=x$. The probability $p_k$ then equals $w_{n,k}(x)$, the first moment gives $\sum k w_{n,k}(x)=nx$, and the variance is precisely $\sum (k-nx)^2w_{n,k}(x)=nx(1-x)$. Dividing by $n$ and $n^2$, respectively, gives the two identities previously used for the sample positions $k/n$. :span[At $x=1/2$ the variance of $Y/n$ is $1/(4n)$. In [Figure 8.19](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:functions:bernstein-weights) the tallest stem gets shorter, yet the samples near $1/2$ carry more of the total weight.]{class="pending-review"}

::::figure{id="fig:functions:bernstein-weights"}

[![Each stem gives the weight of a sample at k/n. For n=4 only the central sample lies strictly between 1/4 and 3/4. Its weight is 3/8. For n=16 the seven samples inside the strip carry over 92\\% of the weight.](/notes/maths-analysis/figures/bernstein-weights.svg){.tikz-diagram}](/notes/maths-analysis/figures/bernstein-weights.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.19. :span[Each stem gives the weight of a sample at $k/n$. For $n=4$ only the central sample lies strictly between $1/4$ and $3/4$. Its weight is $3/8$. For $n=16$ the seven samples inside the strip carry over $92\%$ of the weight.]{class="pending-review"}

:::

::::

There is also a calculus derivation. Start with the finite binomial formula $(x+y)^n=\sum_{k=0}^n\binom nkx^ky^{n-k}$ and differentiate with respect to $x$, holding $y$ fixed. After :span[multiplying by $x$]{class="pending-review"} and then substituting $y=1-x$, we obtain

$$
nx=\sum_{k=0}^n k\binom nkx^k(1-x)^{n-k}.
$$

Differentiating twice instead, and :span[multiplying by $x^2$]{class="pending-review"} before making the same substitution, gives

$$
n(n-1)x^2=\sum_{k=0}^n k(k-1)w_{n,k}(x).
$$

The formula also holds when $n=1$, since both sides vanish. Adding the first identity yields $\sum k^2w_{n,k}(x)=n(n-1)x^2+nx$. Consequently, with all sums taken over $k=0,\ldots,n$,

$$
\begin{aligned}
  \sum (k-nx)^2w_{n,k}(x)
    &=\sum k^2 w_{n,k}(x)-2nx\sum k w_{n,k}(x)\\
    &\quad+n^2x^2\sum w_{n,k}(x)\\
    &=n(n-1)x^2+nx-2n^2x^2+n^2x^2\\
    &=nx(1-x).
\end{aligned}
$$

The two mechanisms in the proof are different. Uniform continuity controls the error at nearby samples. The second-moment bound controls the total weight of distant samples. A corner can therefore be approximated without differentiating it, as in [Figure 8.20](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#fig:analysis-i:bernstein-approximation).

::::figure{id="fig:analysis-i:bernstein-approximation"}

[![At left the smooth polynomials round off the grey corner. At right the vertical gap becomes the height of the graph. At x=1/2 the error drops from 1/2 to 35/128. Both polynomials agree with f at the endpoints.](/notes/maths-analysis/figures/bernstein-approximation.svg){.tikz-diagram}](/notes/maths-analysis/figures/bernstein-approximation.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.20. :span[At left the smooth polynomials round off the grey corner. At right the vertical gap becomes the height of the graph. At $x=1/2$ the error drops from $1/2$ to $35/128$. Both polynomials agree with $f$ at the endpoints.]{class="pending-review"}

:::

::::

::statement{key="ps08:bernstein-reciprocal"}

::statement{key="ps08:bernstein-quadratic"}

### Algebras of continuous functions {id="sec:analysis-i:algebras-of-functions"}

In the language of the supremum norm, [Theorem 8.5.1](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:weierstrass-approximation) states that for every $f\in C[a,b]$ there is a sequence of polynomials $(P_n)$ for which $\|f-P_n\|_\infty\to0$. The space $\mathcal P$ of all polynomials is therefore dense in $C[a,b]$, much as the rationals and the irrationals are both dense in $\mathbb{R}$.

Every polynomial can be generated from $1$ and the identity function $x\mapsto x$ using sums, scalar multiples and products. :span[If we start with $x^2$ in place of $x$, can we still approximate every continuous function? On $[-1,1]$ we lose the ability to distinguish $-1$ from $1$. On $[0,1]$ we can still distinguish every pair of points.]{class="pending-review"}

:::div{class="pending-review"}

On the unit circle, can polynomials in the two coordinates approximate every continuous real-valued function uniformly? We can treat the interval and the circle together by working on a compact metric space $(K,\rho)$.

Write $C(K,\mathbb{R})$ for the space of all continuous functions $f:K\to\mathbb{R}$. For $f,g\in C(K,\mathbb{R})$ we measure the error as in [Definition 8.3.6](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:supremum-norm), using

$$
\|f-g\|_\infty=\sup_{x\in K}|f(x)-g(x)|.
$$

To see why the supremum is finite, consider the sets

$$
U_n=\{x\in K\mid |f(x)-g(x)|<n\},\qquad n=1,2,\ldots.
$$

They are open by continuity and cover $K$. By compactness ([Definition 2.2.9](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#thm:analysis-i:topological-compactness)), finitely many suffice. The largest index in this subcover bounds the error on all of $K$.

:::

[^96]

:::notes{id="footnotes-95"}

[^96]: :span[What can go wrong on an unbounded interval? No polynomial approximates $\sin x$ on all of $\mathbb{R}$ with uniform error less than $1$. Every nonconstant polynomial is unbounded there, and every constant differs from one of the two values $-1$ and $1$ by at least $1$.]{class="pending-review"}

:::

:::div{id="thm:analysis-i:function-algebra" class="result definition"}

**Definition 8.5.4 (Algebra and separation of points).** A real vector subspace $\mathcal A$ of :span[$C(K,\mathbb{R})$]{class="pending-review"} is an *algebra* if it is closed under pointwise multiplication. That is, if $f,g\in\mathcal A$, then $fg\in\mathcal A$. The algebra *separates points* of :span[$K$]{class="pending-review"} if for every distinct :span[$s,t\in K$]{class="pending-review"} there is an $f\in\mathcal A$ such that $f(s)\ne f(t)$.

:::

:::div{class="pending-review"}

The separating function may depend on the pair. If $h(s)\ne h(t)$ and $\mathcal A$ contains $h$ and the constant function $1$, we can even match any prescribed real values $a$ and $b$ at these points. The function

$$
g(x)=a+(b-a)\frac{h(x)-h(s)}{h(t)-h(s)}
$$

belongs to $\mathcal A$ and satisfies $g(s)=a$ and $g(t)=b$. Given a continuous $f$, can we choose one $g\in\mathcal A$ that makes $|f(x)-g(x)|$ small at every point of $K$?

:::

::::div{class="pending-review"}

:::div{id="thm:analysis-i:stone-weierstrass" class="result theorem"}

**Theorem 8.5.5 (Stone–Weierstrass theorem).** Under the hypotheses below, we can approximate any continuous $f:K\to\mathbb{R}$ uniformly by functions in $\mathcal A$.

Let $(K,\rho)$ be a nonempty compact metric space. Suppose the real algebra $\mathcal A\subseteq C(K,\mathbb{R})$ contains the constant function $1$ and separates points of $K$. Then for every $f\in C(K,\mathbb{R})$ and every $\varepsilon>0$ we can choose $g\in\mathcal A$ such that

$$
\|f-g\|_\infty=\sup_{x\in K}|f(x)-g(x)|<\varepsilon.
$$

:::

::::

We state this theorem without proof. :span[Fix $f$. For each $n\ge1$, choose $g_n\in\mathcal A$ with $\|f-g_n\|_\infty<1/n$. Then $g_n\to f$ uniformly on $K$. Thus $\mathcal A$ is dense in $C(K,\mathbb{R})$ in the supremum norm. The limit need not belong to $\mathcal A$. For instance, $|x|$ on $[-1,1]$ is a uniform limit of polynomials, yet its corner at $0$ prevents it from being a polynomial.]{class="pending-review"} [^97]

:::notes{id="footnotes-96"}

[^97]: :span[In his 1948 account of the generalised approximation theorem ([Stone 1948](/notes/maths-analysis/references/#ref-Stone1948)), Marshall Stone considers what makes a family of functions rich enough for uniform approximation. The same test works for polynomials on an interval and trigonometric polynomials on a circle.]{class="pending-review"}

:::

::::div{class="pending-review"}

:::div{id="ex:analysis-i:stone-weierstrass-interval" class="result example"}

**Example 8.5.6 (Which powers suffice on an interval?).** Take $K=[a,b]$, which is compact by [Theorem 2.4.2](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#thm:analysis-i:heine-borel). The polynomials contain $1$ and separate points because $x\mapsto x$ does. We recover [Theorem 8.5.1](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:weierstrass-approximation).

Now restrict the algebra to functions $x\mapsto P(x^2)$. On $[0,1]$ the function $x\mapsto x^2$ is strictly increasing, so these functions still separate points. Even powers alone therefore suffice to approximate every continuous function on $[0,1]$.

On $[-1,1]$ both endpoint values equal $c=P(1)$. For the target $f(x)=x$, the maximum endpoint error is at least $1$, since

$$
2=|1-(-1)|\le |1-c|+|-1-c|.
$$

:::

:::div{id="ex:analysis-i:stone-weierstrass-plane" class="result example"}

**Example 8.5.7 (Polynomial approximation in the plane).** Let $K$ be a nonempty compact subset of $\mathbb{R}^2$. The coordinate $x$ alone cannot distinguish two points on a vertical line. Together, $x$ and $y$ separate every pair of distinct points. The polynomials in $x$ and $y$ form an algebra containing $1$. By [Theorem 8.5.5](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:stone-weierstrass) they approximate every continuous real-valued function on $K$ uniformly. For example, to approximate the distance from the origin to within $\varepsilon>0$, we can choose a polynomial $P$ with

$$
\sup_{(x,y)\in K}\left|\sqrt{x^2+y^2}-P(x,y)\right|<\varepsilon.
$$

:::

:::div{id="thm:analysis-i:complex-stone-weierstrass" class="result remark"}

**Remark 8.5.8 (Complex-valued functions).** Let $K$ be as in [Theorem 8.5.5](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:stone-weierstrass). Suppose a complex algebra $\mathcal A\subseteq C(K,\mathbb{C})$ contains $1$ and separates points. If $\mathcal A$ is also closed under complex conjugation, then it is uniformly dense in $C(K,\mathbb{C})$.

Indeed, for each $h\in\mathcal A$ we have $\overline h\in\mathcal A$, so the real and imaginary parts

$$
\frac{h+\overline h}{2},\qquad
      \frac{h-\overline h}{2i}
$$

belong to $\mathcal A$. If $h$ distinguishes two points, at least one of these parts distinguishes them. Hence the real-valued members form a real algebra containing $1$ and separating points. Apply [Theorem 8.5.5](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:stone-weierstrass) to approximate the real and imaginary parts of any continuous $f:K\to\mathbb{C}$ by $u$ and $v$, each with uniform error less than $\varepsilon/2$. The triangle inequality gives $\|f-(u+iv)\|_\infty<\varepsilon$.

:::

Take the unit circle as the compact set in [Example 8.5.7](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#ex:analysis-i:stone-weierstrass-plane). Its coordinates are $x=\cos t$ and $y=\sin t$, so every polynomial in the two coordinates gives a periodic function $P(\cos t,\sin t)$. This is the starting point for [§ 9.1](/notes/maths-analysis/analysis-i/fourier-analysis/#sec:analysis-i:trigonometric-polynomials).

::::
