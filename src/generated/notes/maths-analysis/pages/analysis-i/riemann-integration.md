---
title: "Riemann integration"
group: "Part I"
order: 12
part: "Part I"
chapter: 7
page: "151"
outline: [{"id": "sec:analysis-i:integration", "title": "7.1 Integration", "level": 2}, {"id": "sec:analysis-i:upper-and-lower-sums", "title": "7.2 Upper and lower sums", "level": 2}, {"id": "sec:analysis-i:riemann-criterion", "title": "7.3 Riemann criterion", "level": 2}, {"id": "continuous-and-monotone-functions", "title": "Continuous and monotone functions", "level": 3}, {"id": "two-functions-discontinuous-at-every-rational-point", "title": "Two functions discontinuous at every rational point", "level": 3}, {"id": "sec:analysis-i:riemann-sums", "title": "7.4 Riemann sums", "level": 2}, {"id": "linearity-order-and-interval-addition", "title": "Linearity, order, and interval addition", "level": 3}, {"id": "continuous-functions-of-an-integrable-function", "title": "Continuous functions of an integrable function", "level": 3}, {"id": "weighted-averages", "title": "Weighted averages", "level": 3}, {"id": "convexity-and-integral-averages", "title": "Convexity and integral averages", "level": 3}, {"id": "sec:analysis-i:fundamental-theorem-of-calculus", "title": "7.5 Fundamental theorem of calculus", "level": 2}, {"id": "an-average-slope-interpretation", "title": "An average-slope interpretation", "level": 3}, {"id": "differentiating-an-integral", "title": "Differentiating an integral", "level": 3}, {"id": "variable-endpoints-and-the-chain-rule", "title": "Variable endpoints and the chain rule", "level": 3}, {"id": "integration-by-parts", "title": "Integration by parts", "level": 3}, {"id": "change-of-variables", "title": "Change of variables", "level": 3}, {"id": "sec:analysis-i:improper-integrals", "title": "7.6 Improper integrals", "level": 2}, {"id": "comparing-improper-integrals", "title": "Comparing improper integrals", "level": 3}, {"id": "oscillatory-integrals", "title": "Oscillatory integrals", "level": 3}, {"id": "sec:analysis-i:special-integrals", "title": "Special functions and integrals", "level": 3}, {"id": "sec:analysis-i:euler-mascheroni", "title": "The Euler–Mascheroni constant", "level": 3}]
---

# Chapter 7. Riemann integration {id="ch:analysis-i:riemann-integration"}

## 7.1 Integration {id="sec:analysis-i:integration"}

Differentiation is a local operation. The difference quotient determining $f'(x)$ only uses values in a neighbourhood of $x$. To calculate an average over an entire interval $[a,b]$, we need a global operation. We begin with finite sums of sampled values and then ask whether those sums approach a common limit. [^72]

:::notes{id="footnotes-71"}

