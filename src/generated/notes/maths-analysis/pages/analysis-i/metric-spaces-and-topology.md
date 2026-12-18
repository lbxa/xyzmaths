---
title: "Metric spaces and topology"
group: "Part I"
order: 7
part: "Part I"
chapter: 2
page: "63"
outline: [{"id": "sec:analysis-i:metric-spaces", "title": "2.1 Metric spaces", "level": 2}, {"id": "distance-and-convergence", "title": "Distance and convergence", "level": 3}, {"id": "normed-spaces", "title": "Normed spaces", "level": 3}, {"id": "bounded-metrics", "title": "Bounded metrics", "level": 3}, {"id": "sec:analysis-i:open-closed-and-compact-sets", "title": "2.2 Open, closed, and compact sets", "level": 2}, {"id": "neighbourhoods-and-interior-points", "title": "Neighbourhoods and interior points", "level": 3}, {"id": "topological-spaces-and-relative-openness", "title": "Topological spaces and relative openness", "level": 3}, {"id": "connectedness", "title": "Connectedness", "level": 3}, {"id": "compactness-through-sequences", "title": "Compactness through sequences", "level": 3}, {"id": "sec:analysis-i:limit-points", "title": "2.3 Limit points", "level": 2}, {"id": "sec:analysis-i:heine-borel-theorem", "title": "2.4 Heine–Borel theorem", "level": 2}, {"id": "compact-sets-on-the-real-line", "title": "Compact sets on the real line", "level": 3}, {"id": "open-covers", "title": "Open covers", "level": 3}]
---

# Chapter 2. Metric spaces and topology {id="ch:analysis-i:metric-spaces-and-topology"}

## 2.1 Metric spaces {id="sec:analysis-i:metric-spaces"}

A metric abstracts the distance properties used on the real line, so that convergence can also be studied for points, sequences, and functions. [^27]

:::notes{id="footnotes-25"}

