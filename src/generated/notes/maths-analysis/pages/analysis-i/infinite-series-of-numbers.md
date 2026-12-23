---
title: "Infinite series of numbers"
group: "Part I"
order: 9
part: "Part I"
chapter: 4
page: "93"
outline: [{"id": "sec:analysis-i:number-series", "title": "4.1 Number series", "level": 2}, {"id": "the-harmonic-series", "title": "The harmonic series", "level": 3}, {"id": "the-geometric-series", "title": "The geometric series", "level": 3}, {"id": "sec:analysis-i:comparison-tests", "title": "4.2 Comparison tests", "level": 2}, {"id": "sec:analysis-i:p-series", "title": "The p-series", "level": 3}, {"id": "sec:analysis-i:real-power-series-tests", "title": "Extending the test to real exponents", "level": 3}, {"id": "exercises-on-comparison", "title": "Exercises on comparison", "level": 3}, {"id": "the-ratio-test", "title": "The ratio test", "level": 3}, {"id": "the-root-test", "title": "The root test", "level": 3}, {"id": "sec:analysis-i:basel-problem", "title": "The Basel problem", "level": 3}, {"id": "sec:analysis-i:riemann-zeta", "title": "The Riemann zeta function", "level": 3}, {"id": "sec:analysis-i:dirichlet-test", "title": "4.3 Dirichlet test", "level": 2}, {"id": "sec:analysis-i:conditional-convergence", "title": "4.4 Conditional convergence", "level": 2}, {"id": "the-cauchy-product", "title": "The Cauchy product", "level": 3}]
---

# Chapter 4. Infinite series of numbers {id="ch:analysis-i:infinite-series-of-numbers"}

:::div{class="pending-review"}

The terms of both sums

$$
1+\frac12+\frac14+\frac18+\cdots
  \qquad\text{and}\qquad
  1+\frac12+\frac13+\frac14+\cdots
$$

tend to zero. The first sum approaches $2$, while the second grows without bound. The difference lies in how much a whole block of late terms can contribute. When the signs vary, cancellation within a block also matters.

:::

## 4.1 Number series {id="sec:analysis-i:number-series"}

