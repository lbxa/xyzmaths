---
title: "Formula sheet"
group: "Appendices"
order: 19
page: "321"
outline: [{"id": "sec:appendix:formula-sheet-sets", "title": "D.1 Sets, prime divisors and finite sums", "level": 2}, {"id": "sec:appendix:formula-sheet-bounds", "title": "D.2 Bounds and continued fractions", "level": 2}, {"id": "sec:appendix:formula-sheet-sequences", "title": "D.3 Convergence of sequences and series", "level": 2}, {"id": "sec:appendix:formula-sheet-continuity", "title": "D.4 Continuity and differentiation", "level": 2}, {"id": "sec:appendix:formula-sheet-taylor", "title": "D.5 Taylor’s theorem and convexity", "level": 2}, {"id": "sec:appendix:formula-sheet-integrals", "title": "D.6 Definite integrals", "level": 2}, {"id": "sec:appendix:formula-sheet-improper", "title": "D.7 Improper integrals", "level": 2}, {"id": "sec:appendix:formula-sheet-uniform", "title": "D.8 Uniform convergence and equicontinuity", "level": 2}, {"id": "sec:appendix:formula-sheet-power-series", "title": "D.9 Power series", "level": 2}, {"id": "sec:appendix:formula-sheet-fourier", "title": "D.10 Fourier series", "level": 2}]
---

# Appendix D. Formula sheet {id="ch:appendix:formula-sheet"}

## D.1 Sets, prime divisors and finite sums {id="sec:appendix:formula-sheet-sets"}

:::div{class="pending-review"}

