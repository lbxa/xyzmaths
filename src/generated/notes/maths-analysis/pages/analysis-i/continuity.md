---
title: "Continuity"
group: "Part I"
order: 10
part: "Part I"
chapter: 5
page: "103"
outline: [{"id": "sec:analysis-i:continuity", "title": "5.1 Continuity", "level": 2}, {"id": "limits-and-continuity-at-a-point", "title": "Limits and continuity at a point", "level": 3}, {"id": "algebra-of-limits", "title": "Algebra of limits", "level": 3}, {"id": "testing-continuity-with-sequences", "title": "Testing continuity with sequences", "level": 3}, {"id": "composition", "title": "Composition", "level": 3}, {"id": "examples-of-discontinuity", "title": "Examples of discontinuity", "level": 3}, {"id": "continuity-and-open-sets", "title": "Continuity and open sets", "level": 3}, {"id": "sec:analysis-i:extreme-value-theorem", "title": "5.2 Maximum (extreme value theorem)", "level": 2}, {"id": "limits-at-infinity-and-global-minima", "title": "Limits at infinity and global minima", "level": 3}, {"id": "sec:analysis-i:intermediate-value-theorem", "title": "5.3 Intermediate value theorem", "level": 2}, {"id": "continuous-images-of-connected-sets", "title": "Continuous images of connected sets", "level": 3}, {"id": "roots-as-an-application", "title": "Roots as an application", "level": 3}, {"id": "continuity-of-an-inverse", "title": "Continuity of an inverse", "level": 3}, {"id": "sec:analysis-i:monotone-discontinuities", "title": "Discontinuities of monotone functions", "level": 3}, {"id": "sec:analysis-i:uniform-continuity", "title": "5.4 Uniform continuity", "level": 2}, {"id": "piecewise-linear-approximation", "title": "Piecewise linear approximation", "level": 3}, {"id": "exercises-on-uniform-continuity", "title": "Exercises on uniform continuity", "level": 3}, {"id": "sec:analysis-i:exponential-and-logarithm", "title": "5.5 The exponential and logarithm", "level": 2}, {"id": "the-exponential-series", "title": "The exponential series", "level": 3}, {"id": "the-logarithm-and-real-powers", "title": "The logarithm and real powers", "level": 3}, {"id": "exponential-and-logarithmic-limits", "title": "Exponential and logarithmic limits", "level": 3}]
---

# Chapter 5. Continuity {id="ch:analysis-i:continuity"}

:::div{class="pending-review"}

The partial sums $s_n$ of the factorial series tend to $e$. When can we evaluate a function at those approximations and be sure that $f(s_n)$ tends to $f(e)$? Continuity gives precisely this guarantee for every sequence approaching a point.

On a closed bounded interval we can say more. A continuous function attains both extreme values and takes every value between them. We will use these facts to study inverse functions and to construct the logarithm as the inverse of the exponential.

:::

## 5.1 Continuity {id="sec:analysis-i:continuity"}

### Limits and continuity at a point {id="limits-and-continuity-at-a-point"}

Let $I\subseteq\mathbb{R}$ be an interval containing at least two points, and let $f:I\to\mathbb{R}$. :span[Instead of choosing one sequence of inputs approaching $c$, consider all inputs close to $c$ at once. How near must $x$ be to $c$ to put $f(x)$ within $\varepsilon$ of a proposed limit $L$?]{class="pending-review"}

:::div{id="thm:analysis-i:function-limit" class="result definition"}

**Definition 5.1.1 (Limit of a function).** Suppose that $c$ can be approached by points of $I\setminus\{c\}$. We write

$$
\lim_{x\to c}f(x)=L
$$

if, for every $\varepsilon>0$, there is a $\delta>0$ such that

$$
x\in I,\quad 0<|x-c|<\delta
    \quad\Longrightarrow\quad |f(x)-L|<\varepsilon.
$$

:::

The condition $0<|x-c|$ excludes the point $c$ itself. The limit describes the values near $c$, so it does not depend on the value $f(c)$, or even require that $f(c)$ be defined.

The *left-hand limit* and *right-hand limit* are written

$$
\lim_{x\to c^-}f(x)=L_-,
  \qquad
  \lim_{x\to c^+}f(x)=L_+.
$$

Their definitions restrict the input condition to $0<c-x<\delta$ and $0<x-c<\delta$, respectively. When $c$ is an interior point of $I$, the two-sided limit exists exactly when both one-sided limits exist and have the same value.

::::div{id="web:sections/analysis-i/05-continuity/01-continuity:1321" class="result definition"}

**Definition 5.1.2 (Continuity).** [^48] :anchor[]{id="thm:analysis-i:continuity-at-a-point"} The function $f$ is *continuous at* $c\in I$ if

$$
\lim_{x\to c}f(x)=f(c).
$$

Equivalently, for every $\varepsilon>0$, there is a $\delta>0$ such that

$$
x\in I,\quad |x-c|<\delta
    \quad\Longrightarrow\quad |f(x)-f(c)|<\varepsilon.
$$

It is *continuous on* $I$ if it is continuous at every point of $I$.

:::notes{id="footnotes-47"}