[^27]: Fréchet’s 1906 thesis studies convergence in collections of mathematical objects, including functions ([Fréchet 1906](/notes/maths-analysis/references/#ref-Frechet1906)). Its abstract distance framework helped move analysis beyond individual real or complex variables. Metric spaces provide a common language for approximation, continuity, and functional analysis. See [Figure 2.1](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#fig:portrait:frechet).

:::

:::::div{class="margin-figure"}

::::figure{id="fig:portrait:frechet"}

![Maurice Fréchet](/notes/maths-analysis/figures/frechet.jpg)

:::figcaption

Figure 2.1. Maurice Fréchet. ([MacTutor History of Mathematics n.d.w](/notes/maths-analysis/references/#ref-PortraitFrechet); [Bookofproofs contributors, n.d.](/notes/maths-analysis/references/#ref-BookofproofsPortraits))

:::

::::

:::::

### Distance and convergence {id="distance-and-convergence"}

:::div{id="thm:analysis-i:metric-space" class="result definition"}

**Definition 2.1.1 (Metric space).** Let $X$ be a nonempty set. A *metric* on $X$ is a function $\rho:X\times X\to[0,\infty)$ satisfying the following properties for all $x,y,z\in X$.

1.  $\rho(x,y)=0$ if and only if $x=y$.

2.  $\rho(x,y)=\rho(y,x)$.

3.  $\rho(x,y)\le\rho(x,z)+\rho(z,y)$.

The pair $(X,\rho)$ is called a *metric space*.

:::

The usual distance on $\mathbb{R}$ is $\rho(x,y)=|x-y|$. The three axioms express definiteness, symmetry, and the triangle inequality. The same axioms work even when the points of $X$ are functions or vectors instead of real numbers.

:::div{id="thm:analysis-i:complete-metric-space" class="result definition"}

**Definition 2.1.2 (Convergence and completeness in a metric space).** A sequence $(x_n)$ in $(X,\rho)$ converges to a point $x\in X$ if $\rho(x_n,x)\to0$ as $n\to\infty$. It is a *Cauchy sequence* if for every $\varepsilon>0$ there is an $N\in\mathbb{N}$ such that

$$
\rho(x_m,x_n)<\varepsilon
    \qquad (m,n\ge N).
$$

The metric space is *complete* if every Cauchy sequence in $X$ converges to a point of $X$.

:::

In particular, $\mathbb{R}$ with its usual distance is a complete metric space by the Cauchy criterion in [§ 1.7](/notes/maths-analysis/analysis-i/sets-and-foundations/#sec:analysis-i:completeness-equivalences). [^28]

:::notes{id="footnotes-26"}

[^28]: :span[In 1950 Hamming measured the distance between two binary words by counting the positions where they differ ([Hamming 1950, sec. 5](/notes/maths-analysis/references/#ref-Hamming1950)). Suppose the only messages are $000$ and $111$. If at most one bit flipped, a receiver who reads $101$ knows the sender wrote $111$. It takes two changes to reach $000$.]{class="pending-review"}

:::

### Normed spaces {id="normed-spaces"}

When $X$ is a vector space, a norm measures the size of each vector relative to the origin. Subtracting two vectors then gives a way to measure their distance.

:::div{id="thm:analysis-i:normed-space" class="result definition"}

**Definition 2.1.3 (Normed space).** Let $X$ be a vector space over $\mathbb{R}$ or $\mathbb{C}$. A *norm* on $X$ assigns a nonnegative number $\|x\|$ to each $x\in X$ and satisfies

$$
\begin{aligned}
    \|x\|=0&\quad\Longleftrightarrow\quad x=0,\\
    \|cx\|&=|c|\|x\|,\\
    \|x+y\|&\le\|x\|+\|y\|
  
\end{aligned}
$$

for all $x,y\in X$ and all scalars $c$. The pair $(X,\|\cdot\|)$ is a *normed space*.

:::

:::div{id="thm:analysis-i:norm-induced-metric" class="result proposition"}

**Proposition 2.1.4 (The metric induced by a norm).** Every norm on $X$ induces a metric given by

$$
\rho(x,y)=\|x-y\|.
$$

:::

::::div{class="pending-review"}

:::div{class="proof"}

*Proof.* The condition $\|x-y\|=0$ is equivalent to $x=y$. Homogeneity with scalar $-1$ gives $\|x-y\|=\|y-x\|$. Finally, the norm triangle inequality yields

$$
\|x-y\|=\|(x-z)+(z-y)\|
      \le\|x-z\|+\|z-y\|.
$$

Thus $\rho$ satisfies the metric axioms. ◻

:::

::::

::statement{key="ps12:discrete-metric"}

### Bounded metrics {id="bounded-metrics"}

A metric space $(X,\rho)$ is *bounded* if there is a point $x_0\in X$ and a finite $M>0$ such that $\rho(x,x_0)\le M$ for every $x\in X$. In a nonzero normed space, for any $x\ne0$ the vectors $cx$ satisfy $\|cx\|=|c|\|x\|\to\infty$ as $c$ tends to infinity. The metric induced by its norm therefore makes the whole space unbounded.

:::div{id="ex:analysis-i:bounded-transformed-metric" class="result example"}

**Example 2.1.6 (Constructing a bounded metric).** Given any metric space $(X,\rho)$, define

$$
d(x,y)=\frac{\rho(x,y)}{1+\rho(x,y)}.
$$

Then $d$ is a metric on $X$ and $d(x,y)<1$ for all $x,y\in X$. Thus every metric space, including one whose underlying vector space is infinite-dimensional, admits a bounded metric. :span[In [Figure 2.2](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#fig:topology:bounded-distance), increasing the original distance from $1$ to $3$ moves the new distance only from $1/2$ to $3/4$.]{class="pending-review"}

:::

:::::div{class="margin-figure"}

::::figure{id="fig:topology:bounded-distance"}

[![ The rule F(t)=t/(1+t) preserves the order of distances. The gap to the dashed line is 1/(1+t).](/notes/maths-analysis/figures/bounded-distance.svg){.tikz-diagram}](/notes/maths-analysis/figures/bounded-distance.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 2.2. :span[The rule $F(t)=t/(1+t)$ preserves the order of distances. The gap to the dashed line is $1/(1+t)$.]{class="pending-review"}

:::

::::

:::::

:::div{class="proof"}

*Proof.* The quotient is nonnegative, symmetric, and zero exactly when $x=y$, so only the triangle inequality requires verification. Let $F(t)=t/(1+t)$ for $t\ge0$. This function is increasing, since $F(t)=1-1/(1+t)$. We will show that

$$
\frac{a+b}{1+a+b}
      \le\frac{a}{1+a}+\frac{b}{1+b}
    \qquad (a,b\ge0).
$$

For fixed $a\ge0$, introduce

$$
g(t)=\frac{t}{1+t}-\frac{a+t}{1+a+t}
      +\frac{a}{1+a},\qquad t\ge0.
$$

The desired inequality is $g(b)\ge0$. We have $g(0)=0$ and

$$
\begin{aligned}
    g'(t)&=\frac{1}{(1+t)^2}
      -\frac{1}{(1+a+t)^2}\ge0.
  
\end{aligned}
$$

The derivative sign criterion of [§ 6.2](/notes/maths-analysis/analysis-i/differentiation-and-applications/#sec:analysis-i:mean-value-theorems) therefore gives $g(b)\ge g(0)=0$. Applying the inequality with $a=\rho(x,z)$ and $b=\rho(z,y)$, we obtain

$$
\begin{aligned}
    d(x,y)&\le F(\rho(x,z)+\rho(z,y))\\
      &\le d(x,z)+d(z,y).
  
\end{aligned}
$$

Finally $t/(1+t)<1$ for every finite $t\ge0$, proving the claimed bound. ◻

:::

:::div{class="pending-review"}

The derivative sign criterion is established in Chapter 6. The same auxiliary function can be handled before differentiation. Subtracting the last two fractions in the expression for $g$ gives

$$
g(t)=\frac{t}{1+t}
      -\frac{t}{(1+a)(1+a+t)}\ge0,
$$

because $(1+a)(1+a+t)\ge1+t$.

:::

::statement{key="ps13:bounded-metric"}

## 2.2 Open, closed, and compact sets {id="sec:analysis-i:open-closed-and-compact-sets"}

### Neighbourhoods and interior points {id="neighbourhoods-and-interior-points"}

:::div{id="thm:analysis-i:open-ball" class="result definition"}

**Definition 2.2.1 (Open ball and interior point).** Let $(X,\rho)$ be a metric space. For $x\in X$ and $\delta>0$, its open ball of radius $\delta$, or $\delta$-neighbourhood, is

$$
N_\delta(x)=\{y\in X\mid \rho(y,x)<\delta\}.
$$

A point $x\in E\subseteq X$ is an *interior point* of $E$ if $N_\delta(x)\subseteq E$ for some $\delta>0$.

:::

An interior point leaves enough room for a whole neighbourhood within the set. [Figure 2.3](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#fig:topology:interior-neighbourhood) illustrates the distinction between the point, its neighbourhood, and the ambient space. [^29]

:::notes{id="footnotes-27"}

[^29]: :span[Imagine steering a circular robot through a room. The centre can lie inside the room while the rim scrapes a wall. If a whole open ball about the centre fits and its radius exceeds the robot’s, the robot has room to move a little in every direction.]{class="pending-review"}

:::

::::figure{id="fig:topology:interior-neighbourhood"}

[![ At left a ball fits inside E. At right, moving the centre from x to y leaves radius r=\\delta-\\rho(x,y). The two dashed boundaries touch in this Euclidean example. Both balls exclude the point of contact.](/notes/maths-analysis/figures/interior-neighbourhood.svg){.tikz-diagram}](/notes/maths-analysis/figures/interior-neighbourhood.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 2.3. :span[ At left a ball fits inside $E$. At right, moving the centre from $x$ to $y$ leaves radius $r=\delta-\rho(x,y)$. The two dashed boundaries touch in this Euclidean example. Both balls exclude the point of contact.]{class="pending-review"}

:::

::::

:::div{id="thm:analysis-i:metric-open-closed" class="result definition"}

**Definition 2.2.2 (Open and closed sets).** A subset $O\subseteq X$ is *open* if each point of $O$ is an interior point. A subset $K\subseteq X$ is *closed* if its complement $X\setminus K$ is open.

:::

On the real line the balls are just open intervals $N_\delta(x)=(x-\delta,x+\delta)$. In this way the metric-space definitions recover the neighbourhoods from [§ 1.9](/notes/maths-analysis/analysis-i/sets-and-foundations/#sec:analysis-i:denseness).

:::div{class="pending-review"}

Every open ball in a metric space is open. Indeed, if $y\in N_\delta(x)$, then $r=\delta-\rho(x,y)>0$. For $z\in N_r(y)$ the triangle inequality gives

$$
\rho(x,z)\le\rho(x,y)+\rho(y,z)
      <\rho(x,y)+r=\delta.
$$

Thus $N_r(y)\subseteq N_\delta(x)$, as in the right panel of [Figure 2.3](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#fig:topology:interior-neighbourhood).

:::

### Topological spaces and relative openness {id="topological-spaces-and-relative-openness"}

The collection of open sets describes which points possess whole neighbourhoods inside a set. We can retain this structure even in the absence of a distance function.

:::div{id="thm:analysis-i:topological-space" class="result definition"}

**Definition 2.2.3 (Topological space).** Let $X$ be a nonempty set. A *topology* on $X$ is a collection $\mathcal O$ of subsets of $X$ satisfying the following three conditions.

1.  :span[$\varnothing,X\in\mathcal O$.]{class="pending-review"}

2.  If $O_1,\ldots,O_k\in\mathcal O$, then $\bigcap_{i=1}^k O_i\in\mathcal O$.

3.  If $O_\alpha\in\mathcal O$ for all $\alpha\in A$, where $A$ is any index set, then $\bigcup_{\alpha\in A}O_\alpha\in\mathcal O$.

The pair $(X,\mathcal O)$ is a *topological space*. Its open sets are the members of $\mathcal O$.

:::

:::div{class="pending-review"}

Every metric space determines a topology through its open sets. For a point of a finite intersection of open sets, choose one permitted radius in each set and take their minimum. The resulting ball is contained in the intersection. For a point of any union, choose a ball in just one member containing that point.

:::

The finiteness requirement for intersections is essential.

:::div{class="pending-review"}

For example, each interval $(-1/n,1/n)$ is open in $\mathbb{R}$, whereas

$$
\bigcap_{n=1}^\infty(-1/n,1/n)=\{0\}
$$

is not open in $\mathbb{R}$.

:::

:::div{id="thm:analysis-i:relative-topology" class="result definition"}

**Definition 2.2.4 (Relative topology).** Let $(X,\mathcal O)$ be a topological space and let $E\subseteq X$ be nonempty. A set $G\subseteq E$ is *relatively open* in $E$ if $G=E\cap O$ for some $O\in\mathcal O$. The collection of these relatively open sets is the relative topology on $E$.

:::

For example, the sets relatively open in $[a,b]$ are the intersections of $[a,b]$ with open sets of $\mathbb{R}$. Near either endpoint a relative neighbourhood can thus reach the endpoint even though it contains no points outside $[a,b]$. :span[In [Figure 2.4](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#fig:topology:relative-interval), intersecting with $[a,b]$ keeps $a$ and discards everything to its left.]{class="pending-review"}

:::::div{class="margin-figure"}

::::figure{id="fig:topology:relative-interval"}

[![ For u\<a\<c\<b, the interval \[a,c) is open relative to E=\[a,b\]. The open set (u,c) supplies its neighbourhood at a.](/notes/maths-analysis/figures/relative-interval.svg){.tikz-diagram}](/notes/maths-analysis/figures/relative-interval.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 2.4. :span[For $u<a<c<b$, the interval $[a,c)$ is open relative to $E=[a,b]$. The open set $(u,c)$ supplies its neighbourhood at $a$.]{class="pending-review"}

:::

::::

:::::

::statement{key="ps13:equivalent-metrics"}

### Connectedness {id="connectedness"}

:::div{id="thm:analysis-i:connected-space" class="result definition"}

**Definition 2.2.6 (Connected space).** A topological space $X$ is *connected* if for any nonempty open sets $O_1,O_2$ satisfying $X=O_1\cup O_2$, one has $O_1\cap O_2\ne\varnothing$. Equivalently, $X$ cannot be partitioned into two nonempty open sets. A nonempty subset is connected if it is connected with its relative topology.

:::

:::div{id="ex:analysis-i:connected-interval" class="result example"}

**Example 2.2.7 (Connectedness of a closed real interval).** Every interval $[a,b]$ with $a<b$ is connected in the relative topology inherited from $\mathbb{R}$.

:::

::::div{class="proof"}

*Proof.* Suppose $[a,b]=O_1\cup O_2$, where $O_1$ and $O_2$ are disjoint, nonempty, relatively open sets. After interchanging their names if necessary, we have $a\in O_1$. Relative openness implies $[a,x]\subseteq O_1$ for $x$ sufficiently close to $a$. Consider the nonempty bounded set

$$
S=\{x\in[a,b]\mid [a,x]\subseteq O_1\}
$$

and let $c=\sup S$. This is a candidate for the first boundary between the two sets.

:::div{class="pending-review"}

For every $t\in[a,c)$ there is an $x\in S$ with $x>t$, by the defining property of a supremum. It follows that $[a,c)\subseteq O_1$.

:::

If $c\in O_1$, relative openness gives $\varepsilon>0$ with $(c-\varepsilon,c+\varepsilon)\cap[a,b]\subseteq O_1$. :span[If $c=b$, then $[a,c)\subseteq O_1$ and $c\in O_1$ imply $O_2=\varnothing$. If $c<b$, some $x>c$ satisfies $[a,x]\subseteq O_1$, contradicting that $c$ is an upper bound of $S$.]{class="pending-review"}

If $c\in O_2$, relative openness similarly gives a neighbourhood of $c$ contained in $O_2$. Here $c>a$ because $a\in O_1$ and the two sets are disjoint. Choose $x\in S$ in this neighbourhood on the left of $c$. Then $x\in O_1\cap O_2$, again a contradiction.

Both alternatives are impossible. Thus $[a,b]$ is connected. ◻

::::

Continuous maps preserve connectedness, as we will see in [§ 5.3](/notes/maths-analysis/analysis-i/continuity/#sec:analysis-i:intermediate-value-theorem).

### Compactness through sequences {id="compactness-through-sequences"}

:::div{id="thm:analysis-i:sequential-compactness" class="result definition"}

**Definition 2.2.8 (Sequential compactness).** A subset $K$ of a metric space is *sequentially compact* if every sequence $(x_n)$ in $K$ has a convergent subsequence $(x_{n_k})$ whose limit belongs to $K$.

:::

For a subset of $\mathbb{R}$, this condition characterizes compactness. The limit must belong to the set. For example, a sequence of points of $(0,1)$ may tend to $0$, a point that is excluded. In [§ 2.4](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#sec:analysis-i:heine-borel-theorem) we relate this sequence property on the real line to closedness, boundedness, and open covers.

## 2.3 Limit points {id="sec:analysis-i:limit-points"}

The closure and accumulation-point definitions in [§ 1.9](/notes/maths-analysis/analysis-i/sets-and-foundations/#sec:analysis-i:denseness) use only neighbourhoods. They can therefore be expressed for any metric space $(X,\rho)$.

::::::div{class="pending-review"}

:::div{id="thm:analysis-i:metric-limit-points" class="result definition"}

**Definition 2.3.1 (Closure and limit points in a metric space).** For $E\subseteq X$, its closure in $X$ is the set of points $x\in X$ satisfying

$$
N_\delta(x)\cap E\ne\varnothing
    \qquad\text{for every }\delta>0.
$$

A point $x\in X$ is a *limit point*, or accumulation point, of $E$ if every ball $N_\delta(x)$ contains a point of $E$ different from $x$.

:::

Take $E=\{1,1/2,1/4,1/8,\ldots\}$ in $\mathbb{R}$. Every ball about $0$ contains infinitely many points of $E$, since $2^{-n}\to0$. At $1/2$, a ball of radius $1/5$ meets $E$ only at its centre. Thus $0$ and $1/2$ both belong to the closure, but only $0$ is a limit point of $E$ ([Figure 2.5](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#fig:topology:limit-and-isolated)).

:::::div{class="margin-figure"}

::::figure{id="fig:topology:limit-and-isolated"}

[![ The same set of powers of 1/2 with two open intervals of radius 1/5. The dots continue towards zero, which lies outside the set.](/notes/maths-analysis/figures/limit-and-isolated.svg){.tikz-diagram}](/notes/maths-analysis/figures/limit-and-isolated.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 2.5. :span[The same set of powers of $1/2$ with two open intervals of radius $1/5$. The dots continue towards zero, which lies outside the set.]{class="pending-review"}

:::

::::

:::::

If every ball centred at $x$ meets $E$, we can choose points $x_n\in N_{1/n}(x)\cap E$ and obtain a sequence converging to $x$. Conversely, any limit of a sequence in $E$ belongs to its closure. The complement $X\setminus E$ is open exactly when every point outside $E$ admits a ball disjoint from $E$. Thus a closed set contains its closure and contains the limits in $X$ of all its convergent sequences.

::::::

## 2.4 Heine–Borel theorem {id="sec:analysis-i:heine-borel-theorem"}

The Heine–Borel theorem connects a covering property with closedness and boundedness in finite-dimensional Euclidean space. [^30]

:::notes{id="footnotes-28"}

[^30]: Heine’s 1872 treatment uses finite interval coverings. Borel’s 1895 thesis uses a covering argument in function theory  ([Heine 1872](/notes/maths-analysis/references/#ref-Heine1872); [Borel 1895](/notes/maths-analysis/references/#ref-Borel1895)). The modern compactness theorem grew through these related steps. Its impact is to reduce infinitely many local requirements to finitely many choices. Closed and bounded sets need not be compact in an arbitrary metric space. See [Figure 2.6](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#fig:portrait:borel).

:::

:::::div{class="margin-figure"}

::::figure{id="fig:portrait:borel"}

![Émile Borel](/notes/maths-analysis/figures/borel.jpg)

:::figcaption

Figure 2.6. Émile Borel. ([MacTutor History of Mathematics n.d.g](/notes/maths-analysis/references/#ref-PortraitBorel); [Bookofproofs contributors, n.d.](/notes/maths-analysis/references/#ref-BookofproofsPortraits))

:::

::::

:::::

### Compact sets on the real line {id="compact-sets-on-the-real-line"}

:::div{id="thm:analysis-i:real-sequential-compactness" class="result theorem"}

**Theorem 2.4.1 (Sequential compactness on the real line).** A subset $K\subseteq\mathbb{R}$ is sequentially compact if and only if it is closed and bounded.

:::

::::div{class="pending-review"}

:::div{class="proof"}

*Proof.* Suppose that $K$ is sequentially compact. If $K$ were unbounded, we could choose $x_n\in K$ with $|x_n|>n$. No subsequence of this sequence could converge in $\mathbb{R}$, a contradiction. To prove closedness, let $x$ belong to the closure of $K$. By the neighbourhood definition, there is a sequence $(x_n)$ in $K$ converging to $x$. Sequential compactness gives a subsequence converging to a point of $K$. Every subsequence of $(x_n)$ has the same limit $x$, so $x\in K$. Hence $K$ is closed.

Conversely, suppose $K$ is closed and bounded. Every sequence in $K$ is bounded. The Bolzano–Weierstrass property in [§ 1.7](/notes/maths-analysis/analysis-i/sets-and-foundations/#sec:analysis-i:completeness-equivalences) supplies a convergent subsequence. Since $K$ is closed, its limit is in $K$. Thus $K$ is sequentially compact. ◻

:::

::::

### Open covers {id="open-covers"}

:::div{id="thm:analysis-i:open-cover" class="result definition"}

**Definition 2.4.2 (Open covers).** Let $K\subseteq X$, where $X$ is a topological space. A family of open sets $O_\alpha\subseteq X$, indexed by $\alpha\in A$, is an *open cover* of $K$ if

$$
K\subseteq \bigcup_{\alpha\in A}O_\alpha.
$$

A *finite subcover* of $K$ is a finite subfamily whose union still contains $K$. Its indices $\alpha_1,\ldots,\alpha_n$ therefore satisfy

$$
K\subseteq\bigcup_{i=1}^n O_{\alpha_i}.
$$

:::

If $K$ is closed, the sets in a finite subcover can still reach beyond its boundary. :span[The requirement concerns inclusion of every point of $K$ in the union of the selected open sets.]{class="pending-review"}

:::div{class="pending-review"}

For example, centre an open interval of radius $1/5$ at every point of $[0,1]$. Just four of these intervals suffice, as [Figure 2.7](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#fig:topology:finite-subcover) shows. Consecutive centres are $1/3$ apart, less than the sum $2/5$ of the two radii.

:::

:::::div{class="margin-figure"}

::::figure{id="fig:topology:finite-subcover"}

[![ The ticks mark the four centres. Adjacent intervals overlap in the shaded strips. The two outer intervals reach past 0 and 1.](/notes/maths-analysis/figures/finite-subcover.svg){.tikz-diagram}](/notes/maths-analysis/figures/finite-subcover.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 2.7. :span[The ticks mark the four centres. Adjacent intervals overlap in the shaded strips. The two outer intervals reach past $0$ and $1$.]{class="pending-review"}

:::

::::

:::::

:::div{id="thm:analysis-i:topological-compactness" class="result definition"}

**Definition 2.4.3 (Topological compactness).** A subset $K$ of a topological space is *compact* if every open cover of $K$ has a finite subcover.

:::

:::div{id="thm:analysis-i:heine-borel" class="result theorem"}

**Theorem 2.4.4 (Heine–Borel theorem on the real line).** Let $K\subseteq\mathbb{R}$. Then $K$ is compact if and only if it is closed and bounded.

:::

::::div{class="proof"}

*Proof.* First consider a closed interval $[a,b]$ with $a<b$ and suppose an open cover of it has no finite subcover. Bisect the interval into $[a,(a+b)/2]$ and $[(a+b)/2,b]$. At least one of these halves has no finite subcover from the given family. Otherwise the union of their two finite subcovers would cover the original interval.

Continue bisecting the selected half. This produces nested closed intervals $I_0=[a,b], I_1,I_2,\ldots$ such that $I_n$ has no finite subcover and has length $(b-a)/2^n$. The intervals shrink as in [Figure 1.22](/notes/maths-analysis/analysis-i/sets-and-foundations/#fig:nested-bisection). By the nested-interval property in [§ 1.7](/notes/maths-analysis/analysis-i/sets-and-foundations/#sec:analysis-i:completeness-equivalences), there is a common point $x_0\in\bigcap_{n=0}^\infty I_n$. Some member $O_{\alpha_0}$ of the cover contains $x_0$. Since $O_{\alpha_0}$ is open, there is an $\varepsilon>0$ such that $(x_0-\varepsilon,x_0+\varepsilon)\subseteq O_{\alpha_0}$. For sufficiently large $n$, the length of $I_n$ is less than $\varepsilon$. As $x_0\in I_n$, the entire interval $I_n$ lies in $O_{\alpha_0}$. That single member is a finite subcover of $I_n$, contradicting how $I_n$ was chosen. Hence $[a,b]$ is compact.

Now let $K$ be closed and bounded. If it is empty, there is nothing to cover. Otherwise choose $a<b$ with $K\subseteq[a,b]$. Since $K$ is closed in $\mathbb{R}$, the set $U=\mathbb{R}\setminus K$ is open. Given any open cover $\{O_\alpha\}$ of $K$, adjoining $U$ makes an open cover of $[a,b]$. Compactness of $[a,b]$ provides finitely many of these sets covering the interval. The set $U$ contains no points of $K$, so the selected $O_\alpha$ members already cover $K$. Thus $K$ has a finite subcover.

:::div{class="pending-review"}

Conversely, let $K$ be compact. If $K$ is empty, it is closed and bounded. For nonempty $K$, the family of open intervals $\{(-n,n)\}_{n\in\mathbb{N}}$ covers $K$. A finite subcover is contained in one interval $(-N,N)$, so $K$ is bounded.

To prove closedness, fix $y\notin K$. The sets

$$
O_n=\{x\in\mathbb{R}\mid |x-y|>1/n\},\qquad n\in\mathbb{N},
$$

form an open cover of $K$. Any finite subcover is contained in $O_N$ for its largest index $N$. Then no point of $K$ lies within distance $1/N$ of $y$. Every point outside $K$ therefore has a neighbourhood disjoint from $K$, so $K$ is closed.

:::

 ◻

::::

Combining [Theorem 2.4.1](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#thm:analysis-i:real-sequential-compactness) with [Theorem 2.4.4](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#thm:analysis-i:heine-borel) gives two equivalent characterizations of compactness for subsets of $\mathbb{R}$. We use the sequence formulation when studying extrema and limits, and the open-cover formulation when finitely many local neighbourhoods must suffice for an entire set. [^31]

:::notes{id="footnotes-29"}

[^31]: :span[The intervals $(1/n,2)$ for $n=2,3,\ldots$ cover every $x$ with $0<x\le1$. Can you keep just finitely many? If $N$ is the largest index you keep, you miss every point with $0<x\le1/N$.]{class="pending-review"}

:::