An infinite sum is defined through finite sums. :span[This is how we defined $e$ in [§ 1.10](/notes/maths-analysis/analysis-i/sets-and-foundations/#sec:analysis-i:denseness). We now apply the same idea to an arbitrary sequence of terms.]{class="pending-review"}

:::div{id="web:sections/analysis-i/04-infinite-series-of-numbers/01-number-series:259" class="result definition"}

**Definition 4.1.1 (Partial sums and convergence of a series).** Given real numbers $a_1,a_2,\ldots$, their *partial sums* are $S_n=\sum_{k=1}^n a_k$. The series $\sum_{k=1}^{\infty}a_k$ *converges* to $S\in\mathbb{R}$ if $S_n\to S$. If the partial sums have no finite limit, the series *diverges*.

:::

:::div{id="thm:analysis-i:series-cauchy" class="result theorem"}

**Theorem 4.1.2 (Cauchy criterion for series).** The series $\sum_{k=1}^{\infty}a_k$ converges if and only if

$$
\forall\varepsilon>0\ \exists N\in\mathbb{N}\quad
    m>n\ge N\ \Longrightarrow\
    \left|\sum_{k=n+1}^{m}a_k\right|<\varepsilon.
$$

:::

:::div{class="proof"}

*Proof.* For $m>n$, split $S_m$ after its first $n$ terms and subtract $S_n$. Using the definition of the partial sums gives

$$
\begin{aligned}
    S_m-S_n
      &=\sum_{k=1}^{m}a_k-\sum_{k=1}^{n}a_k\\
      &=\left(\sum_{k=1}^{n}a_k+\sum_{k=n+1}^{m}a_k\right)
        -\sum_{k=1}^{n}a_k\\
      &=\sum_{k=n+1}^{m}a_k.
  
\end{aligned}
$$

The shared terms $a_1,\ldots,a_n$ cancel. :span[This leaves $m-n$ terms, from $a_{n+1}$ to $a_m$. When $m=n+1$, only $a_{n+1}$ remains.]{class="pending-review"}

:span[The tail estimate is therefore $|S_m-S_n|<\varepsilon$ for $m>n\ge N$.]{class="pending-review"} Exchanging the indices gives the same absolute difference, and equal indices give zero. :span[Thus requiring the estimate for $m>n\ge N$ is equivalent to requiring it for all $m,n\ge N$, the Cauchy condition for $(S_n)$.]{class="pending-review"} By [Theorem 3.5.2](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#thm:analysis-i:cauchy-completeness), this is equivalent to convergence of $(S_n)$ in $\mathbb{R}$, which is the definition of convergence of the series. ◻

:::

:::div{id="thm:analysis-i:series-term-test" class="result proposition"}

**Proposition 4.1.3.** If $\sum_{n=1}^{\infty}a_n$ converges, then $a_n\to0$.

:::

:::div{class="proof"}

*Proof.* If $S_n\to S$, then $S_{n-1}\to S$ as well. Thus $a_n=S_n-S_{n-1}\to S-S=0$ by the difference rule for limits. ◻

:::

This condition is necessary but is not sufficient. The harmonic series provides the basic counterexample.

### The harmonic series {id="the-harmonic-series"}

[^38] Let $H_n=\sum_{k=1}^n1/k$. Although $1/n\to0$, for every $N\ge1$ we have

$$
H_{2N}-H_N=\sum_{k=N+1}^{2N}\frac1k
  \ge N\frac{1}{2N}=\frac12.
$$

There are $N$ terms in this block, each at least $1/(2N)$. Hence $(H_n)$ fails the Cauchy condition with $\varepsilon=1/2$, so the harmonic series diverges. Its partial sums are increasing. If they were bounded above, the monotone bounded sequence theorem would force convergence. They are therefore unbounded and tend to $+\infty$. [Figure 4.1](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#fig:harmonic-blocks) shows why each doubling contributes at least another $1/2$.

:::notes{id="footnotes-37"}

[^38]: :span[A packet holds one of six stickers, chosen independently with equal chances. If you still need $k$ designs, the chance of getting a new one is $k/6$, so the mean wait is $6/k$ packets. A full set takes $6H_6=14.7$ packets on average. The last sticker alone accounts for six.]{class="pending-review"}

:::

::::figure{id="fig:harmonic-blocks"}

[![Lower bounds for four harmonic blocks. A block of N terms has N strips of height 1/(2N), hence area 1/2. The actual terms are at least these heights, so the block sums do not shrink.](/notes/maths-analysis/figures/harmonic-blocks.svg){.tikz-diagram}](/notes/maths-analysis/figures/harmonic-blocks.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 4.1. Lower bounds for four harmonic blocks. A block of $N$ terms has $N$ strips of height $1/(2N)$, hence area $1/2$. The actual terms are at least these heights, so the block sums do not shrink.

:::

::::

### The geometric series {id="the-geometric-series"}

:span[For a geometric series we can compute the partial sums exactly. The cancellation in [Equation 1.4](/notes/maths-analysis/analysis-i/sets-and-foundations/#eq:analysis-i:geometric-sum) also works for negative ratios.]{class="pending-review"} For $x\ne1$, multiplying a finite sum by $1-x$ gives

$$
(1-x)\sum_{k=0}^N x^k=1-x^{N+1},\qquad
  \sum_{k=0}^N x^k=\frac{1-x^{N+1}}{1-x}.
$$

If $|x|<1$, then $|x|^{N+1}\to0$ by the geometric-sequence estimate in [§ 3.1](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#sec:analysis-i:convergent-sequences), with $x=0$ immediate. Consequently

$$
\sum_{k=0}^{\infty}x^k=\frac{1}{1-x}\qquad(|x|<1).
$$

If $|x|\ge1$, the terms $x^k$ do not tend to zero, so the series diverges by [Proposition 4.1.3](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#thm:analysis-i:series-term-test). [^39]

:::notes{id="footnotes-38"}

[^39]: :span[In Aristotle’s account of Zeno’s race, Achilles must keep reaching the spot his rival just left ([Aristotle n.d.](/notes/maths-analysis/references/#ref-AristotlePhysicsVI)). Give Achilles twice his rival’s speed and let the first stage take one second. The stages then take $1,1/2,1/4,\ldots$ seconds. Their total is two seconds.]{class="pending-review"}

:::

The Cauchy criterion can also establish convergence when the terms alternate in sign.

::statement{key="ps04:alternating-series"}

## 4.2 Comparison tests {id="sec:analysis-i:comparison-tests"}

:::div{class="pending-review"}

To show that the sum of a late block is small, we may bound the absolute value of each term separately. If these bounds themselves form a convergent series, the signs of the original terms no longer matter.

:::

:::div{id="web:sections/analysis-i/04-infinite-series-of-numbers/02-comparison-tests:318" class="result definition"}

**Definition 4.2.1 (Absolute convergence).** A series $\sum a_n$ is *absolutely convergent* if $\sum |a_n|$ converges.

:::

:::div{id="thm:analysis-i:series-comparison" class="result theorem"}

**Theorem 4.2.2 (Comparison with a majorant).** Suppose $|a_n|\le M_n$ for all sufficiently large $n$, where $M_n\ge0$ and $\sum M_n$ converges. Then $\sum |a_n|$ and $\sum a_n$ both converge.

:::

:::div{class="proof"}

*Proof.* Let $T_n=\sum_{k=1}^n M_k$. For $m>n$ beyond the index where the comparison holds, the triangle inequality gives

$$
\left|\sum_{k=n+1}^{m}a_k\right|
    \le\sum_{k=n+1}^{m}|a_k|
    \le\sum_{k=n+1}^{m}M_k=T_m-T_n.
$$

Since $(T_n)$ converges, its Cauchy property makes the right-hand side smaller than any given $\varepsilon>0$ when $m>n$ are sufficiently large. The Cauchy criterion proves convergence of $\sum a_n$. Applying the same argument to $|a_n|$ proves absolute convergence as well. ◻

:::

In particular, absolute convergence implies convergence by taking $M_n=|a_n|$. A finite number of early terms has no effect on convergence, because it only adds a fixed constant to all later partial sums.

### The $p$-series {id="sec:analysis-i:p-series"}

:::div{class="pending-review"}

How much faster than $1/n$ must the terms decrease for the series $\sum_{n=1}^{\infty}1/n^s$ to converge? Begin with rational $s$, so the powers are already defined by [§ 1.9](/notes/maths-analysis/analysis-i/sets-and-foundations/#sec:analysis-i:roots-and-powers).

Suppose $s>1$. Group the terms into the same blocks used for the harmonic series in [Figure 4.1](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#fig:harmonic-blocks).

:::

The block $2^j<n\le2^{j+1}$ has $2^j$ terms, and

$$
\sum_{n=2^j+1}^{2^{j+1}}\frac{1}{n^s}
  \le 2^j\frac{1}{(2^j)^s}=2^{-j(s-1)}.
$$

Writing $q=2^{1-s}<1$, every partial sum is bounded by

$$
1+\frac{1}{2^s}+\sum_{j=1}^{\infty}q^j<\infty.
$$

The positive partial sums increase, so the monotone bounded sequence theorem proves convergence. When $s\le1$, we have $n^{-s}\ge1/n$ for $n\ge1$. Comparison with the harmonic partial sums proves divergence.

:span[Thus for rational $s$ the $p$-series converges exactly when $s>1$.]{class="pending-review"} [^40]

:::notes{id="footnotes-39"}

[^40]: How does this relate to Gabriel’s horn? Keep this question in mind for integration, where volume and surface area can be compared.

:::

### Extending the test to real exponents {id="sec:analysis-i:real-power-series-tests"}

:::div{class="pending-review"}

Does $\sum_{n=1}^{\infty}1/n^{\sqrt2}$ converge? The series with exponent $4/3$ converges, and $1<4/3<\sqrt2$. To use it as a majorant, we need to know that $n^{\sqrt2}\ge n^{4/3}$.

For an integer $n\ge1$ and a real number $s\ge0$, define

$$
n^s=\sup\{n^q\mid q\in\mathbb{Q},\ 0\le q\le s\}.
$$

For rational $q\le r$ we have $n^q\le n^r$. Indeed, with a common denominator $d$ these are integer powers of $n^{1/d}\ge1$. The set contains $n^0=1$ and is bounded above by $n^m$ for any integer $m>s$. Its supremum exists by [Property 1.6.2](/notes/maths-analysis/analysis-i/sets-and-foundations/#thm:analysis-i:lubp). For rational $s$ the largest element is the familiar $n^s$. For $s>0$ we put $n^{-s}=1/n^s$.

In our example, $n^{4/3}$ belongs to the set defining $n^{\sqrt2}$, so the comparison works. More generally, for any real $s>1$, choose a rational $r$ with $1<r<s$ by [Theorem 1.10.4](/notes/maths-analysis/analysis-i/sets-and-foundations/#thm:analysis-i:rational-density). Then

$$
0<\frac1{n^s}\le\frac1{n^r},
$$

and $\sum 1/n^r$ converges by the rational case. Hence [Theorem 4.2.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#thm:analysis-i:series-comparison) gives convergence for $s>1$.

For $0\le s\le1$ every power in the set is at most $n$, and for $s<0$ we have $n^s=1/n^{-s}\le1$. In either case $1/n^s\ge1/n$, so the harmonic series gives divergence. Thus for real $s$ the $p$-series converges exactly when $s>1$.

:::

### Exercises on comparison {id="exercises-on-comparison"}

These exercises use estimates of positive terms and partial sums. :span[In the first exercise the terms cancel directly when $a=1$. For an arbitrary positive shift, compare with a larger integer shift.]{class="pending-review"} For the second, recall the eventual bounds supplied by the lower and upper limits in [§ 3.4](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#sec:analysis-i:upper-and-lower-limits).

::statement{key="ps04:shifted-root-series"}

::statement{key="ps04:lower-upper-comparison"}

### The ratio test {id="the-ratio-test"}

[^41]

:::notes{id="footnotes-40"}

[^41]: Cauchy’s 1821 treatment places root and ratio estimates among systematic convergence tests ([Cauchy 1821](/notes/maths-analysis/references/#ref-Cauchy1821), ch. VI). Their practical purpose is to compare a series tail with a geometric series. These nineteenth-century formulations belong to the effort to justify infinite operations. The limsup versions stated here are modern refinements of those estimates.

:::

:::div{class="pending-review"}

In [Exercise 4.2.4](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#ex:ps04:lower-upper-comparison) the ratio compares two different series. What if we have only one series and no obvious comparison? If each term is eventually at most a fixed fraction of the preceding one in absolute value, a geometric bound follows.

:::

:::div{id="thm:analysis-i:ratio-test" class="result theorem"}

**Theorem 4.2.5 (Ratio test).** Suppose $a_n\ne0$ for all sufficiently large $n$, and set $R_n=|a_{n+1}/a_n|$ on that tail. If $\limsup R_n<1$, then $\sum a_n$ converges absolutely. If $\liminf R_n>1$, then $\sum a_n$ diverges.

:::

:::div{class="proof"}

*Proof.* First suppose $R_0=\limsup R_n<1$. Choose $\rho$ with $R_0<\rho<1$. By the eventual-bound property in [§ 3.4](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#sec:analysis-i:upper-and-lower-limits), some $N$ satisfies $R_n\le\rho$ for every $n\ge N$. Thus

$$
|a_{n+1}|\le\rho|a_n|\quad(n\ge N),\qquad
    |a_{N+k}|\le|a_N|\rho^k\quad(k\ge0),
$$

where the second inequality follows by induction. The geometric majorant $\sum_{k=0}^{\infty}|a_N|\rho^k$ converges, so [Theorem 4.2.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#thm:analysis-i:series-comparison) proves absolute convergence.

Now suppose $\liminf R_n>1$. Choose $\rho>1$ below that lower limit. For some $N$, all $n\ge N$ satisfy $R_n\ge\rho$, hence $|a_{N+k}|\ge|a_N|\rho^k$. Since $a_N\ne0$, these terms do not tend to zero. The series diverges by [Proposition 4.1.3](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#thm:analysis-i:series-term-test). ◻

:::

[Figure 4.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#fig:geometric-bound-choice) highlights the choice in the first part of the proof. The upper bound must exceed the limsup, while still being small enough to produce a convergent geometric series.

:::::div{class="margin-figure"}

::::figure{id="fig:geometric-bound-choice"}

[![Choose \\rho in the open interval between R\_0=\\limsup R\_n and 1. The tail ratios are eventually below \\rho, and \\sum\\rho^k converges.](/notes/maths-analysis/figures/geometric-bound-choice.svg){.tikz-diagram}](/notes/maths-analysis/figures/geometric-bound-choice.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 4.2. Choose $\rho$ in the open interval between $R_0=\limsup R_n$ and $1$. The tail ratios are eventually below $\rho$, and $\sum\rho^k$ converges.

:::

::::

:::::

For a geometric series with $x\ne0$, the ratios equal $|x|$. The ratio test recovers absolute convergence when $|x|<1$. The case $x=0$ is immediate without forming ratios.

### The root test {id="the-root-test"}

:span[We can also compare $|a_n|$ directly with $\rho^n$ by taking $n$th roots. This avoids division by the previous term and still works if some terms vanish.]{class="pending-review"}

:::div{id="thm:analysis-i:root-test" class="result theorem"}

**Theorem 4.2.6 (Root test).** If $\limsup_{n\to\infty}|a_n|^{1/n}<1$, then $\sum a_n$ converges absolutely.

:::

:::div{class="proof"}

*Proof.* Choose $\rho$ strictly between the upper limit and $1$. All sufficiently late terms satisfy $|a_n|^{1/n}\le\rho$, so $|a_n|\le\rho^n$. The geometric majorant $\sum\rho^n$ converges, and comparison proves the claim. ◻

:::

A limiting value of $1$ does not decide convergence. For example, both $1/n$ and $1/n^2$ have successive-term ratios tending to $1$ and $n$th-root limits equal to $1$, but only the second series converges.

The next exercise focuses on the divergence implications, using a lower limit to bound the late terms away from zero.

::statement{key="ps04:divergence-tests"}

### The Basel problem {id="sec:analysis-i:basel-problem"}

:span[The comparison for $s=2$ tells us that the partial sums of reciprocal squares converge. What number do they approach? Euler’s answer is the identity]{class="pending-review"}

$$
\sum_{n=1}^{\infty}\frac{1}{n^2}=\frac{\pi^2}{6},
$$

whose Fourier-series proof appears in [Example 9.2.7](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:basel-sum). [^42]

:::notes{id="footnotes-41"}

[^42]: Euler obtained this Basel-problem evaluation in 1735. The paper appeared in 1740 ([Euler 1740b](/notes/maths-analysis/references/#ref-Euler1740Basel)). He compared the power series for sine with a product built from its zeros. This connected infinite sums, trigonometric functions, and what became zeta-function theory. The convergence proof and the exact evaluation are separate tasks. See [Figure 4.3](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#fig:portrait:euler).

:::

:::::div{class="margin-figure"}

::::figure{id="fig:portrait:euler"}

![Leonhard Euler](/notes/maths-analysis/figures/euler.jpg)

:::figcaption

Figure 4.3. Leonhard Euler. ([MacTutor History of Mathematics n.d.v](/notes/maths-analysis/references/#ref-PortraitEuler); [Bookofproofs contributors, n.d.](/notes/maths-analysis/references/#ref-BookofproofsPortraits))

:::

::::

:::::

:span[Every partial sum here is rational. Yet, as with the factorial sums for $e$, the limit is transcendental. We use the transcendence of $\pi$ stated in [§ 1.12](/notes/maths-analysis/analysis-i/sets-and-foundations/#sec:analysis-i:transcendental-numbers) ([Waldschmidt 2017](/notes/maths-analysis/references/#ref-Waldschmidt2017)).]{class="pending-review"} The number $\pi^2/6$ is transcendental, since a nonzero rational polynomial vanishing there would, after substituting $X^2/6$, give a nonzero rational polynomial vanishing at $\pi$.

### The Riemann zeta function {id="sec:analysis-i:riemann-zeta"}

:::div{class="pending-review"}

For every real $s>1$, the sum of the $p$-series gives the value

$$
\zeta(s)=\sum_{n=1}^{\infty}\frac{1}{n^s}.
$$

Euler’s evaluation reads $\zeta(2)=\pi^2/6$. What happens to the comparison test if we give $s$ an imaginary part? We will return to this question in [§ 8.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#sec:analysis-i:complex-zeta), once we can raise $n$ to a complex power.

:::

[^43]

:::notes{id="footnotes-42"}

[^43]: :span[Where are the primes in this sum? For rational $s>1$, [Theorem 4.4.4](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#thm:analysis-i:absolute-cauchy-product) will let us multiply the geometric series for $1/(1-2^{-s})$ and $1/(1-3^{-s})$. You get one term $n^{-s}$ for each $n=2^a3^b$ with $a,b\ge0$ integers. Adding the factor for $5$ brings in $5,10,15,20,25,\ldots$. Unique factorisation keeps any integer from appearing twice.]{class="pending-review"}

:::

## 4.3 Dirichlet test {id="sec:analysis-i:dirichlet-test"}

:::div{class="pending-review"}

Changing the signs of the harmonic series leaves the sum of the absolute values infinite. Yet alternating the signs makes the series converge, as in [Exercise 4.1.4](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#ex:ps04:alternating-series). The key is that the partial sums of $-1,1,-1,1,\ldots$ stay between $-1$ and $0$. Dirichlet’s test uses this boundedness even when the signs do not alternate regularly.

:::

[^44]

:::notes{id="footnotes-43"}

[^44]: Dirichlet’s 1829 paper sought conditions under which a trigonometric series really represents a function ([Dirichlet 1829](/notes/maths-analysis/references/#ref-Dirichlet1829)). Controlling cancellation, rather than absolute values alone, is the idea behind the test bearing his name. Its impact is especially clear in Fourier analysis.

:::

::::div{class="pending-review"}

:::div{id="thm:analysis-i:dirichlet-series-test" class="result theorem"}

**Theorem 4.3.1 (Dirichlet test for series).** Suppose the partial sums $A_n=\sum_{k=1}^n a_k$ are bounded and the nonnegative sequence $(b_n)$ is nonincreasing with $b_n\to0$. Then $\sum_{n=1}^{\infty}a_nb_n$ converges.

:::

:::div{class="proof"}

*Proof.* Choose $M>0$ with $|A_n|\le M$ for every $n\ge1$, and set $A_0=0$. For $m>n\ge1$, the identity $a_k=A_k-A_{k-1}$ yields, by shifting indices in the two finite sums,

$$
\begin{aligned}
    \sum_{k=n+1}^m a_k b_k
      &=\sum_{k=n+1}^m A_k b_k-\sum_{k=n}^{m-1} A_k b_{k+1}\\
      &=A_m b_m-A_n b_{n+1}
        +\sum_{k=n+1}^{m-1} A_k(b_k-b_{k+1}).
  
\end{aligned}
$$

This identity is finite summation by parts. Because $b_k-b_{k+1}\ge0$,

$$
\begin{aligned}
    \left|\sum_{k=n+1}^m a_kb_k\right|
      &\le M\left(b_m+b_{n+1}
        +\sum_{k=n+1}^{m-1}(b_k-b_{k+1})\right)\\
      &=2M b_{n+1}.
  
\end{aligned}
$$

As $n\to\infty$, this bound tends to zero independently of $m$. The Cauchy criterion for series proves convergence. ◻

:::

Taking $a_n=(-1)^n$ and $b_n=1/n$ bounds every tail of the alternating harmonic series from $n+1$ to $m$ by $2/(n+1)$ in absolute value. The bound tends to zero however far we extend the sum. The same idea works for improper integrals, where integration by parts takes the place of summation by parts in [§ 7.6](/notes/maths-analysis/analysis-i/riemann-integration/#sec:analysis-i:improper-integrals).

::::

## 4.4 Conditional convergence {id="sec:analysis-i:conditional-convergence"}

:span[For the alternating harmonic series the signs are essential to convergence. This gives a reason to distinguish two kinds of convergent series.]{class="pending-review"} [^45]

:::notes{id="footnotes-44"}

[^45]: In his 1854 work on trigonometric series, Riemann examined how a conditionally convergent series changes when its terms are reordered ([Riemann 1867, sec. 3](/notes/maths-analysis/references/#ref-Riemann1867)). The work was published after his death. This made the order of summation a mathematical hypothesis, with consequences for Fourier series and the distinction between absolute and conditional convergence.

:::

:::div{id="web:sections/analysis-i/04-infinite-series-of-numbers/04-conditional-convergence:624" class="result definition"}

**Definition 4.4.1 (Conditional convergence).** A series is *conditionally convergent* if it converges but does not converge absolutely.

:::

::::div{id="ex:analysis-i:alternating-power-series" class="result example"}

**Example 4.4.2 (Alternating $p$-series).** For every :span[real]{class="pending-review"} $s>0$, the series

$$
\sum_{n=1}^{\infty}\frac{(-1)^n}{n^s}
$$

converges.

:::div{class="proof"}

*Proof.* Put $u_n=1/n^s$ and $S_n=\sum_{j=1}^n(-1)^ju_j$. :span[In [§ 4.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#sec:analysis-i:real-power-series-tests) we defined $n^s$ as a supremum of powers $n^q$ with $0\le q\le s$ rational. Each $n^q$ is nondecreasing in $n$, so their supremum is too. Thus $u_n$ is nonincreasing. Choose an integer $m>1/s$. Since $1/m<s$, we have $0<u_n\le 1/n^{1/m}$. For any $\varepsilon>0$, taking $n>\varepsilon^{-m}$ gives $u_n<\varepsilon$.]{class="pending-review"}

:span[The partial sums of $(-1)^n$ are bounded, so [Theorem 4.3.1](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#thm:analysis-i:dirichlet-series-test) proves convergence. We can also see the cancellation directly.]{class="pending-review"} Consecutive partial sums of the same parity satisfy

$$
\begin{aligned}
      S_{2k+2}-S_{2k}&=u_{2k+2}-u_{2k+1}\le0,\\
      S_{2k+1}-S_{2k-1}&=u_{2k}-u_{2k+1}\ge0.
    
\end{aligned}
$$

Thus the even partial sums decrease and the odd partial sums increase. They are bounded, since

$$
-u_1\le S_{2k-1}\le S_{2k}\le S_2.
$$

By [Theorem 3.2.1](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#thm:analysis-i:monotone-convergence), both subsequences converge. Their difference is $S_{2k}-S_{2k-1}=u_{2k}\to0$, so their limits agree. Every sufficiently late partial sum belongs to one of these two subsequences and is therefore close to their common limit. This proves convergence of the full sequence $(S_n)$. ◻

:::

The series of absolute values is $\sum 1/n^s$. The $p$-series test therefore gives conditional convergence for $0<s\le1$ and absolute convergence for $s>1$. At $s=0$, the terms alternate between $-1$ and $1$ and do not tend to zero, so the series diverges.

::::

In particular, taking $s=1$ gives the alternating harmonic series

$$
\sum_{n=1}^{\infty}\frac{(-1)^n}{n}
  =-1+\frac12-\frac13+\frac14-\cdots.
$$

It converges by [Example 4.4.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#ex:analysis-i:alternating-power-series), but its absolute values form the divergent harmonic series. It is therefore conditionally convergent. :span[The two ends of each interval in [Figure 4.4](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#fig:series:alternating-brackets) move inward. Their distance is exactly the last summand’s magnitude, $1/(2k)$.]{class="pending-review"}

:::::div{class="margin-figure"}

::::figure{id="fig:series:alternating-brackets"}

[![ Odd partial sums approach the limit from the left and even partial sums from the right. Each row contains the dashed line marking their common limit.](/notes/maths-analysis/figures/alternating-brackets.svg){.tikz-diagram}](/notes/maths-analysis/figures/alternating-brackets.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 4.4. :span[Odd partial sums approach the limit from the left and even partial sums from the right. Each row contains the dashed line marking their common limit.]{class="pending-review"}

:::

::::

:::::

### The Cauchy product {id="the-cauchy-product"}

[^46]

:::notes{id="footnotes-45"}

[^46]: Cauchy’s 1821 *Cours d’analyse* treats multiplication of series under convergence of their absolute values ([Cauchy 1821](/notes/maths-analysis/references/#ref-Cauchy1821), ch. VI). The problem is to justify collecting infinitely many pairwise products into a new single series. This supplies the coefficient rule used in power-series multiplication, including the exponential addition law.

:::

Multiplying finite sums pairs every term from one sum with every term from the other. For infinite sums we must also justify how the resulting terms are grouped. :span[If convergence depends on cancellation, collecting the products in a different order may destroy that cancellation. We will see this happen when we multiply two copies of the alternating $p$-series with exponent $1/2$.]{class="pending-review"}

:::div{id="thm:analysis-i:cauchy-product" class="result definition"}

**Definition 4.4.3 (Cauchy product).** The *Cauchy product* of $\sum_{n=0}^{\infty}a_n$ and $\sum_{n=0}^{\infty}b_n$ is $\sum_{n=0}^{\infty}c_n$, where

$$
c_n=\sum_{k=0}^{n}a_kb_{n-k}.
$$

:::

The coefficient $c_n$ collects all pairs whose indices add to $n$. The first terms are

$$
c_0=a_0b_0,\qquad c_1=a_0b_1+a_1b_0,\qquad
  c_2=a_0b_2+a_1b_1+a_2b_0.
$$

[^47]

:::notes{id="footnotes-46"}

[^47]: :span[Roll two independent fair dice. Let $a_k$ and $b_k$ be the probabilities of rolling $k$ on the respective dice, zero outside $1,\ldots,6$. Then $c_n$ is the probability of a total of $n$. Only seven has six ways to occur, from $(1,6)$ through $(6,1)$, so $c_7=6/36$ is the largest coefficient.]{class="pending-review"}

:::

:::div{id="thm:analysis-i:absolute-cauchy-product" class="result theorem"}

**Theorem 4.4.4 (Product of absolutely convergent series).** If $\sum a_n=A$ and $\sum b_n=B$ converge absolutely, their Cauchy product converges absolutely and

$$
\sum_{n=0}^{\infty}\sum_{k=0}^{n}a_kb_{n-k}=AB.
$$

:::

:::div{class="proof"}

*Proof.* Put $U=\sum_{n=0}^{\infty}|a_n|$ and $V=\sum_{n=0}^{\infty}|b_n|$. For each $N$,

$$
\sum_{n=0}^{N}|c_n|
      \le\sum_{i+j\le N}|a_i|\,|b_j|\le UV.
$$

These absolute partial sums increase and are bounded, so they converge by [Theorem 3.2.1](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#thm:analysis-i:monotone-convergence).

Set $A_N=\sum_{i=0}^{N}a_i$, $B_N=\sum_{j=0}^{N}b_j$, and $C_N=\sum_{n=0}^{N}c_n$. The finite product $A_NB_N$ includes the square of index pairs $0\le i,j\le N$, whereas $C_N$ includes the triangle $i+j\le N$. :span[In [Figure 4.5](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#fig:series:cauchy-triangle) the diagonal collects the terms of $c_6$ alone. Summing over the whole shaded triangle gives $C_6$.]{class="pending-review"} Every pair in their difference has $i>N/2$ or $j>N/2$. Consequently,

$$
|A_NB_N-C_N|
      \le V\sum_{i>\lfloor N/2\rfloor}|a_i|
        +U\sum_{j>\lfloor N/2\rfloor}|b_j|
      \longrightarrow0.
$$

Since $A_NB_N\to AB$ by the product law for limits, $C_N\to AB$. ◻

:::

:::::div{class="margin-figure"}

::::figure{id="fig:series:cauchy-triangle"}

[![ Every dot represents a\_i b\_j in A\_6B\_6. Filled dots contribute to C\_6. Each open dot lies above the horizontal cut or to the right of the vertical cut, so at least one factor comes from a tail.](/notes/maths-analysis/figures/cauchy-triangle.svg){.tikz-diagram}](/notes/maths-analysis/figures/cauchy-triangle.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 4.5. :span[Every dot represents $a_i b_j$ in $A_6B_6$. Filled dots contribute to $C_6$. Each open dot lies above the horizontal cut or to the right of the vertical cut, so at least one factor comes from a tail.]{class="pending-review"}

:::

::::

:::::

Convergence of both factors alone is insufficient. To see the danger, take $a_n=b_n=(-1)^n/\sqrt{n+1}$. Each series converges by [Example 4.4.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#ex:analysis-i:alternating-power-series), after changing the starting index and sign, but

$$
|c_n|=\sum_{k=0}^{n}\frac1{\sqrt{(k+1)(n-k+1)}}
    \ge\frac{2(n+1)}{n+2}\ge1.
$$

The estimate follows from $(k+1)(n-k+1)\le((n+2)/2)^2$. Thus the product terms do not tend to zero and the product series diverges. Absolute convergence is a sufficient hypothesis that makes the preceding multiplication safe.