[^48]: Cauchy described continuity through infinitesimal increments in 1821. Heine’s 1872 presentation gives the later quantified framework ([Cauchy 1821](/notes/maths-analysis/references/#ref-Cauchy1821), ch. II) ([Heine 1872](/notes/maths-analysis/references/#ref-Heine1872)). The modern epsilon–delta statement separates a point, an output tolerance, and a permitted input change. This precision made discontinuous functions and rigorous limiting arguments manageable.

:::

::::

For $c\in I$, *left continuity* and *right continuity* mean, respectively,

$$
\lim_{x\to c^-}f(x)=f(c),\qquad
  \lim_{x\to c^+}f(x)=f(c).
$$

Each condition is considered when $c$ can be approached from that side through the domain. At an endpoint of $I$, only inputs belonging to $I$ are considered. Thus continuity on $[a,b]$ means ordinary continuity in $(a,b)$, right continuity at $a$, and left continuity at $b$. [Figure 5.1](/notes/maths-analysis/analysis-i/continuity/#fig:analysis-i:continuity-basic-neighbourhood) shows how an input neighbourhood is chosen to fit a prescribed output neighbourhood.

::::figure{id="fig:analysis-i:continuity-basic-neighbourhood"}

[![ Inputs within \\delta of c have outputs within \\varepsilon of f(c). The graph over the shaded input strip lies inside the horizontal output band. The arrows measure 2\\delta and 2\\varepsilon.](/notes/maths-analysis/figures/continuity-basic-neighbourhood.svg){.tikz-diagram}](/notes/maths-analysis/figures/continuity-basic-neighbourhood.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 5.1. Inputs within $\delta$ of $c$ have outputs within $\varepsilon$ of $f(c)$. The graph over the shaded input strip lies inside the horizontal output band. The arrows measure $2\delta$ and $2\varepsilon$.

:::

::::

### Algebra of limits {id="algebra-of-limits"}

:span[Can we combine two continuous functions without checking the definition afresh at each point? The estimates for sequences in [Example 3.1.1](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#ex:analysis-i:limit-law-bounds) work again. This time we choose a small enough input interval in place of a sufficiently late tail.]{class="pending-review"}

:::div{id="thm:analysis-i:function-limit-laws" class="result proposition"}

**Proposition 5.1.3 (Limit laws).** Suppose that

$$
\lim_{x\to c}f(x)=F,
    \qquad
    \lim_{x\to c}g(x)=G,
$$

where $F,G\in\mathbb{R}$. For every $k\in\mathbb{R}$,

$$
\begin{aligned}
    \lim_{x\to c}k f(x)&=kF,\\
    \lim_{x\to c}\bigl(f(x)+g(x)\bigr)&=F+G,\\
    \lim_{x\to c}\bigl(f(x)-g(x)\bigr)&=F-G,\\
    \lim_{x\to c}f(x)g(x)&=FG.
  
\end{aligned}
$$

Also,

$$
\lim_{x\to c}\frac{f(x)}{g(x)}=\frac{F}{G}
    \qquad\text{provided }G\ne0.
$$

:::

:::div{class="proof"}

*Proof.* Fix $\varepsilon>0$. For the sum, choose input neighbourhoods in which $|f(x)-F|<\varepsilon/2$ and $|g(x)-G|<\varepsilon/2$. Taking the smaller of their two radii ensures both estimates whenever $x\in I$ and $0<|x-c|$ is smaller than that radius. Then

$$
|f(x)+g(x)-(F+G)|
      \le |f(x)-F|+|g(x)-G|<\varepsilon.
$$

If $k=0$, the scalar-multiple rule is immediate. If $k\ne0$, choose a neighbourhood in which $|f(x)-F|<\varepsilon/|k|$. Then $|kf(x)-kF|<\varepsilon$. The difference rule follows by applying the sum rule to $f$ and $-g$.

For the product, first restrict the neighbourhood so that $|f(x)-F|<1$, which gives $|f(x)|\le |F|+1$. Shrink it further so that both

$$
|g(x)-G|<\frac{\varepsilon}{2(|F|+1)},\qquad
    |f(x)-F|<\frac{\varepsilon}{2(|G|+1)}
$$

hold. Such a common neighbourhood exists by the two assumed limits. Within it,

$$
\begin{aligned}
    |f(x)g(x)-FG|
      &\le |f(x)|\,|g(x)-G|+|G|\,|f(x)-F|\\
      &\le (|F|+1)|g(x)-G|+|G|\,|f(x)-F|\\
      &<\varepsilon.
  
\end{aligned}
$$

Finally, suppose $G\ne0$. Choose a neighbourhood in which $|g(x)-G|<|G|/2$. The reverse triangle inequality gives $|g(x)|>|G|/2>0$ there, and hence

$$
\left|\frac1{g(x)}-\frac1G\right|
      =\frac{|g(x)-G|}{|g(x)|\,|G|}
      \le\frac{2|g(x)-G|}{|G|^2}.
$$

Shrinking the neighbourhood to also require $|g(x)-G|<\varepsilon|G|^2/2$ makes this error smaller than $\varepsilon$. Thus $1/g(x)\to1/G$. Apply the product rule to $f$ and $1/g$ to obtain $f(x)/g(x)\to F/G$. ◻

:::

The last condition ensures that $g(x)$ is nonzero sufficiently near $c$. These laws show that sums, scalar multiples, and products of continuous functions are continuous. A quotient is continuous wherever its denominator is nonzero. :span[Constant functions are continuous because their values never change. For $x\mapsto x$, taking $\delta=\varepsilon$ suffices. Sums and products of these functions give all polynomials, so every polynomial is continuous.]{class="pending-review"}

::statement{key="ps05:absolute-value-continuity"}

### Testing continuity with sequences {id="testing-continuity-with-sequences"}

:span[Return to the question of evaluating $f$ at successive approximations to $c$. A single sequence can expose a failure of continuity. To establish continuity we must account for every sequence approaching $c$ through the domain.]{class="pending-review"} [^49]

:::notes{id="footnotes-48"}

[^49]: :span[A plotter samples a function at finitely many inputs. Suppose it uses only rational numbers. It will draw exactly the same picture for the constant $1$ and the function that is $1$ on $\mathbb{Q}$ and $0$ elsewhere. Try approaching zero through $\sqrt{2}/n$ instead.]{class="pending-review"}

:::

:::div{id="thm:analysis-i:sequential-continuity" class="result theorem"}

**Theorem 5.1.5 (Sequential characterization of continuity).** Let $f:I\to\mathbb{R}$ and $c\in I$. Then $f$ is continuous at $c$ if and only if every sequence $(x_n)$ in $I$ satisfies

$$
x_n\to c\quad\Longrightarrow\quad f(x_n)\to f(c).
$$

:::

:::div{class="proof"}

*Proof.* Suppose first that $f$ is continuous at $c$ and that $x_n\to c$. Given $\varepsilon>0$, continuity provides a $\delta>0$ such that $|f(x)-f(c)|<\varepsilon$ whenever $x\in I$ and $|x-c|<\delta$. Since $x_n\to c$, this input condition holds for all sufficiently large $n$. Hence $f(x_n)\to f(c)$.

Conversely, suppose that $f$ is not continuous at $c$. There is then an $\varepsilon_0>0$ such that, for every $n\in\mathbb{N}$, we can choose $x_n\in I$ with

$$
|x_n-c|<\frac1n,
    \qquad |f(x_n)-f(c)|\ge\varepsilon_0.
$$

Thus $x_n\to c$, while $f(x_n)$ does not tend to $f(c)$. This contradicts the stated sequence property and proves the converse. ◻

:::

::statement{key="ps05:continuous-additive-function"}

### Composition {id="composition"}

:span[We can apply the sequence test twice to study a composition. The outputs of the first function form the input sequence for the second.]{class="pending-review"}

:::div{id="thm:analysis-i:continuous-composition" class="result theorem"}

**Theorem 5.1.7 (Composition of continuous functions).** Let $f:I\to\mathbb{R}$ and $g:J\to\mathbb{R}$, where $f(I)\subseteq J$. If $f$ is continuous at $c$ and $g$ is continuous at $f(c)$, then $g\circ f$ is continuous at $c$, where

$$
(g\circ f)(x)=g(f(x)).
$$

:::

:::div{class="proof"}

*Proof.* If $x_n\to c$ with $x_n\in I$, continuity of $f$ gives $f(x_n)\to f(c)$. These values lie in $J$, so continuity of $g$ gives $g(f(x_n))\to g(f(c))$. Apply [Theorem 5.1.5](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:sequential-continuity) to $g\circ f$. ◻

:::

::statement{key="ps05:composition-continuity"}

### Examples of discontinuity {id="examples-of-discontinuity"}

:span[A function taking just two values can already have very different patterns of discontinuity. Where can we switch between the two values by changing the input arbitrarily little?]{class="pending-review"}

:::div{id="thm:analysis-i:indicator-function" class="result definition"}

**Definition 5.1.9 (Indicator function).** For a set $S\subseteq\mathbb{R}$, its *indicator function* is

$$
\mathbf{1}_S(x)=
    \begin{cases}
      0,&x\notin S,\\
      1,&x\in S.
    \end{cases}
$$

:::

:::div{id="thm:analysis-i:step-discontinuity" class="result example"}

**Example 5.1.10 (A jump at one point).** Fix $a\in\mathbb{R}$ and define

$$
H(x)=
    \begin{cases}
      0,&x\le a,\\
      1,&x>a.
    \end{cases}
$$

Its one-sided limits at $a$ are different, since

$$
\lim_{x\to a^-}H(x)=0,
    \qquad \lim_{x\to a^+}H(x)=1.
$$

Consequently $H$ is discontinuous at $a$, although it is constant near every other point and hence continuous there.

:::

::::div{id="thm:analysis-i:dirichlet-function" class="result example"}

**Example 5.1.11 (The Dirichlet function).** [^50] The *Dirichlet function* is

$$
D(x)=\mathbf{1}_{\mathbb{Q}}(x)=
    \begin{cases}
      0,&x\notin\mathbb{Q},\\
      1,&x\in\mathbb{Q}.
    \end{cases}
$$

This function is nowhere continuous.

:::notes{id="footnotes-49"}

[^50]: Dirichlet’s 1829 discussion of trigonometric representation includes the rational/irrational distinction  ([Dirichlet 1829](/notes/maths-analysis/references/#ref-Dirichlet1829)). Such examples force a broader concept of function than a single familiar analytic formula. This one shows how dense interwoven sets can prevent continuity everywhere.

:::

Every neighbourhood of a real number contains both rational and irrational numbers. Thus, however small the neighbourhood, the function takes both values $0$ and $1$. Taking $\varepsilon=1/2$ in the definition rules out continuity at every point.

::::

::::::div{id="thm:analysis-i:thomae-function" class="result example"}

**Example 5.1.12 (Thomae’s function).** [^51]

:::notes{id="footnotes-50"}

[^51]: Thomae’s 1875 book on definite integrals uses a rational-denominator example to investigate discontinuity  ([Thomae 1875](/notes/maths-analysis/references/#ref-Thomae1875)). Its values become small as denominators grow. This separates the density of the discontinuity set from its effect on continuity at an irrational point, and motivates finer integrability criteria. See [Figure 5.2](/notes/maths-analysis/analysis-i/continuity/#fig:portrait:dirichlet-thomae).

:::

:::::div{class="margin-figure"}

::::figure{id="fig:portrait:dirichlet-thomae"}

![Lejeune Dirichlet](/notes/maths-analysis/figures/dirichlet.jpg) ![Johannes Thomae](/notes/maths-analysis/figures/thomae.jpg)

:::figcaption

Figure 5.2. Lejeune Dirichlet (left) and Johannes Thomae (right). Portrait sources ([MacTutor History of Mathematics n.d.x](/notes/maths-analysis/references/#ref-PortraitDirichlet), [n.d.r](/notes/maths-analysis/references/#ref-PortraitThomae); [Bookofproofs contributors, n.d.](/notes/maths-analysis/references/#ref-BookofproofsPortraits)).

:::

::::

:::::

:span[Keep the value zero at every irrational point. Can we make the values at rational points small enough to recover continuity at each irrational point?]{class="pending-review"} *Thomae’s function*, also called the *popcorn function*, is

$$
T(x)=
    \begin{cases}
      0,&x\notin\mathbb{Q},\\
      \dfrac1q,&x=\dfrac pq\in\mathbb{Q}.
    \end{cases}
$$

In the rational case, the fraction is written in lowest terms, with $p\in\mathbb{Z}$, $q\in\mathbb{N}$, and $q>0$. In particular, $T(0)=1$.

The function $T$ is discontinuous at every rational point. Indeed, if $c=p/q$ is rational in lowest terms, then $T(c)=1/q>0$. Choose irrational numbers $x_n\to c$. Since $T(x_n)=0$ for every $n$, the sequential characterization rules out continuity at $c$.

The function $T$ is continuous at every irrational point $c$. :span[Let $x_n\to c$ and fix $M\in\mathbb{N}$. Eventually $x_n\in[c-1,c+1]$.]{class="pending-review"} Only finitely many reduced fractions in this interval have denominator at most $M$, since their numerators are also bounded. None equals the irrational number $c$, so a sufficiently small neighbourhood of $c$ avoids all of them. :span[Once $x_n$ stays in this neighbourhood, each rational term has denominator $q>M$ in lowest terms, so $T(x_n)=1/q<1/M$. For irrational terms $T(x_n)=0$. Since $M$ is arbitrary,]{class="pending-review"} $T(x_n)\to0=T(c)$, and [Theorem 5.1.5](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:sequential-continuity) proves continuity at $c$. [Figure 5.3](/notes/maths-analysis/analysis-i/continuity/#fig:analysis-i:continuity-basic-thomae) illustrates why only finitely many large values need to be avoided near $c$.

::::::

:::::div{class="margin-figure"}

::::figure{id="fig:analysis-i:continuity-basic-thomae"}

[![ Selected values of T on \[0,1\]. Dots show all reduced fractions with denominator at most 8. Larger denominators give smaller heights. Irrational inputs have value 0. The finite drawing shows only part of the graph.](/notes/maths-analysis/figures/continuity-basic-thomae.svg){.tikz-diagram}](/notes/maths-analysis/figures/continuity-basic-thomae.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 5.3. Selected values of $T$ on $[0,1]$. Dots show all reduced fractions with denominator at most $8$. Larger denominators give smaller heights. Irrational inputs have value $0$. The finite drawing shows only part of the graph.

:::

::::

:::::

### Continuity and open sets {id="continuity-and-open-sets"}

:::div{class="pending-review"}

For the Dirichlet function the inputs with values in $(1/2,3/2)$ form the set $\mathbb{Q}$. This set is not open. If the function were continuous, each such input would have a whole neighbourhood of inputs whose outputs stayed in the interval. This way of describing continuity needs only the open sets of the two spaces.

:::

:::div{id="thm:analysis-i:topological-continuity" class="result definition"}

**Definition 5.1.13 (Continuous map of topological spaces).** Let $(X,\mathcal O_X)$ and $(Y,\mathcal O_Y)$ be topological spaces. A function $f:X\to Y$ is *continuous* if

$$
f^{-1}(V)=\{x\in X\mid f(x)\in V\}\in\mathcal O_X
$$

for every $V\in\mathcal O_Y$.

:::

:::div{class="pending-review"}

Here $f^{-1}(V)$ denotes the *preimage* of $V$, which makes sense even if $f$ has no inverse function. For $f(x)=x^2$ the preimage of $(-1,4)$ is $(-2,2)$. The band contains the vertex of the parabola ([Figure 5.4](/notes/maths-analysis/analysis-i/continuity/#fig:continuity:open-preimage)).

Raising the lower edge to $y=1$ splits the preimage into two intervals. Their union $(-2,-1)\cup(1,2)$ is still open.

:::

::::figure{id="fig:continuity:open-preimage"}

[![ Follow the portions of the parabola inside the shaded band V down to the input axis. The dark intervals form f^\{-1\}(V). The second band misses every point of the graph with \|x\|\\le1.](/notes/maths-analysis/figures/open-preimage.svg){.tikz-diagram}](/notes/maths-analysis/figures/open-preimage.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 5.4. :span[Follow the portions of the parabola inside the shaded band $V$ down to the input axis. The dark intervals form $f^{-1}(V)$. The second band misses every point of the graph with $|x|\le1$.]{class="pending-review"}

:::

::::

:::div{class="pending-review"}

When $X$ and $Y$ are metric spaces, this condition recovers the epsilon–delta definition, with distances in $X$ and $Y$ in place of absolute differences. Suppose first that $f$ satisfies the epsilon–delta condition at every point. Let $V$ be open in $Y$. For $x\in f^{-1}(V)$, choose an output ball $N_\varepsilon(f(x))\subseteq V$. Continuity at $x$ supplies an input ball $N_\delta(x)$ whose image is contained in that output ball. It follows that $N_\delta(x)\subseteq f^{-1}(V)$, hence $f^{-1}(V)$ is open.

Conversely, suppose inverse images of open sets are open. For $x\in X$ and any $\varepsilon>0$, the set $f^{-1}(N_\varepsilon(f(x)))$ is open and contains $x$. There is therefore a $\delta>0$ such that $N_\delta(x)\subseteq f^{-1}(N_\varepsilon(f(x)))$. Every point of that input ball has image within distance $\varepsilon$ of $f(x)$, which is the epsilon–delta condition at $x$.

:::

::statement{key="ps12:open-preimages"}

::statement{key="ps13:discrete-topology"}

## 5.2 Maximum (extreme value theorem) {id="sec:analysis-i:extreme-value-theorem"}

:::div{class="pending-review"}

The function $f(x)=x$ on $(0,1)$ is continuous and has supremum $1$, yet it never reaches that value. Inputs approaching $1$ leave us with a limit outside the domain. On $[0,1]$ this cannot happen. By [Theorem 2.4.1](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#thm:analysis-i:real-sequential-compactness), every sequence of inputs has a subsequence converging to a point of the interval. Continuity then identifies the limit of the corresponding outputs.

:::

:::div{id="thm:analysis-i:extreme-value" class="result theorem"}

**Theorem 5.2.1 (Extreme value theorem).** Let $a<b$ be real numbers and let $f:[a,b]\to\mathbb{R}$ be continuous. Then $f$ is bounded, and both its supremum and its infimum are attained. Thus there are $x_{\min},x_{\max}\in[a,b]$ such that

$$
\forall x\in[a,b]\quad
    f(x_{\min})\le f(x)\le f(x_{\max}).
$$

:::

Boundedness gives a finite supremum. Attainment says more. There must actually be a point of the domain at which the function has this value. [Figure 5.5](/notes/maths-analysis/analysis-i/continuity/#fig:continuity:attained-extrema) illustrates the distinction used in the proof.

:::::div{class="margin-figure"}

::::figure{id="fig:continuity:attained-extrema"}

[![On the closed interval \[a,b\], the function attains its maximum M at x\_\{\\max\} and its minimum m at x\_\{\\min\}. The gray points show values approaching M.](/notes/maths-analysis/figures/attained-extrema.svg){.tikz-diagram}](/notes/maths-analysis/figures/attained-extrema.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 5.5. On the closed interval $[a,b]$, the function attains its maximum $M$ at $x_{\max}$ and its minimum $m$ at $x_{\min}$. The gray points show values approaching $M$.

:::

::::

:::::

:::div{class="proof"}

*Proof.* Suppose first that $f$ is unbounded above. For each $n\in\mathbb{N}$, choose $x_n\in[a,b]$ such that $f(x_n)>n$. By [Theorem 3.3.1](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#thm:analysis-i:bolzano-weierstrass), the bounded sequence $(x_n)$ has a convergent subsequence $(x_{n_k})$ with $x_{n_k}\to x_0$. :span[Since $[a,b]$ is closed, $x_0\in[a,b]$ by [Proposition 2.3.2](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#thm:analysis-i:closed-sequence-limits).]{class="pending-review"} Continuity and [Theorem 5.1.5](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:sequential-continuity) give

$$
f(x_{n_k})\longrightarrow f(x_0).
$$

But $f(x_{n_k})>n_k\to\infty$, which is a contradiction. Hence $f$ is bounded above.

Put $M=\sup\{f(x)\mid x\in[a,b]\}$. This is a finite real number. Since $M-1/n$ is not an upper bound, for each $n\in\mathbb{N}$ there is $x_n\in[a,b]$ such that

$$
M-\frac1n<f(x_n)\le M.
$$

Again take a convergent subsequence $x_{n_k}\to x_{\max}\in[a,b]$. :span[The two bounds give $f(x_{n_k})\to M$ by the squeeze principle. By continuity, $f(x_{\max})=M$.]{class="pending-review"}

:span[Apply the same argument to the continuous function $-f$. It attains its maximum at some $x_{\min}\in[a,b]$, so $-f(x)\le-f(x_{\min})$ for every $x\in[a,b]$. Thus $f$ is bounded below and attains its minimum at $x_{\min}$.]{class="pending-review"} ◻

:::

[^52]

:::notes{id="footnotes-51"}

[^52]: :span[Where should a ferry land? For each point on a straight stretch of shore, add the sailing time to that point and the walking time from there to a fixed destination. With straight paths and constant positive speeds the total varies continuously. If both ends of the stretch are allowed, a fastest route exists.]{class="pending-review"}

:::

### Limits at infinity and global minima {id="limits-at-infinity-and-global-minima"}

:::div{class="pending-review"}

On an unbounded interval, inputs whose outputs approach the infimum may escape to infinity. For example, $f(x)=1/x$ on $[1,\infty)$ approaches zero without attaining it.

For an interval $I$ unbounded above, $f(x)\to L$ as $x\to+\infty$ means that for each $\varepsilon>0$ there is an $A\in\mathbb{R}$ such that

$$
x\in I,\quad x>A\quad\Longrightarrow\quad |f(x)-L|<\varepsilon.
$$

For $1/x$ we can take $A=1/\varepsilon$. For $x\to-\infty$ on an interval unbounded below, use $x<A$ instead.

The output can also grow without bound. For $f(x)\to+\infty$, we require that for every $M\in\mathbb{R}$ we can restrict the inputs sufficiently far along the interval to ensure $f(x)>M$. For $f(x)\to-\infty$ we require $f(x)<M$ instead. At a finite endpoint the same output conditions apply to inputs sufficiently close to the endpoint from within the interval.

If $f(x)\to+\infty$ as $x\to+\infty$ and as $x\to-\infty$, a sequence of inputs giving nearly minimal values must stay bounded. The next exercise gives a concrete condition that forces this growth.

:::

::statement{key="ps05:coercive-minimum"}

## 5.3 Intermediate value theorem {id="sec:analysis-i:intermediate-value-theorem"}

::::div{class="pending-review"}

We now know the lowest and highest points reached by a continuous function on a closed bounded interval. Can the graph miss a horizontal line between these heights? [^53]

:::notes{id="footnotes-52"}

[^53]: Bolzano’s 1817 title announces his aim of proving the existence of a real root between opposite-sign values by analysis, without relying on a drawn curve ([Bolzano 1817](/notes/maths-analysis/references/#ref-Bolzano1817)). The result therefore ties continuity to completeness. Today it underlies existence arguments and the bracketing step in numerical root finding.

:::

::::

:::div{id="thm:analysis-i:intermediate-value" class="result theorem"}

**Theorem 5.3.1 (Intermediate value theorem).** Let $a<b$ be real numbers and let $f:[a,b]\to\mathbb{R}$ be continuous. Write

$$
m=\min_{x\in[a,b]}f(x),\qquad
    M=\max_{x\in[a,b]}f(x).
$$

For every $y_0\in[m,M]$, there is $x_0\in[a,b]$ such that $f(x_0)=y_0$. In other words, the image of $[a,b]$ is the interval

$$
f([a,b])=[m,M].
$$

:::

[Figure 5.6](/notes/maths-analysis/analysis-i/continuity/#fig:continuity:intermediate-crossing) shows the central idea. Subtracting the desired value turns the problem into finding a zero.

:::::div{class="margin-figure"}

::::figure{id="fig:continuity:intermediate-crossing"}

[![The continuous function f reaches the intermediate level y\_0 at x\_0. Thus x\_0 is a zero of g=f-y\_0.](/notes/maths-analysis/figures/intermediate-crossing.svg){.tikz-diagram}](/notes/maths-analysis/figures/intermediate-crossing.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 5.6. The continuous function $f$ reaches the intermediate level $y_0$ at $x_0$. Thus $x_0$ is a zero of $g=f-y_0$.

:::

::::

:::::

:::div{class="proof"}

*Proof.* If $m=M$, the function is constant and the conclusion follows. The endpoint values $y_0=m$ and $y_0=M$ are already attained by [Theorem 5.2.1](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:extreme-value). Suppose that $m<y_0<M$. Choose $a_1,b_1\in[a,b]$ with $f(a_1)=m$ and $f(b_1)=M$, and first suppose that $a_1<b_1$. The continuous function $g(x)=f(x)-y_0$ satisfies

$$
g(a_1)=m-y_0<0,\qquad g(b_1)=M-y_0>0.
$$

Let

$$
S=\{x\in[a_1,b_1]\mid g(x)<0\},\qquad c=\sup S.
$$

The set $S$ contains $a_1$ and is bounded above by $b_1$, so $c$ exists and lies in $[a_1,b_1]$. Continuity and the strict endpoint signs give $a_1<c<b_1$.

If $g(c)<0$, continuity gives points just to the right of $c$ at which $g$ remains negative. Such a point belongs to $S$, contradicting that $c$ is an upper bound. If $g(c)>0$, continuity gives $\eta>0$ such that $g(x)>0$ whenever $x\in(c-\eta,c+\eta)\cap[a_1,b_1]$. The definition of the supremum gives an element of $S$ greater than $c-\eta$, again a contradiction. Hence $g(c)=0$, so $f(c)=y_0$.

If $b_1<a_1$, apply the same argument to $-g$ on $[b_1,a_1]$. Its left endpoint value is negative and its right endpoint value is positive, and a zero of $-g$ is also a zero of $g$. ◻

:::

[^54]

:::notes{id="footnotes-53"}

[^54]: :span[Must two opposite points on a circular track have the same temperature? Assume temperature varies continuously along the track at a fixed instant. Subtract the reading at one end of a diameter from the other. Turning the diameter halfway round reverses the sign, so somewhere the difference is zero.]{class="pending-review"}

:::

### Continuous images of connected sets {id="continuous-images-of-connected-sets"}

:::div{class="pending-review"}

There is a second way to rule out a missing value. It would split the image into two disjoint relatively open pieces. By [Definition 5.1.13](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:topological-continuity), their preimages would be open too. This would contradict the connectedness of $[a,b]$ proved in [Example 2.2.7](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#ex:analysis-i:connected-interval). The argument works for every connected space.

:::

:::div{id="thm:analysis-i:continuous-image-connected" class="result theorem"}

**Theorem 5.3.2 (Continuous images preserve connectedness).** Let $X$ and $Y$ be topological spaces and let $f:X\to Y$ be continuous and surjective. If $X$ is connected, then $Y$ is connected.

:::

:::div{class="proof"}

*Proof.* Suppose $Y$ is disconnected. Then it has a decomposition $Y=\widetilde O_1\cup\widetilde O_2$ into nonempty disjoint open sets. Consider their inverse images

$$
O_1=f^{-1}(\widetilde O_1),\qquad
    O_2=f^{-1}(\widetilde O_2).
$$

They are open in $X$ by continuity and nonempty by surjectivity. Taking inverse images of the union gives

$$
X=f^{-1}(Y)=O_1\cup O_2.
$$

Since $X$ is connected, there must be a point $x\in O_1\cap O_2$. Its image $f(x)$ then belongs to both $\widetilde O_1$ and $\widetilde O_2$. This contradicts the assumption that the two sets in $Y$ are disjoint. Consequently $Y$ is connected. ◻

:::

:::div{class="pending-review"}

Apply this result to a continuous $f:[a,b]\to\mathbb{R}$ with its image $f([a,b])$ as the codomain, equipped with the relative topology. This makes $f$ surjective and leaves it continuous, since the preimage of $f([a,b])\cap O$ is just $f^{-1}(O)$ for every open set $O\subseteq\mathbb{R}$. If an intermediate value $\gamma$ between two attained values were missing, the intersections of the image with $(-\infty,\gamma)$ and $(\gamma,\infty)$ would give a partition into two nonempty relatively open sets. Connectedness rules out this partition. In particular the image of each closed subinterval $[s,t]\subseteq[a,b]$ has the same intermediate value property. This recovers the interval result of [Theorem 5.3.1](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:intermediate-value).

:::

### Roots as an application {id="roots-as-an-application"}

:span[The intermediate value theorem gives existence of a solution to $f(x)=c$ whenever two outputs bracket $c$. To obtain uniqueness in the power example below, we also need to know how the outputs are ordered.]{class="pending-review"}

:::div{id="thm:analysis-i:monotone-functions" class="result definition"}

**Definition 5.3.3 (Monotone functions).** A function $f:I\to\mathbb{R}$ is *nondecreasing* if $x<y$ implies $f(x)\le f(y)$, and *nonincreasing* if $x<y$ implies $f(x)\ge f(y)$. It is *monotone* if it has either property. Replacing these weak inequalities by strict inequalities defines *strictly increasing* and *strictly decreasing* functions. These two cases are called *strictly monotone*.

:::

:::div{id="ex:continuity:roots-by-intermediate-value" class="result example"}

**Example 5.3.4 (Reaching every nonnegative value with a power).** Let $n\in\mathbb{N}$ and consider $f(x)=x^n$ for $x\ge0$. This function is continuous and strictly increasing, with $f(0)=0$ and $f(x)\to\infty$ as $x\to\infty$. For any $c>0$, choose $A>0$ with $A^n>c$. On $[0,A]$, the function takes every value in $[0,A^n]$. Thus there is $b\in[0,A]$ with $b^n=c$, and $b=c^{1/n}$. Every nonnegative real number therefore has an $n$th root. Strict increase gives uniqueness. This is an alternative existence argument to [Theorem 1.9.1](/notes/maths-analysis/analysis-i/sets-and-foundations/#thm:analysis-i:positive-roots), whose earlier proof used completeness directly. The present argument uses continuity of $x^n$, without presupposing continuity of its inverse.

:::

::statement{key="ps05:interval-fixed-point"}

::statement{key="ps05:odd-polynomial-root"}

### Continuity of an inverse {id="continuity-of-an-inverse"}

:::div{class="pending-review"}

For each $c\ge0$ we have a unique solution $b=c^{1/n}$ to $b^n=c$ with $b\ge0$. Does a small change in $c$ produce a small change in $b$? We can answer this question for the inverse of any continuous strictly increasing function on a closed bounded interval.

:::

:::div{id="thm:analysis-i:continuous-inverse" class="result theorem"}

**Theorem 5.3.7 (Continuity of an increasing inverse).** Let $a<b$ be real numbers and let $f:[a,b]\to\mathbb{R}$ be continuous and strictly increasing. Put $c=f(a)$ and $d=f(b)$. Then the inverse function

$$
g=f^{-1}:[c,d]\longrightarrow[a,b]
$$

is continuous.

:::

Strict increase makes $f$ injective, and [Theorem 5.3.1](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:intermediate-value) shows that its image is exactly $[c,d]$. Together these facts justify the existence of $g$. The graphs of $f$ and $g$ interchange their coordinates, as [Figure 5.7](/notes/maths-analysis/analysis-i/continuity/#fig:continuity:inverse-reflection) illustrates.

::::figure{id="fig:continuity:inverse-reflection"}

[![The graphs of y=x^2 and y=\\sqrt\{x\} for nonnegative inputs are reflections in y=x. A point (u,v) on one graph corresponds to (v,u) on the other.](/notes/maths-analysis/figures/inverse-reflection.svg){.tikz-diagram}](/notes/maths-analysis/figures/inverse-reflection.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 5.7. The graphs of $y=x^2$ and $y=\sqrt{x}$ for nonnegative inputs are reflections in $y=x$. A point $(u,v)$ on one graph corresponds to $(v,u)$ on the other.

:::

::::

:::div{class="proof"}

*Proof.* Suppose that $g$ is not continuous at $y_0\in[c,d]$, and put $x_0=g(y_0)$. By the failure of continuity, there are $\varepsilon_0>0$ and points $y_n\in[c,d]$ such that

$$
|y_n-y_0|<\frac1n,\qquad
      |g(y_n)-x_0|\ge\varepsilon_0.
$$

Set $x_n=g(y_n)$. Since $x_n\in[a,b]$, [Theorem 3.3.1](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#thm:analysis-i:bolzano-weierstrass) gives a subsequence $x_{n_k}\to x^*$:span[, with $x^*\in[a,b]$ by closedness]{class="pending-review"}. Continuity of $f$ yields

$$
y_{n_k}=f(x_{n_k})\longrightarrow f(x^*).
$$

But $y_{n_k}\to y_0$, so uniqueness of limits gives $f(x^*)=y_0=f(x_0)$. Injectivity of $f$ then gives $x^*=x_0$. This contradicts $|x_{n_k}-x_0|\ge\varepsilon_0$ for every $k$, since $x_{n_k}\to x_0$. Therefore $g$ is continuous at $y_0$. ◻

:::

The inverse of a continuous strictly decreasing function is continuous as well. Apply the theorem to $-f$, which is strictly increasing, and compose its continuous inverse with $y\mapsto-y$. Strict monotonicity is essential for an inverse to exist. A merely monotone function can take the same value at several inputs.

:::div{id="ex:continuity:rational-powers" class="result example"}

**Example 5.3.8 (Continuity of roots and rational powers).** For $n\in\mathbb{N}$, the root function $x\mapsto x^{1/n}$ is continuous for $x\ge0$. Indeed, for every $A>0$ the power map is a continuous, strictly increasing bijection from $[0,A]$ onto $[0,A^n]$. Its inverse is continuous by [Theorem 5.3.7](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:continuous-inverse). These intervals cover all nonnegative inputs, including relative continuity at zero.

For $m\in\mathbb{Z}$ and $n\in\mathbb{N}$, the rational power $x\mapsto x^{m/n}$ is also continuous on $(0,\infty)$. For positive $m$, it is continuous at zero as well. This follows by composing the root function with the integer power function, and taking a reciprocal when $m<0$.

:::

### Discontinuities of monotone functions {id="sec:analysis-i:monotone-discontinuities"}

:::div{class="pending-review"}

The inverse theorem used both continuity and strict increase. What can we say about continuity if we know only that a function is monotone? The step function in [Example 5.1.10](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:step-discontinuity) is nondecreasing and has a jump. On $[a,b]$ all the jumps of a nondecreasing function must fit within its total increase $f(b)-f(a)$. This limits how many jumps can exceed any given height.

:::

:::div{id="thm:analysis-i:monotone-discontinuities" class="result theorem"}

**Theorem 5.3.9 (Discontinuities of a monotone function).** A real-valued monotone function on a closed bounded interval $[a,b]$ has at most countably many points of discontinuity.

:::

::::::div{class="proof"}

*Proof.* Let $f$ be nondecreasing, and let $x_0\in(a,b)$.

:::div{class="pending-review"}

Since $f(a)\le f(x)\le f(b)$, the numbers

$$
L=\sup_{a\le x<x_0}f(x),\qquad
      R=\inf_{x_0<x\le b}f(x)
$$

exist. Given $\varepsilon>0$, choose $u<x_0<v$ with $f(u)>L-\varepsilon$ and $f(v)<R+\varepsilon$. For $u<x<x_0$, monotonicity gives $L-\varepsilon<f(u)\le f(x)\le L$. For $x_0<x<v$ we have $R\le f(x)\le f(v)<R+\varepsilon$. Thus $L$ and $R$ are the left-hand and right-hand limits at $x_0$.

:::

Monotonicity gives

$$
\lim_{x\to x_0^-}f(x)\le f(x_0)\le\lim_{x\to x_0^+}f(x).
$$

Thus $f$ is discontinuous at $x_0$ exactly when its jump

$$
J(x_0)=\lim_{x\to x_0^+}f(x)-\lim_{x\to x_0^-}f(x)
$$

is strictly positive, as in [Figure 5.8](/notes/maths-analysis/analysis-i/continuity/#fig:continuity:monotone-jump).

:::::div{class="margin-figure"}

::::figure{id="fig:continuity:monotone-jump"}

[![The nondecreasing function has different one-sided limits at x\_0. The filled point shows one possible choice of f(x\_0) between its limits.](/notes/maths-analysis/figures/monotone-jump.svg){.tikz-diagram}](/notes/maths-analysis/figures/monotone-jump.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 5.8. The nondecreasing function has different one-sided limits at $x_0$. The filled point shows one possible choice of $f(x_0)$ between its limits.

:::

::::

:::::

For any $x'<x_0<x''$ in $[a,b]$, monotonicity gives

$$
f(x')\le \lim_{x\to x_0^-}f(x)
    \le \lim_{x\to x_0^+}f(x)\le f(x'').
$$

Consequently $J(x_0)\le f(x'')-f(x')$.

Now let $x_1<\cdots<x_N$ be distinct interior points of discontinuity. Choose $y_0,\ldots,y_N$ with

$$
a\le y_0<x_1<y_1<x_2<\cdots<x_N<y_N\le b,
$$

as shown in [Figure 5.9](/notes/maths-analysis/analysis-i/continuity/#fig:continuity:separated-jumps). Applying the preceding bound with $x'=y_{i-1}$ and $x''=y_i$ gives

$$
\begin{aligned}
    \sum_{i=1}^N J(x_i)
      &\le\sum_{i=1}^N\bigl(f(y_i)-f(y_{i-1})\bigr)\\
      &=f(y_N)-f(y_0)\le f(b)-f(a).
  
\end{aligned}
$$

::::figure{id="fig:continuity:separated-jumps"}

[![ Three jumps of a nondecreasing function. The shaded band of height J(x\_i) fits between f(y\_\{i-1\}) and f(y\_i). The bands have disjoint interiors, so their heights add up to at most f(y\_3)-f(y\_0).](/notes/maths-analysis/figures/separated-jumps.svg){.tikz-diagram}](/notes/maths-analysis/figures/separated-jumps.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 5.9. :span[ Three jumps of a nondecreasing function. The shaded band of height $J(x_i)$ fits between $f(y_{i-1})$ and $f(y_i)$. The bands have disjoint interiors, so their heights add up to at most $f(y_3)-f(y_0)$.]{class="pending-review"}

:::

::::

If each jump is at least $\delta>0$, then

$$
N\delta\le\sum_{i=1}^N J(x_i)\le f(b)-f(a).
$$

Hence there can be at most $(f(b)-f(a))/\delta$ such points.

Let $S_n$ be the set of interior points where $J(x)\ge 1/n$. Each $S_n$ is finite by the preceding estimate. Every interior discontinuity has a positive jump and therefore belongs to at least one $S_n$. The set of all interior discontinuities is

$$
S=\bigcup_{n=1}^{\infty}S_n.
$$

A countable union of finite sets is at most countable :span[by [Proposition 1.1.5](/notes/maths-analysis/analysis-i/sets-and-foundations/#thm:analysis-i:countable-union)]{class="pending-review"}. Including the two possible endpoint discontinuities preserves this property. If $f$ is nonincreasing, apply the preceding argument to $-f$, whose discontinuities are the same as those of $f$. ◻

::::::

Thus a monotone function is continuous outside an at most countable exceptional set. :span[We can cover it by the same method as in [Exercise 1.10.6](/notes/maths-analysis/analysis-i/sets-and-foundations/#ex:ps03:rational-interval-cover).]{class="pending-review"} If these exceptional points are enumerated as $z_n$, then for every $\varepsilon>0$ they can be covered by open intervals centred at $z_n$ with lengths $\varepsilon/2^{n+1}$ for $n\ge1$. Their total length is less than $\varepsilon$. A set that can be covered in this way by intervals of arbitrarily small total length has measure zero. A monotone function is therefore continuous *almost everywhere*.

## 5.4 Uniform continuity {id="sec:analysis-i:uniform-continuity"}

:span[Suppose we want to sample a continuous function at equally spaced points. How fine must the spacing be to keep the variation in every gap below $\varepsilon$?]{class="pending-review"} For continuity at a single point $c$, the choice of $\delta$ may depend on $c$ as well as $\varepsilon$. Uniform continuity asks for one $\delta$ that works throughout the domain.

:::div{id="web:sections/analysis-i/05-continuity/04-uniform-continuity:460" class="result definition"}

**Definition 5.4.1 (Uniform continuity).** A function $f:I\to\mathbb{R}$ is *uniformly continuous* on $I$ if for every $\varepsilon>0$ there is a $\delta>0$ such that

$$
\text{for all }x,y\in I,\quad
    |x-y|<\delta\ \Longrightarrow\ |f(x)-f(y)|<\varepsilon.
$$

The same $\delta$ must work throughout $I$.

:::

[Figure 5.10](/notes/maths-analysis/analysis-i/continuity/#fig:continuity:uniform-versus-nonuniform) compares the square function on two domains, keeping the output tolerance fixed at $\varepsilon_0=1$.

::::figure{id="fig:continuity:uniform-versus-nonuniform"}

[![ The same parabola at identical coordinate scales. Every shaded window has width 1/4 and height 1. On \[0,2\], one input tolerance works throughout. Farther along \\mathbb\{R\}, input gaps 1/3 and 1/6 still give output gaps above 2.](/notes/maths-analysis/figures/uniform-versus-nonuniform.svg){.tikz-diagram}](/notes/maths-analysis/figures/uniform-versus-nonuniform.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 5.10. The same parabola at identical coordinate scales. Every shaded window has width $1/4$ and height $1$. On $[0,2]$, one input tolerance works throughout. Farther along $\mathbb{R}$, input gaps $1/3$ and $1/6$ still give output gaps above $2$.

:::

::::

For $f(x)=x^2$ on $[0,2]$,

$$
|x^2-y^2|=|x-y||x+y|\le4|x-y|,
$$

so the single choice $\delta=\varepsilon/4$ works for every pair of inputs. The shaded windows use $\varepsilon_0=1$ and $\delta=1/4$.

On $\mathbb{R}$, take $x_n=n$ and $y_n=n+1/n$. Then

$$
|x_n-y_n|=\frac1n\longrightarrow0,
  \qquad |x_n^2-y_n^2|=2+\frac1{n^2}>2.
$$

Keep $\varepsilon_0=1$ fixed. Whatever $\delta>0$ is chosen, taking $n>1/\delta$ gives inputs closer than $\delta$ whose outputs are more than $1$ apart. This is the failure of uniform continuity. Continuity at each point allows the input tolerance to shrink as the point moves.

:span[In this example the pairs escape to infinity. On a closed bounded interval every sequence of such pairs has a subsequence whose two coordinates converge in the interval. If the gaps shrink to zero the two limits must coincide.]{class="pending-review"}

:::div{id="thm:analysis-i:heine-cantor" class="result theorem"}

**Theorem 5.4.2 (Heine–Cantor).** Every continuous function on a closed bounded interval $[a,b]$ is uniformly continuous there.

:::

::::::div{class="proof"}

*Proof.* Suppose otherwise. Then there is some $\varepsilon_0>0$ such that for every $n\in\mathbb{N}$ we can choose $x_n,y_n\in[a,b]$ with

$$
|x_n-y_n|<\frac1n,
    \qquad |f(x_n)-f(y_n)|\ge\varepsilon_0.
$$

By [Theorem 3.3.1](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#thm:analysis-i:bolzano-weierstrass), $(x_n)$ has a convergent subsequence $(x_{n_k})$. Apply the theorem again to the bounded sequence $(y_{n_k})$ to obtain a convergent subsequence $(y_{n_{k_i}})$. With these same indices, $(x_{n_{k_i}})$ still converges. Write

$$
x_{n_{k_i}}\longrightarrow x_0,
    \qquad y_{n_{k_i}}\longrightarrow y_0.
$$

:::::div{class="margin-figure"}

::::figure{id="fig:continuity:paired-subsequences"}

[![Each row pairs terms with the same index. Their separation tends to zero, so the two convergent subsequences have the same limit. The selection continues beyond the three pairs drawn.](/notes/maths-analysis/figures/paired-subsequences.svg){.tikz-diagram}](/notes/maths-analysis/figures/paired-subsequences.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 5.11. Each row pairs terms with the same index. Their separation tends to zero, so the two convergent subsequences have the same limit. The selection continues beyond the three pairs drawn.

:::

::::

:::::

Both limits belong to $[a,b]$, since every selected term lies between $a$ and $b$. Moreover,

$$
|x_{n_{k_i}}-y_{n_{k_i}}|
    <\frac1{n_{k_i}}\longrightarrow0,
$$

so $x_0=y_0$. By continuity and [Theorem 5.1.5](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:sequential-continuity),

$$
|f(x_{n_{k_i}})-f(y_{n_{k_i}})|
    \longrightarrow |f(x_0)-f(y_0)|=0.
$$

This contradicts the lower bound $\varepsilon_0$ on every one of these differences. ◻

::::::

[^55]

:::notes{id="footnotes-54"}

[^55]: Heine’s 1872 *Elemente der Functionenlehre* establishes uniform continuity on a closed interval  ([Heine 1872](/notes/maths-analysis/references/#ref-Heine1872)). The key advance is one input tolerance that works across the whole interval. This links local continuity with compactness and supports uniform approximation and integration. The paired name should not be read as a coauthored paper. See [Figure 5.12](/notes/maths-analysis/analysis-i/continuity/#fig:portrait:heine).

:::

:::::div{class="margin-figure"}

::::figure{id="fig:portrait:heine"}

![Eduard Heine](/notes/maths-analysis/figures/heine.jpg)

:::figcaption

Figure 5.12. Eduard Heine. ([MacTutor History of Mathematics n.d.f](/notes/maths-analysis/references/#ref-PortraitHeine); [Bookofproofs contributors, n.d.](/notes/maths-analysis/references/#ref-BookofproofsPortraits))

:::

::::

:::::

The indices in the proof matter. We first select a convergent subsequence of the $x_n$, then refine its indices to make the corresponding $y_n$ converge too. We never separate the pairs. Their shrinking distance then forces the same limit, as [Figure 5.11](/notes/maths-analysis/analysis-i/continuity/#fig:continuity:paired-subsequences) illustrates.

### Piecewise linear approximation {id="piecewise-linear-approximation"}

:span[We can now choose a single spacing for the entire interval. Joining the sampled points gives a graph whose error we can control even between samples.]{class="pending-review"} Partition $[a,b]$ into

$$
a=x_0<x_1<\cdots<x_n=b.
$$

The partition is equally spaced when $x_k-x_{k-1}=(b-a)/n$ for $k=1,\ldots,n$.

:::div{id="web:sections/analysis-i/05-continuity/04-uniform-continuity:5085" class="result definition"}

**Definition 5.4.3 (Piecewise linear function).** A function $g:[a,b]\to\mathbb{R}$ is *piecewise linear* if, on each interval $[x_{k-1},x_k]$, it agrees with an affine function $L_k(x)=\alpha_k+\beta_kx$.

:::

To approximate a continuous function $f$, join its successive values $(x_k,f(x_k))$ by straight segments. On $[x_{k-1},x_k]$ the slope is

$$
m_k=\frac{f(x_k)-f(x_{k-1})}{x_k-x_{k-1}},
$$

and the segment is given by

$$
g(x)=f(x_{k-1})
    +\frac{f(x_k)-f(x_{k-1})}{x_k-x_{k-1}}(x-x_{k-1}).
$$

The pieces agree at the partition points, since $g(x_k)=f(x_k)$. The curved graph and its straight interpolating segments are shown in [Figure 5.13](/notes/maths-analysis/analysis-i/continuity/#fig:continuity:polygonal-approximation).

:::::div{class="margin-figure"}

::::figure{id="fig:continuity:polygonal-approximation"}

[![The black curve is f(x)=1+x^2/4 on \[0,2\]. The two gray segments interpolate equally spaced values. Refining the partition makes the whole polygonal graph close to the curve.](/notes/maths-analysis/figures/polygonal-approximation.svg){.tikz-diagram}](/notes/maths-analysis/figures/polygonal-approximation.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 5.13. The black curve is $f(x)=1+x^2/4$ on $[0,2]$. The two gray segments interpolate equally spaced values. Refining the partition makes the whole polygonal graph close to the curve.

:::

::::

:::::

:::div{id="thm:analysis-i:polygonal-approximation" class="result proposition"}

**Proposition 5.4.4 (Piecewise linear approximation).** If $f:[a,b]\to\mathbb{R}$ is continuous, then for every $\varepsilon>0$ there is a piecewise linear function $g$ such that

$$
\text{for every }x\in[a,b],\quad |f(x)-g(x)|<\varepsilon.
$$

:::

:::div{class="proof"}

*Proof.* By [Theorem 5.4.2](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:heine-cantor), choose $\delta>0$ so that points less than $\delta$ apart have function values less than $\varepsilon$ apart. Choose an equally spaced partition with $(b-a)/n<\delta$, and let $g$ be the interpolant above.

If $x\in[x_{k-1},x_k]$, put $t=(x-x_{k-1})/(x_k-x_{k-1})$. Then $0\le t\le1$ and

$$
g(x)=(1-t)f(x_{k-1})+tf(x_k).
$$

Both endpoints are less than $\delta$ from $x$, so

$$
\begin{aligned}
    |f(x)-g(x)|
      &\le (1-t)|f(x)-f(x_{k-1})|
        +t|f(x)-f(x_k)|\\
      &< (1-t)\varepsilon+t\varepsilon=\varepsilon.
  
\end{aligned}
$$

The same partition works for every $x\in[a,b]$, as required. ◻

:::

:span[The segment slopes $m_k$ suggest a further question. If we fix one endpoint and bring the other towards it, do the slopes approach a limit? This is the question of differentiability in [§ 6.1](/notes/maths-analysis/analysis-i/differentiation-and-applications/#sec:analysis-i:differentiation).]{class="pending-review"} The construction also motivates integration. A piecewise linear function can be treated one segment at a time, turning its integral into a finite sum. We return to this idea in [Chapter 7](/notes/maths-analysis/analysis-i/riemann-integration/#ch:analysis-i:riemann-integration). [^56]

:::notes{id="footnotes-55"}

[^56]: :span[A map stores a trail’s elevation at evenly spaced distances and joins the readings by line segments. If the elevation varies by less than a metre over every stretch shorter than $\delta$, a spacing below $\delta$ keeps the entire elevation profile within a metre of the true one.]{class="pending-review"}

:::

### Exercises on uniform continuity {id="exercises-on-uniform-continuity"}

:span[Which conclusions survive if we remove an endpoint, or allow the interval to be unbounded? In the first exercise, a common spacing still lets us cross the interval in a bounded number of steps.]{class="pending-review"}

::statement{key="ps05:uniform-continuity-boundedness"}

::statement{key="ps05:square-not-uniformly-continuous"}

[^57]

:::notes{id="footnotes-56"}

[^57]: Lipschitz’s 1864 study of trigonometric expansions uses a quantitative condition on changes in function values  ([Lipschitz 1864](/notes/maths-analysis/references/#ref-Lipschitz1864)). The linear bound in the following exercise is a particularly useful regularity condition. It supplies an explicit uniform-continuity estimate and later controls uniqueness and stability questions for differential equations. See [Figure 5.14](/notes/maths-analysis/analysis-i/continuity/#fig:portrait:lipschitz).

:::

:::::div{class="margin-figure"}

::::figure{id="fig:portrait:lipschitz"}

![Rudolf Lipschitz](/notes/maths-analysis/figures/lipschitz.jpg)

:::figcaption

Figure 5.14. Rudolf Lipschitz. ([MacTutor History of Mathematics n.d.z](/notes/maths-analysis/references/#ref-PortraitLipschitz); [Bookofproofs contributors, n.d.](/notes/maths-analysis/references/#ref-BookofproofsPortraits))

:::

::::

:::::

::statement{key="ps05:lipschitz-continuity"}

## 5.5 The exponential and logarithm {id="sec:analysis-i:exponential-and-logarithm"}

:::div{class="pending-review"}

In [§ 4.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#sec:analysis-i:real-power-series-tests) we defined $2^{\sqrt2}$ using rational exponents below $\sqrt2$. What if we approximate $\sqrt2$ from above? To see why both approaches give the same value, we will construct a continuous function $E$ with $E(x+y)=E(x)E(y)$. Its inverse will let us choose any positive base.

:::

### The exponential series {id="the-exponential-series"}

Consider the polynomials and their limiting series

$$
E_N(x)=\sum_{k=0}^{N}\frac{x^k}{k!},\qquad
  E(x)=\sum_{k=0}^{\infty}\frac{x^k}{k!}.
$$

For fixed $x\ne0$, the absolute successive-term ratio is

$$
\frac{|x|^{k+1}/(k+1)!}{|x|^k/k!}
  =\frac{|x|}{k+1}\longrightarrow0.
$$

The ratio test :span[in [Theorem 4.2.5](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#thm:analysis-i:ratio-test)]{class="pending-review"} proves absolute convergence for every such $x$. At $x=0$, only the constant term remains, so $E(0)=1$. :span[At $x=1$ we recover the factorial series for $e$ from [§ 1.10](/notes/maths-analysis/analysis-i/sets-and-foundations/#sec:analysis-i:denseness). The factorials also give us the addition law. Multiplying two of these series brings the binomial coefficients into the calculation.]{class="pending-review"}

:::div{id="thm:analysis-i:exponential-properties" class="result theorem"}

**Theorem 5.5.1 (The exponential function).** The series $E(x)=\sum_{n=0}^{\infty}x^n/n!$ defines a continuous, strictly increasing bijection from $\mathbb{R}$ onto $(0,\infty)$. It satisfies

$$
E(0)=1,\qquad E(1)=e,\qquad E(x+y)=E(x)E(y),
$$

and

$$
E(-x)=\frac1{E(x)},\qquad
    \lim_{x\to\infty}E(x)=+\infty,\qquad
    \lim_{x\to-\infty}E(x)=0.
$$

:::

::::div{class="proof"}

*Proof.* :span[The series for $E(x)$ and $E(y)$ converge absolutely.]{class="pending-review"} By [Theorem 4.4.4](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#thm:analysis-i:absolute-cauchy-product), their product is the series whose $n$th coefficient is

$$
\sum_{k=0}^{n}\frac{x^ky^{n-k}}{k!(n-k)!}
      =\frac1{n!}\sum_{k=0}^{n}\binom nk x^ky^{n-k}
      =\frac{(x+y)^n}{n!}.
$$

The finite binomial theorem therefore gives $E(x)E(y)=E(x+y)$. Taking $y=-x$ gives $E(x)E(-x)=1$, so neither factor is zero. Also $E(x)=E(x/2)^2>0$.

:::div{class="pending-review"}

The addition law reduces continuity at any $x$ to continuity at zero. For $|h|\le1$, absolute convergence gives

$$
|E(h)-1|\le\sum_{k=1}^\infty\frac{|h|^k}{k!}
        \le |h|\sum_{k=1}^\infty\frac1{k!}=(e-1)|h|.
$$

Thus $E(x+h)-E(x)=E(x)(E(h)-1)\to0$ as $h\to0$.

:::

If $h>0$, the series gives $E(h)\ge1+h>1$. Hence $E(x+h)=E(x)E(h)>E(x)$, proving strict increase. For $x\ge0$, the same bound $E(x)\ge1+x$ gives divergence to $+\infty$. The reciprocal identity gives the limit zero at $-\infty$. Continuity and [Theorem 5.3.1](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:intermediate-value) now show that every positive value is attained, and strict increase gives uniqueness. ◻

::::

### The logarithm and real powers {id="the-logarithm-and-real-powers"}

:span[For a given $a>0$ we can now solve $E(x)=a$ uniquely. The solution is the exponent we need to change the base from $e$ to $a$.]{class="pending-review"}

:::div{id="thm:analysis-i:logarithm-real-powers" class="result definition"}

**Definition 5.5.2 (Natural logarithm and positive-base powers).** The *natural logarithm* is the inverse function $\ln:(0,\infty)\to\mathbb{R}$ of $E$. We write :span[$e^x=\exp(x)=E(x)$]{class="pending-review"}, and for a positive base $a$ and real exponent $r$ define

$$
a^r=E(r\ln a).
$$

:::

The inverse is continuous by [Theorem 5.3.7](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:continuous-inverse), applied on closed subintervals of $\mathbb{R}$, and is strictly increasing. Its defining identities and endpoint limits are

$$
\begin{gathered}
    \ln(e^x)=x,\qquad e^{\ln t}=t\quad(t>0),\\
    \ln1=0,\qquad \ln e=1,\\
    \lim_{t\to0^+}\ln t=-\infty,\qquad
    \lim_{t\to\infty}\ln t=+\infty.
  \end{gathered}
$$

For the endpoint limits, compare $t$ with $E(A)$ for any fixed real $A$ and use the strict increase of the inverse.

For $u,v>0$, the addition law gives $E(\ln u+\ln v)=uv$. Applying the inverse, and then using the reciprocal identity, proves

$$
\ln(uv)=\ln u+\ln v,\qquad
  \ln(u/v)=\ln u-\ln v.
$$

The definition of powers consequently gives, for $a,b>0$ and $r,s\in\mathbb{R}$,

$$
\begin{gathered}
    a^0=1,\qquad a^{r+s}=a^ra^s,\qquad
    \ln(a^r)=r\ln a,\\
    (a^r)^s=a^{rs},\qquad (ab)^r=a^rb^r.
  \end{gathered}
$$

For rational $r=m/n$, the positive number $E(r\ln a)$ has $n$th power $a^m$, so uniqueness of positive roots identifies it with the earlier rational power. The real-exponent definition therefore extends that construction. Continuity of $E$ and $\ln$ makes $a^r$ continuous in each variable on its domain. As a function of $r$ it is strictly increasing for $a>1$, constant for $a=1$, and strictly decreasing for $0<a<1$, according to the sign of $\ln a$.

:::div{class="pending-review"}

For an integer $n\ge1$ and $s>0$, the two definitions of $n^s$ agree. Indeed, $E(s\ln n)$ bounds all the powers $n^q$ with $0\le q\le s$ rational. By [Theorem 1.10.4](/notes/maths-analysis/analysis-i/sets-and-foundations/#thm:analysis-i:rational-density) we can choose such $q$ arbitrarily close to $s$. Continuity gives $n^q=E(q\ln n)\to E(s\ln n)$ as $q\to s$, so no smaller upper bound is possible. At $s=0$ both definitions give $1$, and for $s<0$ both give the reciprocal of $n^{-s}$.

In particular, for any sequence of rationals $q_k\to\sqrt2$, continuity gives $2^{q_k}\to 2^{\sqrt2}$, even if some or all of the $q_k$ exceed $\sqrt2$.

For fixed $r>0$, as $a\to0^+$ we have $r\ln a\to-\infty$ and hence $a^r\to0$. Defining $0^r=0$ for $r>0$ extends this power function continuously to the endpoint.

:::

:span[The next exercises recover the laws of powers directly from the addition law and continuity of $E$.]{class="pending-review"}

::statement{key="ps06:arbitrary-base-exponential"}

::statement{key="ps06:exponential-scaling"}

::statement{key="ps06:logarithm-power-law"}

### Exponential and logarithmic limits {id="exponential-and-logarithmic-limits"}

:span[For $x>0$ each term of the exponential series gives a lower bound on its sum. How does this compare the growth of $e^x$ with that of a fixed power of $x$? The same comparison arises in the second exercise when we write $x=e^{-t}$ and let $t\to\infty$.]{class="pending-review"}

::statement{key="ps06:exponential-dominates-powers"}

::statement{key="ps06:logarithmic-boundary-limit"}