[^72]: Riemann introduced his integrability framework in his 1854 study of trigonometric representation. Dedekind published the work posthumously in 1867 ([Riemann 1867, secs. 4–6](/notes/maths-analysis/references/#ref-Riemann1867)). Thus the integral grew partly from a question about which functions Fourier series could represent. It broadened integration beyond continuous functions and shaped real analysis. See [Figure 7.1](/notes/maths-analysis/analysis-i/riemann-integration/#fig:portrait:riemann).

:::

:::::div{class="margin-figure"}

::::figure{id="fig:portrait:riemann"}

![Bernhard Riemann](/notes/maths-analysis/figures/riemann.jpg)

:::figcaption

Figure 7.1. Bernhard Riemann. ([MacTutor History of Mathematics n.d.d](/notes/maths-analysis/references/#ref-PortraitRiemann); [Bookofproofs contributors, n.d.](/notes/maths-analysis/references/#ref-BookofproofsPortraits))

:::

::::

:::::

:::div{id="thm:analysis-i:integration-partition" class="result definition"}

**Definition 7.1.1 (Partition and mesh).** A partition of $[a,b]$, with $a<b$, is a finite ordered set

$$
\Gamma=\{a=x_0<x_1<\cdots<x_n=b\}.
$$

Write $\Delta x_i=x_i-x_{i-1}$ for the length of its $i$th subinterval. The *mesh* (or norm) of the partition is

$$
|\Gamma|=\max_{1\le i\le n}\Delta x_i.
$$

The partition is uniform if every $\Delta x_i=(b-a)/n$.

:::

Choose a sample point $t_i\in[x_{i-1},x_i]$ in each subinterval. :span[In [Figure 7.2](/notes/maths-analysis/analysis-i/riemann-integration/#fig:analysis-i:riemann-partition), moving $t_2$ changes the height of just one rectangle. Its width $\Delta x_2$ stays fixed and is the mesh of this partition.]{class="pending-review"}

::::figure{id="fig:analysis-i:riemann-partition"}

[![ Each dot gives the height of one rectangle. The darker rectangle contributes f(t\_2)\\Delta x\_2 to the sum. Here f is positive, so each term is an area.](/notes/maths-analysis/figures/riemann-partition.svg){.tikz-diagram}](/notes/maths-analysis/figures/riemann-partition.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 7.2. :span[Each dot gives the height of one rectangle. The darker rectangle contributes $f(t_2)\Delta x_2$ to the sum. Here $f$ is positive, so each term is an area.]{class="pending-review"}

:::

::::

For a uniform partition, the arithmetic mean of the samples is

$$
\begin{aligned}
  \frac{f(t_1)+\cdots+f(t_n)}{n}
    &=\sum_{i=1}^n f(t_i)\frac1n\\
    &=\sum_{i=1}^n f(t_i)\frac{\Delta x_i}{b-a}\\
    &=\frac1{b-a}\sum_{i=1}^n f(t_i)\Delta x_i.
\end{aligned}
$$

The expression after $1/(b-a)$ also makes sense for nonuniform partitions, as larger subintervals should contribute more to the average. [^73]

:::notes{id="footnotes-72"}

[^73]: :span[A pump delivers $6$ litres per minute for one minute, then $2$ litres per minute for three. The tank gains $12$ litres in four minutes. The average rate is $3$ litres per minute. Simply averaging the two rates gives $4$ because it gives the short interval too much weight.]{class="pending-review"}

:::

:::div{id="thm:analysis-i:riemann-integral" class="result definition"}

**Definition 7.1.2 (Riemann sum and integral).** Let $f:[a,b]\to\mathbb{R}$, where $a<b$. The *Riemann sum* of $f$ corresponding to a partition $\Gamma$ and sample points $t_i$ is

$$
S(f,\Gamma,\{t_i\})=\sum_{i=1}^n f(t_i)\Delta x_i.
$$

The function $f$ is *Riemann integrable* on $[a,b]$ when there is a real number $I$ such that, for every $\varepsilon>0$, a $\delta>0$ exists with

$$
|S(f,\Gamma,\{t_i\})-I|<\varepsilon
$$

for every partition $\Gamma$ of mesh $|\Gamma|<\delta$ and every choice of sample points in its subintervals. We then write

$$
\int_a^b f(x)\,dx
      =\lim_{|\Gamma|\to0}S(f,\Gamma,\{t_i\})=I.
$$

:::

This limit must be independent of the choice of the partitions and their sample points. When it exists, the average value of $f$ on $[a,b]$ is

$$
\frac1{b-a}\int_a^b f(x)\,dx.
$$

:::div{id="thm:analysis-i:riemann-integrable-bounded" class="result proposition"}

**Proposition 7.1.3 (An integrable function is bounded).** If $f$ is Riemann integrable on $[a,b]$, then there is a constant $C>0$ such that $|f(x)|\le C$ for every $x\in[a,b]$.

:::

::::div{class="proof"}

*Proof.* Write $I=\int_a^b f(x)\,dx$ and apply [Definition 7.1.2](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:riemann-integral) with $\varepsilon=1$. Fix a partition $\Gamma$ of mesh smaller than the resulting $\delta$ and fix a choice of sample points $t_i$. For any $x\in[a,b]$, take an index $k$ such that $x\in[x_{k-1},x_k]$. Replace the $k$th sample point with $x$.

:::div{class="pending-review"}

Both sums lie within $1$ of $I$, and only the $k$th term changes. Subtracting the sums and using the triangle inequality gives

$$
|f(x)-f(t_k)|\Delta x_k<2.
$$

Dividing by $\Delta x_k>0$ gives $|f(x)|<|f(t_k)|+2/\Delta x_k$. The bound holds for every $x$ in the $k$th subinterval, so

$$
C=\max_{1\le k\le n}\left(|f(t_k)|+\frac{2}{\Delta x_k}\right)
$$

bounds $|f|$ on all of $[a,b]$.

:::

 ◻

::::

:::div{id="web:sections/analysis-i/07-riemann-integration/01-integration:4618" class="result example"}

**Example 7.1.4 (Finite values without a uniform bound).** On $[0,1]$, define

$$
f(x)=\begin{cases}
      1/x,&x>0,\\
      0,&x=0.
    \end{cases}
$$

Every individual value is finite, but $f$ is unbounded near zero. Consequently, it cannot be Riemann integrable. The same obstruction applies to $x^{-p}$ for $p>0$, extended by zero at $x=0$, and to $\ln x$ even if we assign it a finite value at zero. In [§ 7.6](/notes/maths-analysis/analysis-i/riemann-integration/#sec:analysis-i:improper-integrals) we will examine a different sense in which some such integrals can exist.

:::

## 7.2 Upper and lower sums {id="sec:analysis-i:upper-and-lower-sums"}

Upper and lower sums bound an accumulated quantity from above and below. Instead of having to control every possible choice of the sample points, we can bound them all at once using the range of $f$ on each subinterval. [^74]

:::notes{id="footnotes-73"}

[^74]: Darboux’s 1875 *Mémoire sur les fonctions discontinues* develops upper and lower integrals  ([Darboux 1875](/notes/maths-analysis/references/#ref-Darboux1875)). These bounds make integrability a question of whether the gap can be made arbitrarily small. This viewpoint clarifies Riemann’s theory and the role of discontinuities, and provides a practical way to prove error estimates. See [Figure 7.3](/notes/maths-analysis/analysis-i/riemann-integration/#fig:portrait:darboux).

:::

:::::div{class="margin-figure"}

::::figure{id="fig:portrait:darboux"}

![Gaston Darboux](/notes/maths-analysis/figures/darboux.jpg)

:::figcaption

Figure 7.3. Gaston Darboux. ([MacTutor History of Mathematics n.d.j](/notes/maths-analysis/references/#ref-PortraitDarboux); [Bookofproofs contributors, n.d.](/notes/maths-analysis/references/#ref-BookofproofsPortraits))

:::

::::

:::::

:::div{id="thm:analysis-i:darboux-sums" class="result definition"}

**Definition 7.2.1 (Lower and upper sums).** Let $f$ be bounded on $[a,b]$ and let $\Gamma$ be a partition of $[a,b]$. Set $I_i=[x_{i-1},x_i]$ and define

$$
\begin{aligned}
    m_i&=\inf\{f(x)\mid x\in I_i\},\\
    M_i&=\sup\{f(x)\mid x\in I_i\}.
  
\end{aligned}
$$

The lower and upper sums are, respectively,

$$
\begin{aligned}
    L(f,\Gamma)&=\sum_{i=1}^n m_i\Delta x_i,\\
    U(f,\Gamma)&=\sum_{i=1}^n M_i\Delta x_i.
  
\end{aligned}
$$

:::

Every choice of sample points satisfies $m_i\le f(t_i)\le M_i$. Multiplying by the positive subinterval lengths and summing gives

$$
L(f,\Gamma)\le S(f,\Gamma,\{t_i\})\le U(f,\Gamma).
$$

[^75]

:::notes{id="footnotes-74"}

[^75]: :span[The two sums give an error estimate even before you know the integral. If it lies between $3.12$ and $3.18$, reporting $3.15$ guarantees an error of at most $0.03$. To narrow the gap, look for intervals where the product $(M_i-m_i)\Delta x_i$ is large.]{class="pending-review"}

:::

::::div{class="pending-review"}

:::div{id="thm:analysis-i:darboux-integrals" class="result definition"}

**Definition 7.2.2 (Lower and upper integrals).** For a bounded function $f:[a,b]\to\mathbb{R}$, the Darboux integrals are

$$
\begin{aligned}
    \underline{\int_a^b} f(x)\,dx&=\sup_{\Gamma}L(f,\Gamma),\\
    \overline{\int_a^b} f(x)\,dx&=\inf_{\Gamma}U(f,\Gamma),
  
\end{aligned}
$$

where the supremum and infimum range over all partitions of $[a,b]$.

:::

::::

:::div{class="pending-review"}

The choice of supremum for lower sums and infimum for upper sums brings the two bounds as close together as possible. Inserting a new partition point subdivides one subinterval. Its lower sum contribution cannot decrease, since each new infimum is at least the old infimum. Its upper sum contribution cannot increase, since each new supremum is at most the old supremum.

For $f(x)=x^2$ on $[0,1]$, the left and right endpoints of each subinterval give its minimum and maximum. In [Figure 7.4](/notes/maths-analysis/analysis-i/riemann-integration/#fig:integration:darboux-refinement), bisecting each subinterval halves the total area between the two staircases.

:::

::::figure{id="fig:integration:darboux-refinement"}

[![ The light region gives L. Adding the darker rectangles gives U. Their widths are 1/n and their heights sum to f(1)-f(0)=1, so the gap is 1/n.](/notes/maths-analysis/figures/darboux-refinement.svg){.tikz-diagram}](/notes/maths-analysis/figures/darboux-refinement.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 7.4. :span[The light region gives $L$. Adding the darker rectangles gives $U$. Their widths are $1/n$ and their heights sum to $f(1)-f(0)=1$, so the gap is $1/n$.]{class="pending-review"}

:::

::::

:::div{class="pending-review"}

For any two partitions $\Gamma_1$ and $\Gamma_2$, their union is a partition $\Gamma$ containing the points of both. Thus

$$
L(f,\Gamma_1)\le L(f,\Gamma)
      \le U(f,\Gamma)\le U(f,\Gamma_2).
$$

Every lower sum is bounded above by every upper sum, so the two integrals are well defined with $\underline{\int_a^b} f(x)\,dx\le\overline{\int_a^b} f(x)\,dx$.

:::

As the mesh tends to zero, the lower and upper sums tend to the corresponding lower and upper integrals. Equality of those integrals is precisely the condition for Riemann integrability. This is the Darboux formulation of the integral, which leads to the criterion in [§ 7.3](/notes/maths-analysis/analysis-i/riemann-integration/#sec:analysis-i:riemann-criterion).

## 7.3 Riemann criterion {id="sec:analysis-i:riemann-criterion"}

:::div{id="thm:analysis-i:riemann-criterion" class="result theorem"}

**Theorem 7.3.1 (Riemann criterion).** Let $f:[a,b]\to\mathbb{R}$ be bounded. The following are equivalent.

1.  $f$ is Riemann integrable on $[a,b]$.

2.  The lower and upper integrals of $f$ are equal.

3.  For every $\varepsilon>0$, there is a partition $\Gamma$ with

    $$
    0\le U(f,\Gamma)-L(f,\Gamma)<\varepsilon.
    $$

When these conditions hold, the common lower and upper integral is $\int_a^b f(x)\,dx$.

:::

The third condition is a Cauchy criterion. The gap between two bounds for all possible sample sums can be made arbitrarily small.

::::div{class="pending-review"}

:::div{class="proof"}

*Proof.* We first show why the lower and upper sums approach their respective integrals as the mesh tends to zero. Let $|f(x)|\le B$ throughout $[a,b]$, with $B>0$. For a fixed partition $\Gamma_0$, let $r$ denote the number of its interior points, and let $\Gamma$ be an arbitrary partition. Inserting the points of $\Gamma_0$ into $\Gamma$ changes only subintervals containing one or more of these points in their interiors. Their total length is at most $r|\Gamma|$. The contribution of any such subinterval to either sum can change by at most $2B$ times its length. Hence, with $\Gamma'=\Gamma\cup\Gamma_0$,

$$
\begin{aligned}
    0&\le L(f,\Gamma')-L(f,\Gamma)\le2Br|\Gamma|,\\
    0&\le U(f,\Gamma)-U(f,\Gamma')\le2Br|\Gamma|.
  
\end{aligned}
$$

Since $\Gamma'$ refines $\Gamma_0$, it follows that

$$
\begin{aligned}
    L(f,\Gamma)&\ge L(f,\Gamma_0)-2Br|\Gamma|,\\
    U(f,\Gamma)&\le U(f,\Gamma_0)+2Br|\Gamma|.
  
\end{aligned}
$$

We may choose $\Gamma_0$ with its lower sum within any positive tolerance of the lower integral, or with its upper sum within that tolerance of the upper integral. Then sufficiently small meshes make the error $2Br|\Gamma|$ smaller than the same tolerance. This proves that the sums approach the lower and upper integrals, respectively.

If $f$ is integrable with integral $I$, all sampled sums approach $I$ as the mesh tends to zero. For each partition, choosing $t_i$ with $f(t_i)$ arbitrarily close to $m_i$ or $M_i$ makes the sampled sum arbitrarily close to the lower or upper sum. Therefore both bounds must approach $I$, proving (i)$\Rightarrow$(ii).

If the two integrals equal $I$, the lower and upper sums both tend to $I$. Since they bound every sampled sum, the squeeze theorem gives (ii)$\Rightarrow$(i). The same convergence allows a sufficiently fine partition to satisfy (iii).

Finally, suppose (iii) holds. For any such $\Gamma$, we have

$$
0\le\overline{\int_a^b} f(x)\,dx
       -\underline{\int_a^b} f(x)\,dx
       \le U(f,\Gamma)-L(f,\Gamma)<\varepsilon.
$$

Since $\varepsilon>0$ is arbitrary, the lower and upper integrals must be equal. This proves (iii)$\Rightarrow$(ii). ◻

:::

::::

### Continuous and monotone functions {id="continuous-and-monotone-functions"}

:span[The gap between the sums is the sum of the oscillations $M_i-m_i$ multiplied by the corresponding widths. Uniform continuity makes every oscillation small at once. Monotonicity gives another way to control the total, even when there are jumps.]{class="pending-review"}

:::div{id="thm:analysis-i:continuous-integrability" class="result theorem"}

**Theorem 7.3.2 (Integrability of continuous functions).** A continuous real-valued function on $[a,b]$ is Riemann integrable.

:::

:::div{class="proof"}

*Proof.* By the extreme value theorem the function is bounded, and [Theorem 5.4.2](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:heine-cantor) ensures uniform continuity. Thus for any $\varepsilon>0$ there is a $\delta>0$ such that, for $s,t\in[a,b]$,

$$
|s-t|<\delta\quad\Longrightarrow\quad
      |f(s)-f(t)|<\frac{\varepsilon}{b-a}.
$$

Take a partition with $|\Gamma|<\delta$. On each closed subinterval $I_i$, by the extreme value theorem there are points $s_i,t_i\in I_i$ such that $m_i=f(s_i)$ and $M_i=f(t_i)$. Since $|s_i-t_i|\le\Delta x_i\le|\Gamma|<\delta$, we obtain

$$
\begin{aligned}
    0&\le U(f,\Gamma)-L(f,\Gamma)\\
     &=\sum_{i=1}^n|f(t_i)-f(s_i)|\Delta x_i\\
     &<\frac{\varepsilon}{b-a}\sum_{i=1}^n\Delta x_i\\
     &=\varepsilon.
  
\end{aligned}
$$

The criterion therefore implies that $f$ is Riemann integrable. ◻

:::

:::div{id="thm:analysis-i:monotone-integrability" class="result theorem"}

**Theorem 7.3.3 (Integrability of monotone functions).** A monotone real-valued function on $[a,b]$ is Riemann integrable.

:::

:::div{class="proof"}

*Proof.* Suppose $f$ is nondecreasing. It is bounded by its endpoint values. Choose a uniform partition with $\Delta x_i=(b-a)/n$. Monotonicity gives $m_i=f(x_{i-1})$ and $M_i=f(x_i)$, so

$$
\begin{aligned}
    U(f,\Gamma)-L(f,\Gamma)
      &=\frac{b-a}{n}\sum_{i=1}^n\bigl(f(x_i)-f(x_{i-1})\bigr)\\
      &=\frac{b-a}{n}\bigl(f(b)-f(a)\bigr).
  
\end{aligned}
$$

The sum telescopes, leaving a quantity tending to zero as $n\to\infty$. The Riemann criterion applies. For a nonincreasing function the infimum and supremum switch endpoints and the same calculation gives $(b-a)(f(a)-f(b))/n$, which also tends to zero. ◻

:::

:::div{id="thm:analysis-i:finite-discontinuities-integrability" class="result theorem"}

**Theorem 7.3.4 (Integrability with finitely many discontinuities).** A :span[bounded]{class="pending-review"} real-valued function on $[a,b]$ that has only finitely many points of discontinuity is Riemann integrable.

:::

We state this third criterion without proof. Boundedness is essential, as the unbounded example $x\mapsto1/x$ extended by zero at $x=0$ illustrates.

### Two functions discontinuous at every rational point {id="two-functions-discontinuous-at-every-rational-point"}

:span[What if the discontinuities are dense? Both examples below have lower sums equal to zero. The difference lies in what happens to their upper sums as we refine the partition.]{class="pending-review"}

[^76]

:::notes{id="footnotes-75"}

[^76]: :span[Riemann built an integrable function that jumps at every rational with an even denominator in lowest terms  ([Riemann 1867, sec. 6](/notes/maths-analysis/references/#ref-Riemann1867)). Every interval contains infinitely many of its jumps. On a bounded interval only finitely many exceed any fixed positive height. The same idea of isolating the large exceptions will work for Thomae’s function.]{class="pending-review"}

:::

:::div{id="web:sections/analysis-i/07-riemann-integration/03-riemann-criterion:6207" class="result example"}

**Example 7.3.5 (Nonintegrability of the Dirichlet function).** The function $D$ from [Example 5.1.11](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:dirichlet-function) has $D(x)=1$ for rational $x$ and $D(x)=0$ for irrational $x$. Every subinterval of positive length contains both kinds of numbers by their density in $\mathbb{R}$. Thus every subinterval has $m_i=0$ and $M_i=1$. In particular, on $[0,1]$ every partition satisfies $L(D,\Gamma)=0$ and $U(D,\Gamma)=1$, so

$$
\underline{\int_0^1} D(x)\,dx=0,
    \qquad \overline{\int_0^1} D(x)\,dx=1.
$$

The unequal integrals show that $D$ is not Riemann integrable.

:::

::::div{id="thm:analysis-i:thomae-integrability" class="result example"}

**Example 7.3.6 (Integrability of Thomae’s function).** Recall from [Example 5.1.12](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:thomae-function) that, if $x=m/n$ is in lowest terms with $n>0$, then $T(x)=1/n$. At an irrational point $x$, we have $T(x)=0$. Although discontinuous at every rational point, Thomae’s function is Riemann integrable on every bounded closed interval and its integral is zero.

:::div{class="pending-review"}

Each lower sum is zero because every subinterval contains an irrational number. Given $\varepsilon>0$, choose an integer $N$ such that $(b-a)/N<\varepsilon/2$. Only finitely many rational points in $[a,b]$ have denominators at most $N$ when written in lowest terms. Let $K$ be their number. All subintervals containing none of these points satisfy $M_i\le1/N$. The remaining subintervals number at most $2K$, because a partition point belongs to at most two subintervals. In [Figure 7.5](/notes/maths-analysis/analysis-i/riemann-integration/#fig:integration:thomae-cover), the same five points give narrower exceptional strips as the mesh decreases. Since $0\le T(x)\le1$, their upper sum contribution is bounded by $2K|\Gamma|$. Consequently,

$$
0\le U(T,\Gamma)\le\frac{b-a}{N}+2K|\Gamma|.
$$

Choose the mesh small enough that $2K|\Gamma|<\varepsilon/2$ (if $K=0$, this holds for any mesh). The right side is then less than $\varepsilon$, so [Theorem 7.3.1](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:riemann-criterion) gives integrability and integral zero.

:::

::::

:::::div{class="margin-figure"}

::::figure{id="fig:integration:thomae-cover"}

[![ The dots mark T(x) at the five rationals in \[0,1\] with denominator at most 3 in lowest terms. Dark strips cover all mesh intervals touching these points. Elsewhere the light band bounds every value of T.](/notes/maths-analysis/figures/thomae-cover.svg){.tikz-diagram}](/notes/maths-analysis/figures/thomae-cover.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 7.5. :span[The dots mark $T(x)$ at the five rationals in $[0,1]$ with denominator at most $3$ in lowest terms. Dark strips cover all mesh intervals touching these points. Elsewhere the light band bounds every value of $T$.]{class="pending-review"}

:::

::::

:::::

## 7.4 Riemann sums {id="sec:analysis-i:riemann-sums"}

Once we know that a function is Riemann integrable, we may use any convenient sequence of partitions and sample points to calculate its integral, provided that the meshes tend to zero.

:::div{id="thm:analysis-i:linear-function-integral" class="result example"}

**Example 7.4.1 (The integral of a linear function).** Let $f(x)=x$ on $[a,b]$. It is continuous and therefore Riemann integrable by [Theorem 7.3.2](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:continuous-integrability). Use a uniform partition

$$
x_i=a+\frac{b-a}{n}i,\quad i=0,1,\ldots,n,
$$

and take every sample point at its right endpoint, $t_i=x_i$. The resulting Riemann sums are

$$
\begin{aligned}
    \sum_{i=1}^n x_i\Delta x_i
      &=\sum_{i=1}^n\left(a+\frac{b-a}{n}i\right)\frac{b-a}{n}\\
      &=\frac{b-a}{n}\left(\sum_{i=1}^n a
          +\frac{b-a}{n}\sum_{i=1}^n i\right)\\
      &=\frac{b-a}{n}\left(an+\frac{b-a}{n}\frac{n(n+1)}2\right)\\
      &=a(b-a)+\frac{(b-a)^2}{2}\frac{n+1}{n}.
  
\end{aligned}
$$

Letting $n\to\infty$ gives

$$
\int_a^b x\,dx=a(b-a)+\frac{(b-a)^2}{2}
      =\frac{b^2-a^2}{2}.
$$

If $0\le a<b$, the region under the graph is a trapezoid with parallel sides of lengths $a$ and $b$ and horizontal width $b-a$, as shown in [Figure 7.6](/notes/maths-analysis/analysis-i/riemann-integration/#fig:analysis-i:riemann-trapezoid). Its average height is $(a+b)/2$, giving the same area.

:::

:::::div{class="margin-figure"}

::::figure{id="fig:analysis-i:riemann-trapezoid"}

[![ The right-endpoint sum exceeds the trapezoid’s area by four equal triangles. For n equal steps the excess is n(\\Delta x)^2/2=(b-a)^2/(2n).](/notes/maths-analysis/figures/riemann-trapezoid.svg){.tikz-diagram}](/notes/maths-analysis/figures/riemann-trapezoid.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 7.6. :span[ The right-endpoint sum exceeds the trapezoid’s area by four equal triangles. For $n$ equal steps the excess is $n(\Delta x)^2/2=(b-a)^2/(2n)$.]{class="pending-review"}

:::

::::

:::::

::statement{key="ps09:quadratic-riemann-sum"}

::statement{key="ps09:quadratic-average"}

::statement{key="ps09:sampled-integral-limit"}

### Linearity, order, and interval addition {id="linearity-order-and-interval-addition"}

:span[Once two functions are integrable, we can often compare their integrals without evaluating either one. To see which comparisons survive the limit, use the same partition and sample points for both functions.]{class="pending-review"}

:::div{id="thm:analysis-i:riemann-integral-linearity" class="result property"}

**Property 7.4.5 (Linearity of integration).** If $f$ and $g$ are Riemann integrable on $[a,b]$ and $\alpha,\beta\in\mathbb{R}$, then $\alpha f+\beta g$ is Riemann integrable and

$$
\int_a^b(\alpha f+\beta g)(x)\,dx
      =\alpha\int_a^b f(x)\,dx+\beta\int_a^b g(x)\,dx.
$$

:::

For each fixed partition and set of sample points, the analogous identity holds for the finite sums. Passing to their limits gives the integrability claim and the formula.

:::div{id="thm:analysis-i:riemann-integral-order" class="result property"}

**Property 7.4.6 (Order preservation).** If $f,g$ are Riemann integrable on $[a,b]$ with $f(x)\le g(x)$ for every $x\in[a,b]$, then

$$
\int_a^b f(x)\,dx\le\int_a^b g(x)\,dx.
$$

:::

Indeed, the sample-point inequalities imply an inequality of the two Riemann sums. It is preserved by passage to the limit.

::::div{class="pending-review"}

:::div{id="thm:analysis-i:riemann-integral-additivity" class="result property"}

**Property 7.4.7 (Additivity over adjacent intervals).** If $f$ is Riemann integrable on $[a,b]$ and $a<c<b$, then it is Riemann integrable on $[a,c]$ and on $[c,b]$, and

$$
\int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx.
$$

:::

:::div{class="proof"}

*Proof.* For any $\varepsilon>0$, take a partition of $[a,b]$ whose upper and lower sums differ by less than $\varepsilon$. Insert $c$ into the partition. Refinement can only decrease the difference, which is a sum of nonnegative contributions from the subintervals. The sum of contributions on either side of $c$ is then also less than $\varepsilon$. By [Theorem 7.3.1](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:riemann-criterion), the restrictions of $f$ to both intervals are integrable.

Take partitions of $[a,c]$ and $[c,b]$ and join them to form a partition of $[a,b]$. Its mesh is the larger of the two meshes. The Riemann sum on $[a,b]$ is the sum of the two individual sums. Let both meshes tend to zero to obtain the formula. ◻

:::

::::

When $a<b$, define integration with reversed endpoints by

$$
\int_b^a f(x)\,dx=-\int_a^b f(x)\,dx,
  \qquad \int_a^a f(x)\,dx=0.
$$

Reversing the orientation of a partition reverses the sign of each increment, which explains the sign in the first definition. The sum of an interval integral and its reversal is zero, consistently with the integral on an interval of length zero.

::statement{key="ps09:integral-order"}

:::div{id="thm:analysis-i:nonnegative-zero-integral" class="result example"}

**Example 7.4.9 (When a zero integral forces zero values).** Suppose $g\ge0$ is Riemann integrable on $[a,b]$ and $\int_a^b g(x)\,dx=0$. Let $x_0\in[a,b]$ be a point of continuity. If $g(x_0)>0$, choose a positive $\delta$ such that $|g(x)-g(x_0)|<g(x_0)/2$ whenever $x\in[a,b]$ and $|x-x_0|<\delta$. This gives

$$
g(x)>\frac{g(x_0)}2>0.
$$

Take a closed subinterval $[c,d]$ of positive length contained in this neighbourhood and in $[a,b]$. This is possible also when $x_0$ is an endpoint, by taking a one-sided neighbourhood. Since $g$ is nonnegative everywhere, interval additivity and order preservation yield

$$
0=\int_a^b g(x)\,dx\ge\int_c^d g(x)\,dx
       \ge\frac{g(x_0)}2(d-c)>0,
$$

a contradiction. Thus $g(x_0)=0$. If $g$ is continuous throughout $[a,b]$, this argument applies to every point, proving that $g$ is identically zero.

:::

::statement{key="ps09:positive-integrals"}

### Continuous functions of an integrable function {id="continuous-functions-of-an-integrable-function"}

If $f$ is integrable, the functions $|f(x)|$, $f(x)^2$, and $\cos(f(x))$ are also integrable. These are special cases of a property of continuous composition.

:::div{id="thm:analysis-i:riemann-continuous-composition" class="result theorem"}

**Theorem 7.4.11 (Integrability under continuous composition).** Let $f$ be Riemann integrable on $[a,b]$ and let

$$
m=\inf_{x\in[a,b]} f(x),\qquad
    M=\sup_{x\in[a,b]} f(x).
$$

If $g:[m,M]\to\mathbb{R}$ is continuous, the function $h=g\circ f$ is Riemann integrable on $[a,b]$.

:::

The composition $h$ is continuous at every point where $f$ is continuous. Even when $f$ has discontinuities, the following argument controls the upper and lower sums of $h$ directly.

::::div{class="proof"}

*Proof.* :span[Since $g$ is continuous on $[m,M]$, choose $K>0$ with $|g|\le K$ there. Given $\varepsilon>0$, put $\eta=\varepsilon/(2(b-a))$. By [Theorem 5.4.2](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:heine-cantor), choose $0<\delta<\varepsilon/(4K)$ so that for all $u,v\in[m,M]$,]{class="pending-review"}

$$
|u-v|<\delta\quad\Longrightarrow\quad |g(u)-g(v)|<\eta.
$$

Since $f$ is integrable, choose a partition $\Gamma$ such that $U(f,\Gamma)-L(f,\Gamma)<\delta^2$. In each subinterval $I_i$, write $m_i,M_i$ for the infimum and supremum of $f$, and $\widetilde m_i,\widetilde M_i$ for those of $h$. Let $G$ be the set of indices with $M_i-m_i<\delta$, and $B$ the set for which $M_i-m_i\ge\delta$.

1.  For $i\in G$ and $x,y\in I_i$, $|f(x)-f(y)|\le M_i-m_i<\delta$. Hence

    $$
    |h(x)-h(y)|=|g(f(x))-g(f(y))|<\eta,
    $$

    and $0\le\widetilde M_i-\widetilde m_i\le\eta$.

2.  For $i\in B$, :span[$|h|\le K$ gives]{class="pending-review"} $\widetilde M_i-\widetilde m_i\le2K$. The total length of these subintervals is small because

    $$
    \begin{aligned}
            \delta\sum_{i\in B}\Delta x_i
              &\le\sum_{i\in B}(M_i-m_i)\Delta x_i\\
              &\le U(f,\Gamma)-L(f,\Gamma)<\delta^2.
          
    \end{aligned}
    $$

    Consequently, $\sum_{i\in B}\Delta x_i<\delta$.

:::div{class="pending-review"}

The intervals indexed by $G$ have total length at most $b-a$, so the two contributions satisfy

$$
\begin{aligned}
      U(h,\Gamma)-L(h,\Gamma)
        &\le\eta(b-a)+2K\sum_{i\in B}\Delta x_i\\
        &<\eta(b-a)+2K\delta<\varepsilon.
    
\end{aligned}
$$

:::

By the Riemann criterion, $h$ is integrable. ◻

::::

Taking $g(u)=|u|$, we see that $|f|$ is integrable for every integrable $f$. The pointwise inequalities $-|f(x)|\le f(x)\le|f(x)|$ and the order and linearity properties give the integral triangle inequality

:::div{id="eq:analysis-i:integral-triangle" class="equation"}

$$
\left|\int_a^b f(x)\,dx\right|\le\int_a^b |f(x)|\,dx.\tag{7.1}
$$

:::

[^77]

:::notes{id="footnotes-76"}

[^77]: :span[Walk down a straight road and back to your front door. Take $f$ to be your signed velocity. On the left the outward and return journeys cancel. On the right their distances add. If you stop before turning round, the two sides agree.]{class="pending-review"}

:::

:::div{id="web:sections/analysis-i/07-riemann-integration/04-riemann-sums:8641" class="result example"}

**Example 7.4.12 (An integrable absolute value).** The converse need not hold. Let

$$
f(x)=\begin{cases}
      1,&x\in\mathbb{Q},\\
      -1,&x\notin\mathbb{Q}.
    \end{cases}
$$

On any interval of positive length the lower and upper sums are $-(b-a)$ and $b-a$, respectively. Thus $f$ is not Riemann integrable, even though $|f|=1$ is a continuous, integrable function.

:::

:::div{id="thm:analysis-i:riemann-integral-product" class="result theorem"}

**Theorem 7.4.13 (Integrability of products).** If $f$ and $g$ are Riemann integrable on $[a,b]$, then their product $fg$ is Riemann integrable.

:::

:::div{class="proof"}

*Proof.* The identity

$$
fg=\frac14\bigl((f+g)^2-(f-g)^2\bigr)
$$

expresses the product in terms of sums and squares. Both $f+g$ and $f-g$ are integrable by linearity, and their squares are integrable by continuous composition with $u\mapsto u^2$. Applying linearity again proves that $fg$ is integrable. ◻

:::

:::div{id="thm:analysis-i:integral-cauchy-schwarz" class="result theorem"}

**Theorem 7.4.14 (Integral Cauchy–Schwarz inequality).** If $f$ and $g$ are Riemann integrable on $[a,b]$, then

$$
\left(\int_a^b f(x)g(x)\,dx\right)^2
      \le\int_a^b f(x)^2\,dx\int_a^b g(x)^2\,dx.
$$

:::

We state this inequality without proof. It relates the integral of a product to the separate quadratic integrals of its factors. [^78]

:::notes{id="footnotes-77"}

[^78]: :span[Think of $f$ as a recorded sound and $g$ as a tone you are listening for. Scale each signal so that the integral of its square is one. Cauchy–Schwarz puts the integral of $fg$ between $-1$ and $1$. Identical signals score $1$. Reversing the sign of one gives $-1$.]{class="pending-review"}

:::

### Weighted averages {id="weighted-averages"}

:span[The average in [§ 7.1](/notes/maths-analysis/analysis-i/riemann-integration/#sec:analysis-i:integration) gave equal weight to intervals of equal length. We can give some inputs more weight by multiplying $f$ by a nonnegative function $g$. When $\int_a^b g(x)\,dx>0$, dividing the integral of $fg$ by the integral of $g$ gives the weighted average. Must $f$ take this value?]{class="pending-review"}

:::div{id="thm:analysis-i:weighted-integral-mean-value" class="result theorem"}

**Theorem 7.4.15 (Weighted mean value theorem for integrals).** Let $f$ be continuous on $[a,b]$ and let $g$ be nonnegative and Riemann integrable there. There is a point $\xi\in(a,b)$ such that

$$
\int_a^b f(x)g(x)\,dx=f(\xi)\int_a^b g(x)\,dx.
$$

:::

::::div{class="proof"}

*Proof.* By continuity, $f$ is Riemann integrable, so $fg$ is integrable. By the extreme value theorem there are a minimum $\underline f$ and a maximum $\overline f$ of $f$ on $[a,b]$, with $\underline f\le f(x)\le\overline f$. Since $g(x)\ge0$, multiplying this inequality by $g(x)$ and then integrating gives

$$
\begin{aligned}
    \underline f\int_a^b g(x)\,dx
      &\le\int_a^b f(x)g(x)\,dx\\
      &\le\overline f\int_a^b g(x)\,dx.
  
\end{aligned}
$$

If $\int_a^b g(x)\,dx=0$, the inequality forces $\int_a^b f(x)g(x)\,dx=0$, and any interior point will do. Otherwise, the integral of $g$ is positive. Divide by it to obtain

$$
\underline f\le A=\frac{\int_a^b f(x)g(x)\,dx}
                                  {\int_a^b g(x)\,dx}\le\overline f.
$$

By [Theorem 5.3.1](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:intermediate-value), some point of $[a,b]$ satisfies $f(\xi)=A$.

:::div{class="pending-review"}

Suppose no interior point has this value. Continuity then forces $f(x)-A$ to have one strict sign for all $x\in(a,b)$. Consider first the positive case. Continuity at the endpoints implies $f-A\ge0$ on $[a,b]$. Because $g$ is bounded and has positive integral, one can choose a sufficiently small $d>0$ with $2d<b-a$ such that

$$
\int_{a+d}^{b-d} g(x)\,dx>0.
$$

Indeed, if $g\le K$ on $[a,b]$, the integrals on the two omitted intervals sum to at most $2Kd$, which tends to zero. On the closed interval $[a+d,b-d]$, the continuous function $f-A$ attains a positive minimum $c$. By order and interval additivity,

$$
\int_a^b(f(x)-A)g(x)\,dx\ge c\int_{a+d}^{b-d}g(x)\,dx>0.
$$

The left side is zero by the definition of $A$, a contradiction. Applying the same argument to $A-f$ treats the negative case. Thus the value $A$ is attained at an interior point $\xi$.

:::

Multiplying $f(\xi)=A$ by the integral of $g$ yields the desired identity. ◻

::::

The choice $g(x)=1$ gives the unweighted mean value formula $\int_a^b f(x)\,dx=(b-a)f(\xi)$ for continuous $f$. :span[Take $f(x)=x$ on $[0,1]$. Both $g(x)=1$ and $g(x)=2x$ have integral one. Giving larger inputs more weight moves the mean from $1/2$ to $\int_0^1 2x^2\,dx=2/3$ ([Figure 7.7](/notes/maths-analysis/analysis-i/riemann-integration/#fig:integration:weighted-mean)).]{class="pending-review"}

:::::div{class="margin-figure"}

::::figure{id="fig:integration:weighted-mean"}

[![Each graph shows g(x)(x-\\xi). The mean \\xi puts equal areas above and below the axis. With weight 2x the positive region is narrower and taller.](/notes/maths-analysis/figures/weighted-mean.svg){.tikz-diagram}](/notes/maths-analysis/figures/weighted-mean.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 7.7. :span[Each graph shows $g(x)(x-\xi)$. The mean $\xi$ puts equal areas above and below the axis. With weight $2x$ the positive region is narrower and taller.]{class="pending-review"}

:::

::::

:::::

### Convexity and integral averages {id="convexity-and-integral-averages"}

:span[What happens if we square the values of $f$ before taking their average? The result is at least the square of the average. The supporting line from [Proposition 6.5.2](/notes/maths-analysis/analysis-i/differentiation-and-applications/#thm:analysis-i:convex-second-derivative) explains why this comparison works for every smooth convex function. It extends the finite average in [Exercise 6.5.5](/notes/maths-analysis/analysis-i/differentiation-and-applications/#ex:ps08:jensen) to an interval.]{class="pending-review"}

:::div{id="thm:analysis-i:jensen-integral" class="result theorem"}

**Theorem 7.4.16 (Jensen’s inequality for integral averages).** Let $a<b$, let $f$ be continuous on $[a,b]$, and let $\phi\in C^2(I)$ on an open interval containing the range of $f$. Suppose $\phi''\ge0$ on $I$. Put

$$
\overline f=\frac1{b-a}\int_a^b f(x)\,dx.
$$

Then

$$
\phi(\overline f)\le\frac1{b-a}\int_a^b\phi(f(x))\,dx.
$$

:::

[^79]

:::notes{id="footnotes-78"}

[^79]: Johan Ludwig William Valdemar Jensen’s 1906 paper begins with Cauchy’s arithmetic–geometric mean argument and uses convexity to organise inequalities between means ([Jensen 1906, 175–76](/notes/maths-analysis/references/#ref-Jensen1906)). The historical definition starts with midpoint comparisons. The all-weight definition used here makes the averaging principle explicit, and does not require differentiability.

:::

:::div{class="proof"}

*Proof.* The extreme value theorem bounds $f$ between its minimum and maximum. Integrating these bounds shows that $\overline f$ lies in the same interval, hence in $I$. By [Proposition 6.5.2](/notes/maths-analysis/analysis-i/differentiation-and-applications/#thm:analysis-i:convex-second-derivative),

$$
\phi(f(x))\ge\phi(\overline f)
      +\phi'(\overline f)(f(x)-\overline f).
$$

The functions are continuous, so these integrals exist. Integrate the inequality and divide by $b-a$. The last term vanishes because $\int_a^b(f(x)-\overline f)\,dx=0$, giving the result. ◻

:::

## 7.5 Fundamental theorem of calculus {id="sec:analysis-i:fundamental-theorem-of-calculus"}

The fundamental theorem connects integration, which accumulates quantities, with differentiation, which measures local change. One direction evaluates an integral using an antiderivative. The other constructs an antiderivative from the integral itself. :span[By an *antiderivative* of $f$ on $(a,b)$ we mean a function $F$ satisfying $F'(x)=f(x)$ throughout $(a,b)$.]{class="pending-review"} [^80]

:::notes{id="footnotes-79"}

[^80]: Newton’s *De analysi* (1669) computes areas using series and rules relating powers to quadratures ([Newton 1669](/notes/maths-analysis/references/#ref-Newton1669)). Together with the differential calculus published by Leibniz  ([Leibniz 1684](/notes/maths-analysis/references/#ref-Leibniz1684)), this belongs to the development that made differentiation and integration a unified method. The modern theorem adds explicit continuity and differentiability hypotheses. Its applications include mechanics and differential equations.

:::

:::div{id="thm:analysis-i:fundamental-theorem-of-calculus" class="result theorem"}

**Theorem 7.5.1 (Fundamental theorem of calculus).** Let $f$ be Riemann integrable on $[a,b]$. Suppose $F$ is continuous on $[a,b]$, differentiable on $(a,b)$, and satisfies $F'(x)=f(x)$ for every $x\in(a,b)$. Then

$$
\int_a^b f(x)\,dx=F(b)-F(a).
$$

:::

The continuity assumption concerns the antiderivative $F$. The integrand $f$ need only be Riemann integrable.

:::div{class="proof"}

*Proof.* Take a partition $\Gamma=\{a=x_0<x_1<\cdots<x_n=b\}$. The difference of endpoint values can be written as a telescoping sum,

$$
F(b)-F(a)=\sum_{i=1}^n\bigl(F(x_i)-F(x_{i-1})\bigr).
$$

On each $[x_{i-1},x_i]$, the function $F$ is continuous and is differentiable on the interior. By [Theorem 6.3.5](/notes/maths-analysis/analysis-i/differentiation-and-applications/#thm:analysis-i:mean-value), there is a sample point $t_i\in(x_{i-1},x_i)$ such that

$$
\frac{F(x_i)-F(x_{i-1})}{x_i-x_{i-1}}=F'(t_i)=f(t_i).
$$

Therefore the telescoping sum is a Riemann sum,

$$
F(b)-F(a)=\sum_{i=1}^n f(t_i)\Delta x_i.
$$

Since $f$ is integrable, the right-hand side tends to $\int_a^b f(x)\,dx$ as $|\Gamma|\to0$. The left-hand side is independent of the partition, giving the desired equality. ◻

:::

### An average-slope interpretation {id="an-average-slope-interpretation"}

:span[We can now read the secant slope in [Theorem 6.3.5](/notes/maths-analysis/analysis-i/differentiation-and-applications/#thm:analysis-i:mean-value) as an average. If $f\in C^1[a,b]$, then $f'$ is integrable by [Theorem 7.3.2](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:continuous-integrability). Applying [Theorem 7.5.1](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:fundamental-theorem-of-calculus) to $f'$ gives]{class="pending-review"}

$$
\frac1{b-a}\int_a^b f'(x)\,dx=\frac{f(b)-f(a)}{b-a}.
$$

Thus the mean value theorem says that this average slope is attained at an interior point. :span[Continuity of $f'$ suffices for the integral interpretation. The mean value theorem itself only requires continuity of $f$ on $[a,b]$ and differentiability on $(a,b)$.]{class="pending-review"} In [Figure 7.8](/notes/maths-analysis/analysis-i/riemann-integration/#fig:analysis-i:average-height), the average height of the graph of $f'$ equals the slope of the secant to the graph of $f$.

::::figure{id="fig:analysis-i:average-height"}

[![At left the light areas above the mean height \\overline\\phi balance the dark areas below it. At c the derivative equals this mean. At right the tangent to f at the same c is parallel to the dashed secant.](/notes/maths-analysis/figures/average-height.svg){.tikz-diagram}](/notes/maths-analysis/figures/average-height.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 7.8. :span[At left the light areas above the mean height $\overline\phi$ balance the dark areas below it. At $c$ the derivative equals this mean. At right the tangent to $f$ at the same $c$ is parallel to the dashed secant.]{class="pending-review"}

:::

::::

### Differentiating an integral {id="differentiating-an-integral"}

:span[So far we have started with a known antiderivative. Can we construct one when we know only the integrand? Let the upper endpoint vary.]{class="pending-review"}

For an integrable function $f$ on $[a,b]$, the accumulated integral

$$
F(x)=\int_a^x f(t)\,dt,\quad x\in[a,b],
$$

defines a new function. By the convention for integrals with equal endpoints, $F(a)=0$, whereas $F(b)=\int_a^b f(t)\,dt$.

:::div{id="thm:analysis-i:integral-as-antiderivative" class="result theorem"}

**Theorem 7.5.2 (The integral as an antiderivative).** Let $f$ be Riemann integrable on $[a,b]$ and define $F(x)=\int_a^x f(t)\,dt$. Then $F$ is continuous on $[a,b]$ and is differentiable at every interior point $x_0$ where $f$ is continuous, with $F'(x_0)=f(x_0)$.

:::

::::::div{class="proof"}

*Proof.*

:::div{class="pending-review"}

The integrability of $f$ gives a constant $B>0$ such that $|f(x)|\le B$ on $[a,b]$. For $u<v$ in $[a,b]$, interval additivity and the integral triangle inequality yield

$$
|F(v)-F(u)|=\left|\int_u^v f(t)\,dt\right|\le B(v-u).
$$

Thus $F$ is continuous on the entire interval, including its endpoints. In particular, $F(x)\to0$ as $x\to a^+$ and $F(x)\to\int_a^b f(t)\,dt$ as $x\to b^-$.

:::

Now suppose $x_0\in(a,b)$ is a point of continuity of $f$. For $h\ne0$ small enough that $x_0+h\in[a,b]$, additivity and the reversed-endpoint convention give

$$
\frac{F(x_0+h)-F(x_0)}h=\frac1h\int_{x_0}^{x_0+h} f(t)\,dt.
$$

:span[For $h>0$ the quotient is the average height over a strip of width $h$ ([Figure 7.9](/notes/maths-analysis/analysis-i/riemann-integration/#fig:integration:accumulated-increment)). Continuity at $x_0$ keeps every height in a sufficiently narrow strip close to $f(x_0)$.]{class="pending-review"}

:::::div{class="margin-figure"}

::::figure{id="fig:integration:accumulated-increment"}

[![ The pale area is F(x\_0). In this increasing example the added area consists of a rectangle of height f(x\_0) and a dark cap. Dividing the cap’s area by h gives the error in the difference quotient.](/notes/maths-analysis/figures/accumulated-increment.svg){.tikz-diagram}](/notes/maths-analysis/figures/accumulated-increment.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 7.9. :span[The pale area is $F(x_0)$. In this increasing example the added area consists of a rectangle of height $f(x_0)$ and a dark cap. Dividing the cap’s area by $h$ gives the error in the difference quotient.]{class="pending-review"}

:::

::::

:::::

If $f$ is continuous on the whole subinterval with endpoints $x_0$ and $x_0+h$, the unweighted integral mean value theorem gives $f(\xi_h)$ for this quotient, where $\xi_h$ lies between the endpoints. Since $\xi_h\to x_0$, the quotient tends to $f(x_0)$.

:::div{class="pending-review"}

To obtain the result from continuity at $x_0$ alone, let $\varepsilon>0$ and choose a neighbourhood on which $|f(t)-f(x_0)|<\varepsilon/2$. For every nonzero $h$ whose subinterval with endpoints $x_0$ and $x_0+h$ lies in that neighbourhood,

$$
\begin{aligned}
      \left|\frac{F(x_0+h)-F(x_0)}h-f(x_0)\right|
        &=\frac1{|h|}\left|\int_{x_0}^{x_0+h}
                              (f(t)-f(x_0))\,dt\right|\\
        &\le\frac1{|h|}\frac{\varepsilon}{2}|h|<\varepsilon.
    
\end{aligned}
$$

This proves that the difference quotient converges to $f(x_0)$ for increments of either sign and establishes the assertion.

:::

 ◻

::::::

::statement{key="ps09:variable-endpoint-limits"}

:span[The next two exercises place a jump in different functions. In the first the candidate antiderivative jumps. In the second the integrand jumps. Which conclusions of the two theorems survive in each case?]{class="pending-review"}

::statement{key="ps10:discontinuous-antiderivative"}

::statement{key="ps10:integrated-step-function"}

### Variable endpoints and the chain rule {id="variable-endpoints-and-the-chain-rule"}

:span[When the upper endpoint itself varies with $t$, combine [Theorem 7.5.2](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:integral-as-antiderivative) with the chain rule. If $\phi$ is differentiable at $t$ and the integrable function $f$ is continuous at the interior point $\phi(t)$, then]{class="pending-review"}

$$
\begin{aligned}
  \frac{d}{dt}\int_a^{\phi(t)}f(x)\,dx
    &=\frac{d}{dt}F(\phi(t))\\
    &=F'(\phi(t))\phi'(t)\\
    &=f(\phi(t))\phi'(t).
\end{aligned}
$$

::statement{key="ps10:variable-limit-differentiation"}

::statement{key="ps10:integral-equations"}

### Integration by parts {id="integration-by-parts"}

:::div{id="thm:analysis-i:integration-by-parts" class="result property"}

**Property 7.5.8 (Integration by parts).** Let $f,g$ be integrable on $[a,b]$ with antiderivatives $F,G$ that are continuous on $[a,b]$ and differentiable on $(a,b)$. Then

$$
\begin{aligned}
    \int_a^b F(x)g(x)\,dx
      &=F(b)G(b)-F(a)G(a)\\
      &\quad-\int_a^b f(x)G(x)\,dx.
  
\end{aligned}
$$

:::

This identity transfers the differentiation from one factor to the other. It is a consequence of the product rule. [^81]

:::notes{id="footnotes-80"}

[^81]: :span[Imagine a rectangle whose sides $F$ and $G$ both grow with time. One edge sweeps out area at rate $F G'$, the other at rate $G F'$. Together they account for the change in area. Integration by parts finds one contribution by subtracting the other from the total.]{class="pending-review"}

:::

:::div{class="proof"}

*Proof.* Since $F'=f$ and $G'=g$ on $(a,b)$, we have

$$
(FG)'=F'G+FG'=fG+Fg.
$$

Both products on the right are integrable because each factor is integrable. The product $FG$ is continuous on $[a,b]$ and differentiable in the interior, so [Theorem 7.5.1](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:fundamental-theorem-of-calculus) and linearity give

$$
\begin{aligned}
    F(b)G(b)-F(a)G(a)
      &=\int_a^b(fG+Fg)(x)\,dx\\
      &=\int_a^b f(x)G(x)\,dx+\int_a^b F(x)g(x)\,dx.
  
\end{aligned}
$$

Rearranging gives the identity. ◻

:::

::statement{key="ps10:boundary-integration-by-parts"}

### Change of variables {id="change-of-variables"}

:span[A change of variables uses the chain rule in the same way that integration by parts uses the product rule. As the new variable $t$ moves from $\alpha$ to $\beta$, the value $x=\phi(t)$ changes at a rate $\phi'(t)$. This accounts for the extra factor in the integral.]{class="pending-review"}

::::div{id="thm:analysis-i:integral-substitution" class="result property"}

**Property 7.5.10 (Substitution).** Suppose $f$ is continuous on $[a,b]$ and $\phi:[\alpha,\beta]\to[a,b]$ is continuously differentiable.

:::div{class="pending-review"}

Under the substitution $x=\phi(t)$,

$$
\int_{\phi(\alpha)}^{\phi(\beta)} f(x)\,dx
        =\int_\alpha^\beta f(\phi(t))\phi'(t)\,dt.
$$

:::

::::

[^82]

:::notes{id="footnotes-81"}

[^82]: :span[Let $x=t^2$ for $0\le t\le1$. The first half of the $t$-interval covers only the first quarter of the $x$-interval. The second half covers the other three quarters. The factor $2t$ assigns exactly these weights to the two halves.]{class="pending-review"}

:::

::::div{class="proof"}

*Proof.* Set $F(x)=\int_a^x f(u)\,du$ and $G(t)=F(\phi(t))$.

:::div{class="pending-review"}

By interval additivity and the convention for reversed endpoints,

$$
\begin{aligned}
      G(\beta)-G(\alpha)&=F(\phi(\beta))-F(\phi(\alpha))\\
        &=\int_{\phi(\alpha)}^{\phi(\beta)}f(x)\,dx.
    
\end{aligned}
$$

:::

The chain rule gives $G'(t)=f(\phi(t))\phi'(t)$ whenever $\phi(t)\in(a,b)$. :span[If $t$ lies in the interior of $[\alpha,\beta]$ and $\phi(t)$ equals $a$ or $b$, then $\phi'(t)=0$ by the extremum condition. The bound $|F(v)-F(u)|\le B|v-u|$ from the proof of [Theorem 7.5.2](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:integral-as-antiderivative) gives $G'(t)=0$ there.]{class="pending-review"} Thus $G'$ agrees with the continuous function $f(\phi(t))\phi'(t)$ throughout the interior. Since $G$ is continuous on the closed interval, the fundamental theorem applied to $G$ gives

$$
\begin{aligned}
    G(\beta)-G(\alpha)
      &=\int_\alpha^\beta f(\phi(t))\phi'(t)\,dt.
  
\end{aligned}
$$

Comparing with the endpoint values proves the substitution formula. ◻

::::

:span[The new limits record where $\phi$ starts and ends. The formula still holds if $\phi$ changes direction or returns to its starting value.]{class="pending-review"}

::statement{key="ps10:trigonometric-substitution"}

::statement{key="ps10:sine-substitution"}

## 7.6 Improper integrals {id="sec:analysis-i:improper-integrals"}

:span[For $R>1$ the fundamental theorem gives $\int_1^R x^{-2}\,dx=1-1/R$. As $R$ grows, the area approaches $1$. Can we give a meaning to the integral all the way to infinity?]{class="pending-review"} The Riemann integral so far has been defined for finite closed intervals. An improper integral extends the construction through a second limit, in which an endpoint of the interval approaches infinity or a singularity of the integrand.

:::div{id="thm:analysis-i:improper-integral" class="result definition"}

**Definition 7.6.1 (Improper integral).** Suppose $f$ is Riemann integrable on $[a,A]$ for every $A>a$. If the finite limit exists, define

$$
\int_a^\infty f(x)\,dx=\lim_{A\to\infty}\int_a^A f(x)\,dx.
$$

If $f$ is Riemann integrable on $[-B,a]$ for all sufficiently large $B$, define the integral to $a$ from $-\infty$ analogously. The integral on the whole real line is

$$
\int_{-\infty}^\infty f(x)\,dx
      =\int_{-\infty}^a f(x)\,dx+\int_a^\infty f(x)\,dx,
$$

provided both one-sided limits exist separately and are finite.

For a function defined on $(a,b]$ and integrable on each $[a+\varepsilon,b]$, define the improper integral at $a$ by

$$
\int_a^b f(x)\,dx=\lim_{\varepsilon\to0^+}
                       \int_{a+\varepsilon}^b f(x)\,dx
$$

when the limit exists and is finite. A singularity at the right endpoint is handled with a limit from the left.

:::

An infinite limit indicates divergence. On the whole real line it is also possible to consider the symmetric limit

$$
\operatorname{PV}\int_{-\infty}^\infty f(x)\,dx
    =\lim_{A\to\infty}\int_{-A}^A f(x)\,dx,
$$

called the Cauchy principal value (when it exists). Requiring the endpoints to move symmetrically is an extra constraint that can cancel positive and negative contributions that diverge separately.

:::div{id="ex:analysis-i:symmetric-cancellation" class="result example"}

**Example 7.6.2 (Symmetric cancellation).** The improper integral of $x$ over $\mathbb{R}$ does not converge. For any fixed $a\in\mathbb{R}$,

$$
\begin{aligned}
    \lim_{A\to\infty}\int_a^A x\,dx
      &=\lim_{A\to\infty}\frac{A^2-a^2}{2}=+\infty,\\
    \lim_{B\to\infty}\int_{-B}^a x\,dx
      &=\lim_{B\to\infty}\frac{a^2-B^2}{2}=-\infty.
  
\end{aligned}
$$

Their sum is undefined. The Cauchy principal value nevertheless exists, since $\int_{-A}^A x\,dx=0$ for every $A>0$. :span[Moving the left endpoint twice as fast changes the result. In [Figure 7.10](/notes/maths-analysis/analysis-i/riemann-integration/#fig:integration:principal-value) the negative triangle then has four times the area of the positive one.]{class="pending-review"}

:::

::::figure{id="fig:integration:principal-value"}

[![ Both intervals eventually contain any fixed real number as A\\to\\infty. Only the symmetric choice makes the signed areas under y=x cancel.](/notes/maths-analysis/figures/principal-value.svg){.tikz-diagram}](/notes/maths-analysis/figures/principal-value.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 7.10. :span[Both intervals eventually contain any fixed real number as $A\to\infty$. Only the symmetric choice makes the signed areas under $y=x$ cancel.]{class="pending-review"}

:::

::::

:::div{id="ex:analysis-i:power-singularity" class="result example"}

**Example 7.6.3 (A power singularity).** Take $p>0$ in $\int_0^1 x^{-p}\,dx$. On a truncated interval $[\varepsilon,1]$ with $0<\varepsilon<1$, the fundamental theorem gives

$$
\int_\varepsilon^1\frac1{x^p}\,dx
      =\begin{cases}
        -\ln\varepsilon,&p=1,\\[2pt]
        \dfrac{1-\varepsilon^{1-p}}{1-p},&p\ne1.
      \end{cases}
$$

If $p=1$ or $p>1$, the corresponding expression tends to $+\infty$ as $\varepsilon\to0^+$. If $0<p<1$, the power $\varepsilon^{1-p}\to0$. Hence the integral converges precisely when $0<p<1$ and then

$$
\int_0^1\frac1{x^p}\,dx=\frac1{1-p}.
$$

Even in this range, the function remains unbounded near zero, unlike a Riemann integrable function on $[0,1]$.

:::

::::div{class="pending-review"}

:::div{id="ex:analysis-i:logarithmic-singularity" class="result example"}

**Example 7.6.4 (A logarithmic singularity).** The logarithm is unbounded at zero, but integration by parts evaluates its improper integral on $(0,1]$. For $0<\varepsilon<1$,

$$
\begin{aligned}
    \int_\varepsilon^1\ln x\,dx
      &=\bigl[x\ln x-x\bigr]_\varepsilon^1\\
      &=-1-\varepsilon\ln\varepsilon+\varepsilon.
  
\end{aligned}
$$

As $\varepsilon\to0^+$, both $-\ln\varepsilon$ and $1/\varepsilon$ tend to $+\infty$. Their derivatives have ratio $\varepsilon$. By L’Hôpital’s rule in [§ 6.6](/notes/maths-analysis/analysis-i/differentiation-and-applications/#sec:analysis-i:lhopital-rules), $-\varepsilon\ln\varepsilon\to0$. Thus $\int_0^1\ln x\,dx=-1$.

:::

::::

:::div{id="ex:analysis-i:exponential-tail" class="result example"}

**Example 7.6.5 (Integrating the exponential tail).** Another example is

$$
\begin{aligned}
    \int_0^\infty e^{-x}\,dx
      &=\lim_{A\to\infty}\int_0^A e^{-x}\,dx\\
      &=\lim_{A\to\infty}(1-e^{-A})=1.
  
\end{aligned}
$$

:::

### Comparing improper integrals {id="comparing-improper-integrals"}

:span[The preceding examples have explicit antiderivatives. To decide whether an integral converges without finding one, we can compare tails, just as we did for series.]{class="pending-review"}

:::div{id="thm:analysis-i:improper-integral-comparison" class="result theorem"}

**Theorem 7.6.6 (Comparison test for improper integrals).** Suppose $f$ and $g$ are Riemann integrable on every finite subinterval $[a,A]\subseteq[a,\infty)$ and $|f(x)|\le g(x)$ throughout this domain. If $\int_a^\infty g(x)\,dx$ is finite, then $\int_a^\infty f(x)\,dx$ converges.

:::

:::div{class="proof"}

*Proof.* For any $a<A<B$, the integral triangle inequality and order preservation give

$$
\left|\int_A^B f(x)\,dx\right|\le\int_A^B g(x)\,dx.
$$

But the right-hand side is the difference between the two truncated integrals of $g$ with endpoints $B$ and $A$. It tends to zero as $A,B\to\infty$, since both truncated integrals tend to the same finite limit. Therefore

$$
\left|\int_a^B f(x)\,dx-\int_a^A f(x)\,dx\right|\to0.
$$

:span[In particular, the truncated integrals with integer endpoints $n>a$ form a Cauchy sequence, so they have a finite limit. For any real $B$ tending to infinity, take $A=\lfloor B\rfloor$. The same estimate shows that the difference between the truncations at $B$ and $A$ tends to zero. Thus all the truncated integrals tend to that same limit.]{class="pending-review"} ◻

:::

In particular, convergence of the integral of $|f|$ at infinity implies convergence of the integral of $f$. An analogous comparison holds at a singular finite endpoint. :span[When the integral of $|f|$ converges, we say that the integral of $f$ converges *absolutely*. If the integral of $f$ converges while that of $|f|$ diverges, the convergence is *conditional*.]{class="pending-review"} [^83]

:::notes{id="footnotes-82"}

[^83]: :span[Here is Gabriel’s horn from [§ 4.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#sec:analysis-i:comparison-tests). Rotate $y=1/x$ for $x\ge1$ about the $x$-axis. The disks give volume $\pi\int_1^\infty x^{-2}\,dx=\pi$. A ring of the surface has circumference $2\pi/x$ and slant width $ds=\sqrt{1+x^{-4}}\,dx\ge dx$. The area up to $R$ is at least $2\pi\int_1^R dx/x=2\pi\ln R$, which grows without bound.]{class="pending-review"}

:::

::statement{key="ps11:reciprocal-substitution"}

::statement{key="ps11:improper-power-integral"}

### Oscillatory integrals {id="oscillatory-integrals"}

:span[When the integral of $|f|$ diverges, comparison by magnitude can miss cancellation. Recall how summation by parts exploited bounded partial sums in [§ 4.3](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#sec:analysis-i:dirichlet-test). For an integral, the corresponding quantity is the accumulated integral of the oscillating factor.]{class="pending-review"}

:::div{id="thm:analysis-i:dirichlet-integral-test" class="result theorem"}

**Theorem 7.6.9 (Dirichlet’s test for improper integrals).** Let $f,g$ be continuously differentiable on $[a,\infty)$. Suppose $F(x)=\int_a^x f(t)\,dt$ is bounded and that

$$
\int_a^\infty |g'(x)|\,dx<\infty,
    \qquad \lim_{x\to\infty}g(x)=0.
$$

Then $\int_a^\infty f(x)g(x)\,dx$ converges.

:::

:::div{class="proof"}

*Proof.* On a finite interval $[a,R]$, the fundamental theorem gives $F'=f$. Integration by parts therefore yields

$$
\begin{aligned}
    \int_a^R f(x)g(x)\,dx
      &=F(R)g(R)-F(a)g(a)\\
      &\quad-\int_a^R F(x)g'(x)\,dx.
  
\end{aligned}
$$

Since $F$ is bounded and $g(R)\to0$, the product $F(R)g(R)\to0$. Moreover, with a bound $C>0$ such that $|F(x)|\le C$,

$$
\int_a^R |F(x)g'(x)|\,dx\le C\int_a^R|g'(x)|\,dx.
$$

The right-hand integral converges as $R\to\infty$ by assumption. The comparison test shows that the integral of $Fg'$ converges. Thus each term of the integration-by-parts identity has a finite limit as $R\to\infty$, proving the assertion. ◻

:::

:::div{id="thm:analysis-i:decreasing-oscillatory-integrals" class="result corollary"}

**Corollary 7.6.10 (Sine and cosine with a decreasing amplitude).** If $g$ is nonnegative, continuously differentiable, nonincreasing on $[a,\infty)$, and $g(x)\to0$ as $x\to\infty$, then both

$$
\int_a^\infty g(x)\sin x\,dx,
    \qquad\int_a^\infty g(x)\cos x\,dx
$$

converge.

:::

:::div{class="proof"}

*Proof.* The accumulated integrals of $\sin x$ and $\cos x$ from $a$ to a variable endpoint are bounded. By monotonicity, $g'\le0$, so

$$
\begin{aligned}
    \int_a^\infty |g'(x)|\,dx
      &=-\lim_{R\to\infty}\int_a^R g'(x)\,dx\\
      &=-\lim_{R\to\infty}(g(R)-g(a))=g(a).
  
\end{aligned}
$$

All the hypotheses of [Theorem 7.6.9](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:dirichlet-integral-test) hold for $f(x)=\sin x$ and for $f(x)=\cos x$. ◻

:::

The same convergence assertion holds for a finite-valued nonnegative nonincreasing amplitude tending to zero without the differentiability assumption. We state this more general version without proof.

::::div{id="ex:analysis-i:dirichlet-integral" class="result example"}

**Example 7.6.11 (The Dirichlet integral).** Take $f(t)=\sin t$ and $g(t)=1/t$ on $[1,\infty)$. The integral $F(x)=\int_1^x\sin t\,dt=\cos1-\cos x$ is bounded. Moreover, $g(t)\to0$ and

$$
\int_1^\infty|g'(t)|\,dt=\int_1^\infty\frac1{t^2}\,dt=1.
$$

Therefore $\int_1^\infty(\sin t)/t\,dt$ converges. Near zero, $\sin t/t\to1$, so the integrand can be continuously extended to zero and the complete integral from zero to infinity converges. Its exact value, which we state without proof, is

$$
\int_0^\infty\frac{\sin x}{x}\,dx=\frac\pi2.
$$

:::div{class="pending-review"}

To test absolute convergence, split the tail at the zeros of the sine function. On each interval $[k\pi,(k+1)\pi]$ with $k\ge1$, the sine has constant sign in the interior, so

$$
\begin{aligned}
      \int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}{x}\,dx
        &\ge\frac1{(k+1)\pi}\int_{k\pi}^{(k+1)\pi}|\sin x|\,dx\\
        &=\frac2{(k+1)\pi}.
    
\end{aligned}
$$

The harmonic series diverges, so these lower bounds give

$$
\int_0^\infty\frac{|\sin x|}{x}\,dx=+\infty.
$$

The Dirichlet integral therefore converges conditionally.

:::

The oscillation of the sine function produces cancellation in the convergent integral. :span[In [Figure 7.11](/notes/maths-analysis/analysis-i/riemann-integration/#fig:integration:dirichlet-lobes), the darker lobes change sign when we take the absolute value. Their areas now add to those of the lighter lobes.]{class="pending-review"} On the cosine side, the same theorem gives convergence of $\int_1^\infty(\cos t)/t\,dt$. :span[The integral $\int_0^\infty(\cos t)/t\,dt$ diverges, however, because $\cos t\ge1/2$ for sufficiently small positive $t$, and the integral of $1/(2t)$ diverges at zero.]{class="pending-review"}

::::

::::figure{id="fig:integration:dirichlet-lobes"}

[![ The two tails start at \\pi. On successive intervals of length \\pi the numerator repeats in magnitude, while the denominator grows. Each lobe has less area than the preceding one.](/notes/maths-analysis/figures/dirichlet-lobes.svg){.tikz-diagram}](/notes/maths-analysis/figures/dirichlet-lobes.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 7.11. :span[The two tails start at $\pi$. On successive intervals of length $\pi$ the numerator repeats in magnitude, while the denominator grows. Each lobe has less area than the preceding one.]{class="pending-review"}

:::

::::

:::div{id="ex:analysis-i:fresnel-integral" class="result example"}

**Example 7.6.12 (A Fresnel integral).** For $R>1$, let $I(R)=\int_1^R\cos(u^2)\,du$. The substitution $x=u^2$ gives $dx=2u\,du$ and $du=dx/(2\sqrt{x})$, so

$$
I(R)=\int_1^{R^2}\frac{\cos x}{2\sqrt{x}}\,dx.
$$

The amplitude $g(x)=1/(2\sqrt{x})$ is positive, continuously differentiable and decreasing to zero on $[1,\infty)$. By [Corollary 7.6.10](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:decreasing-oscillatory-integrals), the right-hand integral has a limit as $R^2\to\infty$. Hence $\int_1^\infty\cos(u^2)\,du$ converges.

:::

[^84]

:::notes{id="footnotes-83"}

[^84]: :span[The peaks of $\cos(u^2)$ keep reaching one. What shrinks is the distance between them. Two successive peaks at $u$ and $v$ satisfy $v^2-u^2=2\pi$, so $v-u=2\pi/(v+u)$. The substitution makes these peaks equally spaced and transfers the shrinking widths to the amplitude.]{class="pending-review"}

:::

::statement{key="ps10:exponential-oscillatory-integral"}

::statement{key="ps11:cubic-oscillatory-integral"}

### Special functions and integrals {id="sec:analysis-i:special-integrals"}

The Gaussian integral is an important example of an absolutely convergent improper integral whose value is

$$
\int_{-\infty}^\infty e^{-t^2}\,dt=\sqrt{\pi}.
$$

The evaluation is stated here without proof. Integration also defines special functions. The sine integral, arising in applications in engineering and physics, is given by

$$
\operatorname{Si}(t)=\int_0^t\frac{\sin x}{x}\,dx.
$$

The gamma function is defined for $x>0$ by the convergent improper integral

$$
\Gamma(x)=\int_0^\infty t^{x-1}e^{-t}\,dt.
$$

[^85]

:::notes{id="footnotes-84"}

[^85]: :span[What might half a factorial mean? Integration by parts gives $\Gamma(x+1)=x\Gamma(x)$ for $x>0$, and $\Gamma(1)=1$, so $\Gamma(n+1)=n!$. With $t=u^2$ the Gaussian integral gives $\Gamma(1/2)=\sqrt{\pi}$. This extension assigns $(1/2)!$ the value $\sqrt{\pi}/2$.]{class="pending-review"}

:::

::statement{key="ps11:gaussian-tail"}

### The Euler–Mascheroni constant {id="sec:analysis-i:euler-mascheroni"}

:span[The integral $\int_1^R dx/x=\ln R$ diverges as $R\to\infty$. So does the harmonic series from [§ 4.1](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#sec:analysis-i:number-series). How far apart are the sum and the integral when we stop both at the same integer?]{class="pending-review"} We can compare this growth with that of the logarithm by setting

$$
H_n=\sum_{k=1}^n\frac1k,\qquad \gamma_n=H_n-\ln n.
$$

The difference, unlike either of its two terms, converges. [^86]

:::notes{id="footnotes-85"}

[^86]: :span[Euler called this constant $C$ and estimated it as $0.577218$ in a paper printed in 1740 ([Euler 1740a, sec. 11](/notes/maths-analysis/references/#ref-Euler1740Harmonic)). His logarithm was $\ln(n+1)$. The two choices differ by $\ln(1+1/n)$, which tends to zero. To see his choice in [Figure 7.12](/notes/maths-analysis/analysis-i/riemann-integration/#fig:integration:euler-excess), extend the curve to the right edge of the last rectangle.]{class="pending-review"}

:::

:::div{id="thm:analysis-i:euler-mascheroni" class="result theorem"}

**Theorem 7.6.16 (Convergence to the Euler–Mascheroni constant).** The sequence $(\gamma_n)$ is positive and strictly decreasing, so its limit exists. We denote this limit by

$$
\gamma=\lim_{n\to\infty}(H_n-\ln n)=0.577\ldots.
$$

:::

::::div{class="proof"}

*Proof.* For $1\le a<b$, the mean value theorem applied to the logarithm gives a $\xi\in(a,b)$ such that

$$
\frac{\ln b-\ln a}{b-a}=\frac1\xi.
$$

Since $1/b<1/\xi<1/a$, multiplying by $b-a$ yields

$$
\frac{b-a}{b}<\ln b-\ln a<\frac{b-a}{a}.
$$

Setting $a=n$ and $b=n+1$ in the left inequality gives

$$
\begin{aligned}
    \gamma_n-\gamma_{n+1}
      &=\left(\sum_{k=1}^n\frac1k-\ln n\right)
         -\left(\sum_{k=1}^{n+1}\frac1k-\ln(n+1)\right)\\
      &=\ln(n+1)-\ln n-\frac1{n+1}>0.
  
\end{aligned}
$$

Thus $(\gamma_n)$ is strictly decreasing.

By the fundamental theorem of calculus, $\ln n=\int_1^n x^{-1}\,dx$.

:::div{class="pending-review"}

Splitting the integral at the integers $1,\ldots,n$ gives

$$
\begin{aligned}
    \gamma_n
      &=\sum_{k=1}^n\frac1k-\sum_{k=1}^{n-1}\int_k^{k+1}\frac{dx}{x}\\
      &=\frac1n+\sum_{k=1}^{n-1}\int_k^{k+1}\left(\frac1k-\frac1x\right)dx
      >0.
  
\end{aligned}
$$

Indeed each integrand is nonnegative on its interval, while $1/n>0$. In [Figure 7.12](/notes/maths-analysis/analysis-i/riemann-integration/#fig:integration:euler-excess), these integrals are the small regions above the curve. The last rectangle contributes its entire area. For $n=1$ the sum is empty and the same inequality holds.

:::

By [Theorem 3.2.1](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#thm:analysis-i:monotone-convergence), the positive decreasing sequence converges. ◻

::::

:::::div{class="margin-figure"}

::::figure{id="fig:integration:euler-excess"}

[![ The five rectangles have total area H\_5. Removing the area \\ln 5 under the curve from 1 to 5 leaves the shaded area \\gamma\_5.](/notes/maths-analysis/figures/euler-excess.svg){.tikz-diagram}](/notes/maths-analysis/figures/euler-excess.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 7.12. :span[The five rectangles have total area $H_5$. Removing the area $\ln 5$ under the curve from $1$ to $5$ leaves the shaded area $\gamma_5$.]{class="pending-review"}

:::

::::

:::::

The constant has the improper integral representation

$$
\gamma=-\int_0^{\infty}e^{-x}\ln x\,dx.
$$

Like the Gaussian evaluation in :span[[§ 7.6](/notes/maths-analysis/analysis-i/riemann-integration/#sec:analysis-i:special-integrals)]{class="pending-review"}, this equality is stated here without proof.

The approximation $H_n-\ln n$ can be improved by correction terms. Euler’s estimate and Ramanujan’s estimate, respectively, begin with

$$
\begin{aligned}
  \gamma&\approx H_n-\ln n-\frac1{2n}+\frac1{12n^2},\\
  \gamma&\approx H_n-\frac{\ln n+\ln(n+1)}{2}
    -\frac1{6n(n+1)}+\frac1{30n^2(n+1)^2}.
\end{aligned}
$$

These are truncations of asymptotic expansions. We do not derive them or give bounds for their omitted terms here.

:span[The next exercise shifts the argument of the logarithm. The Taylor expansion in [Exercise 6.4.3](/notes/maths-analysis/analysis-i/differentiation-and-applications/#ex:ps08:logarithmic-series) gives a way to measure the effect of this shift.]{class="pending-review"}

::statement{key="ps11:euler-constant-estimate"}