**Prove a set identity** [Exercise 1.1.1](/notes/maths-analysis/analysis-i/sets-and-foundations/#ex:ps01:de-morgan)

Fix $x$. Read $\cup$ as *some* and $\cap$ as *every*. Negate by swapping the quantifier and negating membership.

**Euclid’s lemma on prime divisors** [Exercise 1.9.2](/notes/maths-analysis/analysis-i/sets-and-foundations/#ex:ps01:prime-roots)

For prime $p$ and integers $a,b$, apply

$$
p\mid ab\implies p\mid a\ \text{or}\ p\mid b.
$$

Repeating gives $p\mid a^k\implies p\mid a$ for $k\ge1$.

*Irrationality.* Suppose $p^{1/k}=a/b$ in lowest terms, $k\ge2$. Then $a^k=pb^k$ forces $p\mid a$. Put $a=pc$. Now $b^k=p^{k-1}c^k$ forces $p\mid b$ too, a contradiction.

:anchor[]{id="sec:appendix:formula-sheet-finite-sums"}

**Simplify before taking limits** [Exercise 1.8.5](/notes/maths-analysis/analysis-i/sets-and-foundations/#ex:ps02:decreasing-sequence)

Pull factors independent of $k$ outside the sum and use

$$
\sum_{k=1}^n k=\frac{n(n+1)}2,\quad
    \sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}6.
$$

:::

## D.2 Bounds and continued fractions {id="sec:appendix:formula-sheet-bounds"}

:::div{class="pending-review"}

**Prove an infimum by a cut** [Exercise 1.8.2](/notes/maths-analysis/analysis-i/sets-and-foundations/#ex:ps03:dedekind-infimum)

For nonempty $S$ bounded below, take all its lower bounds as the left set. For $s\in S$, $s+\varepsilon$ lies on the right for every $\varepsilon>0$. Thus the cut $c$ satisfies $c\le s$, so $c=\inf S$.

:anchor[]{id="sec:appendix:formula-sheet-proof-moves"}

**Newton’s method** [Exercise 1.9.8](/notes/maths-analysis/analysis-i/sets-and-foundations/#ex:ps02:newton-iteration)

*Set up.* The continued fraction repeats, so $b=a+1/b$ for $a\ge1$. Set $F(x)=x-a-1/x$, so $F'(x)=1+1/x^2$. Start with $x_0>0$ and iterate $x_{n+1}=g(x_n)$, where

$$
g(x)=x-\frac{F(x)}{F'(x)}=\frac{ax^2+2x}{1+x^2}.
$$

*Identify the limit.* All terms are positive. If $x_n\to0$, eventually $0<x_n<1$, where $g(x_n)>x_n$. An increasing positive tail cannot tend to zero. Hence any limit $L$ is positive. Solve $L=g(L)$ to get $L^2-aL-1=0$, so $L=b=(a+\sqrt{a^2+4})/2$.

*Prove convergence for $a=3/2$.* Factor the two differences

$$
2-g(x)=\frac{(x-2)^2}{2(1+x^2)},\quad
    g(x)-x=\frac{x(2-x)(2x+1)}{2(1+x^2)}.
$$

If $x_0=2$, every term is $2$. Otherwise the first identity gives $0<x_n<2$ for $n\ge1$. The second gives $x_{n+1}>x_n$ from $n=1$. The bounded increasing tail has a limit, which must be $2$ by the quadratic above.

**Find an empty intersection** [Exercise 1.10.5](/notes/maths-analysis/analysis-i/sets-and-foundations/#ex:ps02:nested-rational-intervals)

Try $(0,1/n)$ for open intervals or $[n,\infty)$ for unbounded ones. In $\mathbb{Q}$ use $[q_n,q_n+10^{-n}]\cap\mathbb{Q}$, where $q_n$ truncates $\sqrt2$ to $n$ decimals. The only candidate is irrational.

:::

:anchor[]{id="sec:appendix:formula-sheet-cardinalities"}

:::div{class="pending-review"}

**Count algebraic numbers** [Exercise 1.12.12](/notes/maths-analysis/analysis-i/sets-and-foundations/#ex:ps01:transcendental-cardinality)

Bound the degree and coefficient magnitudes of nonzero integer polynomials by $n$. Each $n$ gives finitely many roots. Their union is countable. The transcendental reals are therefore uncountable and, under the continuum hypothesis, have size $|\mathbb{R}|$.

:::

## D.3 Convergence of sequences and series {id="sec:appendix:formula-sheet-sequences"}

:::div{class="pending-review"}

**Test a real sequence** [Exercise 3.1.6](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#ex:ps04:exponential-root-limit)

*Known limit.* For each $\varepsilon>0$ find $N$ with $|x_n-L|<\varepsilon$ for all $n\ge N$. To squeeze $(a^n+n)^{1/n}$, $a\ge0$, bound the sum between $M=\max(a^n,n)$ and $2M$. The root tends to $\max(a,1)$.

*Bounded and monotone.* Increasing sequences tend to their supremum, decreasing sequences to their infimum.

**Check for oscillation** [Exercise 3.4.2](/notes/maths-analysis/analysis-i/sequences-of-real-numbers/#ex:ps03:oscillating-sequence)

Equal $\liminf$ and $\limsup$ give the limit, possibly $\pm\infty$. For $1/n+\sin(2\pi n/3)$, split by $n$ modulo $3$. The distinct limits $0,\pm\sqrt3/2$ prove divergence.

*Cauchy.* A real sequence converges iff for each $\varepsilon>0$ some $N$ gives $|x_m-x_n|<\varepsilon$ for all $m>n\ge N$.

:::

:anchor[]{id="sec:appendix:formula-sheet-series"}

:::div{class="pending-review"}

**Classify a series $\sum a_n$** [Exercise 4.1.4](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#ex:ps04:alternating-series)

If $a_n\not\to0$, the series diverges. If $\sum|a_n|$ converges, convergence is *absolute*. If $\sum|a_n|$ diverges, check $S_n=\sum_{k=1}^n a_k$. A finite limit gives *conditional* convergence. Otherwise the series diverges.

*Alternating.* If $a_n=(-1)^nb_n$ and $b_n\downarrow0$, pairing gives $|S_m-S_n|\le b_{n+1}$ for $m>n$, so $(S_n)$ is Cauchy.

**Compare or telescope** [Exercise 4.2.3](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#ex:ps04:shifted-root-series)

Bound positive terms above for convergence, below for divergence. Use $\sum n^{-p}$ (converges iff $p>1$) or $\sum r^n$ (iff $|r|<1$). For $a>0$, rationalise to get $0<1/\sqrt n-1/\sqrt{n+a}\le a/(2n^{3/2})$. For $a=1$, the sum telescopes to $1$.

**Choose the ratio or root test** [Exercise 4.2.7](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#ex:ps04:divergence-tests)

For factorials try $q_n=|a_{n+1}/a_n|$ if $a_n\ne0$ eventually. For powers try $q_n=|a_n|^{1/n}$. If $\limsup q_n<1$, convergence is absolute. If $\liminf q_n>1$, the series diverges. If $q_n\to1$, switch tests.

:::

## D.4 Continuity and differentiation {id="sec:appendix:formula-sheet-continuity"}

:::div{class="pending-review"}

**Disprove uniform continuity** [Exercise 5.4.6](/notes/maths-analysis/analysis-i/continuity/#ex:ps05:square-not-uniformly-continuous)

For $x^2$ on $\mathbb{R}$, try $n$ and $n+1/n$. The input gap tends to $0$ but the squares differ by $2+1/n^2$.

**Compare powers and exponentials** [Exercise 5.5.6](/notes/maths-analysis/analysis-i/continuity/#ex:ps06:exponential-dominates-powers)

For $p>0$, choose an integer $m>p$. Use $e^x\ge x^m/m!$ at $x>0$ to get $x^pe^{-x}\le m!\,x^{p-m}\to0$ as $x\to\infty$. At $0^+$, set $t=-\ln x$. Then $x^p\ln x=-te^{-pt}\to0$.

:::

:anchor[]{id="sec:appendix:formula-sheet-differentiation"}

:::div{class="pending-review"}

**Find a unique fixed point** [Exercise 6.3.8](/notes/maths-analysis/analysis-i/differentiation-and-applications/#ex:ps07:contractive-fixed-point)

For $x_{n+1}=f(x_n)$ with $|f'|\le L<1$ on $\mathbb{R}$, the mean value theorem gives $|x_{k+1}-x_k|\le L^k|x_1-x_0|$. Hence

$$
|x_m-x_n|\le |x_1-x_0|\frac{L^n}{1-L},\quad m>n.
$$

Completeness gives a limit. Continuity makes it fixed. Two fixed points would have distance $d\le Ld$, so $d=0$.

**Take logs of a varying power** [Exercise 6.6.7](/notes/maths-analysis/analysis-i/differentiation-and-applications/#ex:ps07:power-sequence-limits)

If $nu_n\to c$, use $\ln(1+t)/t\to1$ as $t\to0$ to get $n\ln(1+u_n)\to c$. Hence $(1+u_n)^n\to e^c$.

:::

## D.5 Taylor’s theorem and convexity {id="sec:appendix:formula-sheet-taylor"}

:::div{class="pending-review"}

**Use the Lagrange remainder** [Exercise 6.4.3](/notes/maths-analysis/analysis-i/differentiation-and-applications/#ex:ps08:logarithmic-series)

Set $h=x-a$. If $f$ has $n+1$ continuous derivatives from $a$ to $x\ne a$, then for some $\xi$ strictly between them,

$$
f(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}h^k
      +\underbrace{\frac{f^{(n+1)}(\xi)}{(n+1)!}h^{n+1}}_{R_n(x)}.
$$

*Bound the error.* If $|f^{(n+1)}|\le M$ on that segment, then $|R_n(x)|\le M|h|^{n+1}/(n+1)!$. For $\sin$ or $\cos$, take $M=1$.

*Logarithm.* For $\ln(1+x)$ about $0$, use $P_n(x)=\sum_{k=1}^n(-1)^{k-1}x^k/k$. For $-1<x\le1$, integrate $R_n'(t)=(-t)^n/(1+t)$ from $0$ to $x$ to get

$$
|R_n(x)|\le\frac{|x|^{n+1}}{(n+1)\min(1,1+x)}\to0.
$$

For $\ln x$ about $1$, replace $x$ by $x-1$.

**Prove Jensen, then Young** [Exercise 6.5.5](/notes/maths-analysis/analysis-i/differentiation-and-applications/#ex:ps08:jensen)

For $f''\ge0$, average the tangent inequalities $f(x_i)\ge f(m)+f'(m)(x_i-m)$ at $m=\sum w_i x_i$ with $w_i\ge0$, $\sum w_i=1$. For Young use $e^t$ at $p_i\ln x_i$ with $x_i>0$ and weights $1/p_i$.

:::

## D.6 Definite integrals {id="sec:appendix:formula-sheet-integrals"}

:::div{class="pending-review"}

**Recognise a Riemann sum** [Exercise 7.4.4](/notes/maths-analysis/analysis-i/riemann-integration/#ex:ps09:sampled-integral-limit)

Set $h=(b-a)/n$. For integrable $f$, the right sum $h\sum_{k=1}^n f(a+kh)$ tends to $\int_a^b f$. Separate any extra term $hf(a)\to0$. For $x^2$, expand $(a+kh)^2$.

**Deduce $f=0$ from zero area** [Exercise 7.4.10](/notes/maths-analysis/analysis-i/riemann-integration/#ex:ps09:positive-integrals)

For continuous $f\ge0$ on $[a,b]$, $a<b$, any $f(c)>0$ gives $f\ge f(c)/2$ on a subinterval of positive length. This contradicts $\int_a^b f=0$.

**Solve an integral equation** [Exercise 7.5.7](/notes/maths-analysis/analysis-i/riemann-integration/#ex:ps10:integral-equations)

For continuous $f$ and differentiable limits, use

$$
\frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt
      =f(v(x))v'(x)-f(u(x))u'(x).
$$

Solve for $f$. Continuity prevents switching between disjoint roots. Substitute back to check the constant.

**Spot a hidden derivative** [Exercise 7.5.9](/notes/maths-analysis/analysis-i/riemann-integration/#ex:ps10:boundary-integration-by-parts)

For $f\in C^1[a,b]$, write $ff'=(f^2/2)'$. Integrate $x(f^2/2)'$ by parts. If $f(a)=f(b)=0$, this leaves $-\tfrac12\int_a^b f^2$.

:::

## D.7 Improper integrals {id="sec:appendix:formula-sheet-improper"}

:::div{class="pending-review"}

**Reduce to a power integral** [Exercise 7.6.8](/notes/maths-analysis/analysis-i/riemann-integration/#ex:ps11:improper-power-integral)

With $u=1+x^2$, the integral $\int_0^\infty x(1+x^2)^{-p}\,dx$ becomes $\tfrac12\int_1^\infty u^{-p}\,du$. This converges exactly for $p>1$, with value $1/[2(p-1)]$.

**Test an oscillatory integral** [Exercise 7.6.14](/notes/maths-analysis/analysis-i/riemann-integration/#ex:ps11:cubic-oscillatory-integral)

For $\sin(x^3)$ use $u=x^3$ to get $\sin u/(3u^{2/3})$. For $x\sin(e^x)$ use $u=e^x$ to get $(\ln u/u)\sin u$. Both weights eventually decrease to $0$, so Dirichlet applies. For the cubic, bound the absolute integral on $[k\pi,(k+1)\pi]$ below by $2/[3((k+1)\pi)^{2/3}]$ for $k\ge1$. The sum diverges.

:::

## D.8 Uniform convergence and equicontinuity {id="sec:appendix:formula-sheet-uniform"}

:::div{class="pending-review"}

**Prove uniform convergence** [Exercise 8.5.3](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#ex:ps08:bernstein-quadratic)

Find $f(x)$ for fixed $x$. Bound $\sup_x|f_n(x)-f(x)|$ by $B_n\to0$. Choose one $N$ for all $x$ so that $B_n<\varepsilon$ whenever $n\ge N$.

*Bernstein example.* For $f(x)=x^2$ on $[0,1]$, expand $(k/n-x)^2$ in the variance identity. This gives

$$
0\le P_n(x)-x^2=\frac{x(1-x)}n\le\frac1{4n}.
$$

Take any integer $N>1/(4\varepsilon)$.

**Disprove equicontinuity** [Exercise 8.3.2](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#ex:ps05:pointwise-not-uniform)

At a fixed $t$, one $\delta$ must work for every $n$. To disprove this, find $x_n\to t$ with $|f_n(x_n)-f_n(t)|\ge
  \varepsilon_0>0$. For $f_n(x)=nx/(1+n^2x^2)$ on $[0,1]$, take $t=0$. Given any $\delta>0$, choose $n>1/\delta$. Then

$$
1/n<\delta,\qquad |f_n(1/n)-f_n(0)|=1/2.
$$

Thus every $\delta$ fails for $\varepsilon_0=1/2$. For fixed $x>0$, $0\le f_n(x)\le1/(nx)\to0$. The peak rules out uniform convergence to $0$.

**Equicontinuity without convergence** [Exercise 8.3.19](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#ex:ps06:equicontinuous-boundedness)

Uniform convergence in $C[a,b]$ implies equicontinuity. The converse fails. For $f_n(x)=n$ any $\delta$ works, yet $f_n$ diverges everywhere.

**Pass a limit through an integral** [Exercise 8.3.21](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#ex:ps09:uniform-limit-integral)

For integrable $f_n$ converging uniformly to $f$ on $[a,b]$, $|\int_a^b(f_n-f)|\le(b-a)\sup_{[a,b]}|f_n-f|\to0$.

**Test a series of functions** [Exercise 8.4.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#ex:ps06:exponential-continuity)

If $|u_k(x)|\le M_k$ for all $x$ and $\sum M_k<\infty$, the M-test gives uniform convergence of $\sum u_k$. On $[-A,A]$, use $|x^k/k!|\le A^k/k!$.

:::

## D.9 Power series {id="sec:appendix:formula-sheet-power-series"}

:::div{class="pending-review"}

**Test the endpoints separately** [Exercise 8.4.7](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#ex:ps04:scaled-power-series)

For $\sum_{n\ge1}(x/\sqrt3)^n/n^k$, the root test gives $|x|/\sqrt3$, so $R=\sqrt3$. At $x=\pm\sqrt3$, absolute convergence reduces to $\sum n^{-k}$, requiring $k>1$.

:::

## D.10 Fourier series {id="sec:appendix:formula-sheet-fourier"}

:::div{class="pending-review"}

**Use symmetry before integrating** [Exercise 9.2.10](/notes/maths-analysis/analysis-i/fourier-analysis/#ex:ps12:square-wave)

For a real $2\pi$-periodic wave use the convention $f(t)\sim A_0/2+\sum_{n\ge1}(A_n\cos nt+B_n\sin nt)$, where

$$
(A_n,B_n)=\frac1\pi\int_{-\pi}^{\pi}
       f(t)(\cos nt,\sin nt)\,dt.
$$

For odd $f$ keep only sines. For even $f$ drop sines. For $f(t)=\operatorname{sgn}t$ on $(-\pi,\pi)$, $B_n=4/(\pi n)$ for odd $n$ and zero otherwise.

**Turn coefficients into a sum** [Exercise 9.2.12](/notes/maths-analysis/analysis-i/fourier-analysis/#ex:ps12:fourier-series-quadratic)

For real square-integrable $f$, Parseval gives

$$
\frac1\pi\int_{-\pi}^{\pi}f(t)^2\,dt
      =\frac{A_0^2}{2}+\sum_{n=1}^\infty(A_n^2+B_n^2).
$$

For $f(t)=t^2$, use $A_0/2=\pi^2/3$ and $A_n=4(-1)^n/n^2$ for $n\ge1$. Isolate $\sum n^{-4}$.

:::
