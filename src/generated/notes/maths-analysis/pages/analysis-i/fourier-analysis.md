---
title: "Fourier analysis"
group: "Part I"
order: 14
part: "Part I"
chapter: 9
page: "215"
outline: [{"id": "sec:analysis-i:fourier-series", "title": "9.1 Fourier series", "level": 2}, {"id": "sec:analysis-i:trigonometric-polynomials", "title": "Trigonometric polynomials", "level": 3}, {"id": "sec:analysis-i:fourier-projection", "title": "Inner products and orthogonal projection", "level": 3}, {"id": "sec:analysis-i:trigonometric-fourier-coefficients", "title": "The trigonometric Fourier coefficients", "level": 3}, {"id": "sec:analysis-i:complete-function-systems", "title": "Complete systems of functions", "level": 3}, {"id": "sec:analysis-i:convergence-of-fourier-series", "title": "9.2 Convergence of Fourier series", "level": 2}, {"id": "sec:analysis-i:trigonometric-mean-square", "title": "Trigonometric approximation in mean square", "level": 3}, {"id": "sec:analysis-i:bessel-inequality", "title": "Bessel’s inequality and completeness", "level": 3}, {"id": "complete-spaces-and-parsevals-identity", "title": "Complete spaces and Parseval’s identity", "level": 3}, {"id": "sec:analysis-i:legendre-approximation", "title": "Polynomial approximation in mean square", "level": 3}, {"id": "sec:analysis-i:square-integrable-functions", "title": "Square-integrable functions", "level": 3}, {"id": "parsevals-identity-on-an-interval-and-the-basel-sum", "title": "Parseval’s identity on an interval and the Basel sum", "level": 3}, {"id": "sec:analysis-i:fourier-pointwise-convergence", "title": "Pointwise convergence and local regularity", "level": 3}]
---

# Chapter 9. Fourier analysis {id="ch:analysis-i:fourier-analysis"}

## 9.1 Fourier series {id="sec:analysis-i:fourier-series"}

:span[A continuous function with period $2\pi$ takes the same value at $0$ and $2\pi$. An ordinary polynomial that approximates it on this interval may give different values at the two endpoints. Can we make the approximation periodic too? The circle in [§ 8.5](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#sec:analysis-i:algebras-of-functions) suggests using sines and cosines. How should we choose their coefficients?]{class="pending-review"} [^98]

:::notes{id="footnotes-97"}

[^98]: Fourier’s *Théorie analytique de la chaleur* (1822) uses trigonometric expansions to solve heat-conduction problems  ([Fourier 1822](/notes/maths-analysis/references/#ref-Fourier1822)). The physical problem was to follow an initial temperature distribution over time. This programme connected analysis with partial differential equations and became foundational for frequency methods in physics and signal analysis. See [Figure 9.1](/notes/maths-analysis/analysis-i/fourier-analysis/#fig:portrait:fourier).

:::

:::::div{class="margin-figure"}

::::figure{id="fig:portrait:fourier"}

![Joseph Fourier](/notes/maths-analysis/figures/fourier.jpg)

:::figcaption

Figure 9.1. Joseph Fourier. ([MacTutor History of Mathematics n.d.s](/notes/maths-analysis/references/#ref-PortraitFourier); [Bookofproofs contributors, n.d.](/notes/maths-analysis/references/#ref-BookofproofsPortraits))

:::

::::

:::::

### Trigonometric polynomials {id="sec:analysis-i:trigonometric-polynomials"}

For continuous functions with period $2\pi$, one full period determines all the remaining values. The intervals $[0,2\pi]$ and $[-\pi,\pi]$ are equally convenient choices for a full period.

:::div{id="thm:analysis-i:continuous-periodic-functions" class="result definition"}

**Definition 9.1.1 (Continuous periodic functions).** Let $C_{2\pi}$ denote the space of all real-valued continuous functions on $\mathbb{R}$ satisfying $f(t+2\pi)=f(t)$ for all $t\in\mathbb{R}$. Equivalently, these functions are determined by their restrictions to $[0,2\pi]$, where the endpoints satisfy $f(0)=f(2\pi)$.

:::

The unit circle gives a geometric representation of one period, as in [Figure 9.2](/notes/maths-analysis/analysis-i/fourier-analysis/#fig:analysis-i:fourier-circle). The angles $0$ and $2\pi$ determine the same point. If $s,t\in[0,2\pi)$ are distinct, at least one of $\cos s\ne\cos t$ and $\sin s\ne\sin t$ must hold. Thus the two coordinate functions together separate points of the circle. We use this observation when studying the density of trigonometric polynomials.

:::::div{class="margin-figure"}

::::figure{id="fig:analysis-i:fourier-circle"}

[![The angles t and 2\\pi-t give the points P and Q. The dashed chord shows why cosine alone cannot distinguish them. Their sines have opposite signs. The angles 0 and 2\\pi give the same point (1,0).](/notes/maths-analysis/figures/fourier-circle.svg){.tikz-diagram}](/notes/maths-analysis/figures/fourier-circle.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.2. :span[The angles $t$ and $2\pi-t$ give the points $P$ and $Q$. The dashed chord shows why cosine alone cannot distinguish them. Their sines have opposite signs. The angles $0$ and $2\pi$ give the same point $(1,0)$.]{class="pending-review"}

:::

::::

:::::

:::div{id="thm:analysis-i:trigonometric-polynomial" class="result definition"}

**Definition 9.1.2 (Trigonometric polynomial).** A real trigonometric polynomial of degree at most $n$ is a function of the form

$$
p_n(t)=a_0+\sum_{m=1}^n
      \bigl(a_m\cos(mt)+b_m\sin(mt)\bigr),
$$

with real coefficients $a_m$ and $b_m$.

:::

The trigonometric polynomials form the algebra generated by the functions $1$, $\cos t$ and $\sin t$. Indeed, the trigonometric addition formulas turn products of sine and cosine into finite sums of the same modes. Repeated use of the addition formulas also generates each $\cos(mt)$ and $\sin(mt)$ from $\cos t$ and $\sin t$. These are the functions from which we will construct approximations to continuous periodic functions.

:span[For example, take $p_3(t)=\sin t+\tfrac12\sin(3t)$. Near $0$ the two terms reinforce each other. At $t=\pi/2$ the second term cuts the height of the first in half ([Figure 9.3](/notes/maths-analysis/analysis-i/fourier-analysis/#fig:fourier:mode-synthesis)).]{class="pending-review"}

::::figure{id="fig:fourier:mode-synthesis"}

[![Read down the dashed line to add the two heights, 1+(-1/2)=1/2. The third harmonic makes three oscillations in the time the first makes one. Their sum has a dip at the first wave’s crest.](/notes/maths-analysis/figures/mode-synthesis.svg){.tikz-diagram}](/notes/maths-analysis/figures/mode-synthesis.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.3. :span[Read down the dashed line to add the two heights, $1+(-1/2)=1/2$. The third harmonic makes three oscillations in the time the first makes one. Their sum has a dip at the first wave’s crest.]{class="pending-review"}

:::

::::

[^99]

:::notes{id="footnotes-98"}

[^99]: :span[How do you add waves with a piece of wire? In the tide predictor described by Thomson and Tait in 1883 ([Thomson and Tait 1883](/notes/maths-analysis/references/#ref-ThomsonTait1883)), each pulley rose and fell with one component of the tide. A wire ran over and under the pulleys. The motion of its free end added up the waves, tracing the predicted water level at a port.]{class="pending-review"}

:::

:::div{id="thm:analysis-i:trigonometric-density" class="result theorem"}

**Theorem 9.1.3 (Density of trigonometric polynomials).** For every $f\in C_{2\pi}$ and $\varepsilon>0$, there exists a trigonometric polynomial $p$ such that $|f(t)-p(t)|<\varepsilon$ for all $t\in\mathbb{R}$.

:::

::::div{class="proof"}

*Proof.*

:::div{class="pending-review"}

Give the unit circle $K\subset\mathbb{R}^2$ the Euclidean metric. The map $q:\mathbb{R}\to K$ given by $q(t)=(\cos t,\sin t)$ is continuous. For any open cover of $K$, the preimages under $q$ form an open cover of $[0,2\pi]$. By [Theorem 2.4.2](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#thm:analysis-i:heine-borel), finitely many suffice. The corresponding sets cover $K$ since $q([0,2\pi])=K$, so $K$ is compact.

Periodicity makes $F(q(t))=f(t)$ well defined on $K$. To see that $F$ is continuous near $q(s)$, choose the angle $t$ with $|t-s|<\pi/2$ on the open semicircle centred at $q(s)$. For $(x,y)=q(t)$ we have

$$
y\cos s-x\sin s=\sin(t-s).
$$

Sine is continuous and strictly increasing on $[-\pi/2,\pi/2]$, so its inverse is continuous by [Theorem 5.3.7](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:continuous-inverse). Thus $t$ depends continuously on $(x,y)$ on this arc, and so does $f(t)$.

The polynomials in $x$ and $y$ contain $1$ and separate points of $K$. By [Theorem 8.5.5](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:stone-weierstrass) there is such a polynomial $P$ with $\|F-P\|_\infty<\varepsilon$ on $K$. Then $p(t)=P(\cos t,\sin t)$ is a trigonometric polynomial and

$$
|f(t)-p(t)|=|F(q(t))-P(q(t))|<\varepsilon
      \qquad(t\in\mathbb{R}).
$$

:::

 ◻

::::

### Inner products and orthogonal projection {id="sec:analysis-i:fourier-projection"}

:::div{class="pending-review"}

Uniform density guarantees that some polynomial gives a small error. Suppose instead that we have fixed the highest frequency $N$. We want to choose the coefficients of $p_N$ to minimise

$$
\|f-p_N\|_2^2=\int_{-\pi}^{\pi}(f(t)-p_N(t))^2\,dt.
$$

This is the square of the integral norm in [Definition 8.3.10](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:integral-p-norm) with $p=2$. Expanding the square introduces the product $f(t)p_N(t)$. Integrating such products gives us a way to do geometry with functions.

:::

:::div{id="thm:analysis-i:real-inner-product" class="result definition"}

**Definition 9.1.4 (Real inner product).** A real inner product on a real vector space $U$ is a map $(\cdot,\cdot):U\times U\to\mathbb{R}$ satisfying, for all $u,v,w\in U$ and $c\in\mathbb{R}$,

$$
\begin{aligned}
      (u,v)&=(v,u),\\
      (u+v,w)&=(u,w)+(v,w),\\
      (cu,v)&=c(u,v),\\
      (u,u)&\ge 0,
    \end{aligned}
$$

with $(u,u)=0$ if and only if $u=0$.

:::

The induced norm is $\|u\|=(u,u)^{1/2}$. Two vectors $u,v$ are *orthogonal*, written $u\perp v$, if $(u,v)=0$. By expanding the inner product, orthogonality gives the Pythagorean identity

$$
\|u+v\|^2=\|u\|^2+\|v\|^2.
$$

Convergence in the induced norm means that $u_n\to u$ if $\|u_n-u\|\to 0$ as $n\to\infty$.

:::div{class="pending-review"}

To see why this is a norm, take $v\ne0$ and use $\|u-cv\|^2\ge0$ for $c=(u,v)/(v,v)$ to obtain the Cauchy–Schwarz inequality $|(u,v)|\le\|u\|\|v\|$. When $v=0$, the inequality is immediate. In particular,

$$
\|u+v\|^2\le\|u\|^2+2\|u\|\|v\|+\|v\|^2,
$$

so taking square roots gives the triangle inequality. Positive definiteness and homogeneity follow directly from the inner product axioms.

:::

Let $a<b$. For real-valued continuous functions on $[a,b]$, the inner product

$$
(f,g)=\int_a^b f(x)g(x)\,dx
$$

replaces the coordinate sum used for vectors. Linearity and symmetry follow from the properties of the integral. Its positive definiteness follows from continuity. If $f$ is nonzero at some point, then $f^2$ is positive on a subinterval of positive length, so $\int_a^b f^2(x)\,dx>0$. :span[The mean squared error of an approximation $g$ to $f$ is $\|f-g\|_2^2/(b-a)$. It tends to zero precisely when $\|f-g\|_2$ does. We call this *mean-square convergence*.]{class="pending-review"}

If $u_1,\ldots,u_m$ are nonzero, mutually orthogonal vectors, then they are linearly independent. To see this, suppose that $\sum_{i=1}^m c_i u_i=0$ and take the inner product with $u_j$. All terms except $c_j(u_j,u_j)$ vanish. Since $u_j\ne0$, we obtain $c_j=0$ for each $j$. Consequently $V=\operatorname{span}\{u_1,\ldots,u_m\}$ has dimension $m$.

For a fixed $u\in U$, consider the best-approximation problem

$$
\eta=\inf\{\|u-v\|\mid v\in V\}.
$$

In Euclidean geometry, the shortest distance from a point to a plane is attained along the perpendicular to the plane ([Figure 9.4](/notes/maths-analysis/analysis-i/fourier-analysis/#fig:analysis-i:fourier-projection)). The same idea will allow us to solve this problem with functions.

:::::div{class="margin-figure"}

::::figure{id="fig:analysis-i:fourier-projection"}

[![The residual w=u-v is perpendicular to V. Choosing another point v^\* adds a leg of length \\\|v-v^\*\\\| to the right triangle. The dashed hypotenuse measures the new error \\\|u-v^\*\\\|.](/notes/maths-analysis/figures/fourier-projection.svg){.tikz-diagram}](/notes/maths-analysis/figures/fourier-projection.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.4. :span[The residual $w=u-v$ is perpendicular to $V$. Choosing another point $v^*$ adds a leg of length $\|v-v^*\|$ to the right triangle. The dashed hypotenuse measures the new error $\|u-v^*\|$.]{class="pending-review"}

:::

::::

:::::

:::div{id="thm:analysis-i:fourier-projection" class="result proposition"}

**Proposition 9.1.5 (Orthogonal projection and Fourier coefficients).** Let $u_1,\ldots,u_m$ be mutually orthogonal nonzero vectors of an inner product space $U$, and let $V$ be their span. Given $u\in U$, the unique element $v\in V$ minimising $\|u-v\|$ is the orthogonal projection

$$
v=\sum_{i=1}^m a_i u_i,\qquad
    a_i=\frac{(u,u_i)}{\|u_i\|^2}.
$$

:::

:::div{class="proof"}

*Proof.* Choose the coefficients so that the residual $w=u-v$ is orthogonal to every $u_i$. Orthogonality is equivalent to

$$
(u,u_i)=\sum_{j=1}^m a_j(u_j,u_i)
      =a_i(u_i,u_i),
$$

which determines the asserted $a_i$. Conversely, with these coefficients the equations hold, and linearity gives $(w,z)=0$ for every $z\in V$.

Let $v^*\in V$ be arbitrary. Because $v-v^*\in V$ and $w\perp V$, the Pythagorean identity gives

$$
\begin{aligned}
    \|u-v^*\|^2
      &=\|v+w-v^*\|^2\\
      &=\|v-v^*\|^2+\|w\|^2\\
      &\ge\|w\|^2=\|u-v\|^2.
  
\end{aligned}
$$

Equality holds exactly when $v=v^*$, so $v$ attains the infimum and is the unique minimiser. ◻

:::

[^100]

:::notes{id="footnotes-99"}

[^100]: :span[An appendix to Legendre’s 1805 book on comet orbits asks how to reconcile observations that disagree  ([Legendre 1805](/notes/maths-analysis/references/#ref-Legendre1805)). His analogy was mechanical. Place equal masses at the observed points. Their centre of gravity minimises the sum of the squared distances to those points.]{class="pending-review"}

:::

The scalars $a_i$ are called the *Fourier coefficients* of $u$ with respect to the chosen orthogonal family, and the finite sum $\sum_{i=1}^m a_i u_i$ is its Fourier expansion along that family. If the vectors are orthonormal, meaning $\|u_i\|=1$ for all $i$, the denominators disappear and the projection becomes

$$
v=\sum_{i=1}^m(u,u_i)u_i.
$$

### The trigonometric Fourier coefficients {id="sec:analysis-i:trigonometric-fourier-coefficients"}

With respect to the inner product on $[-\pi,\pi]$, the functions $1$, $\cos(nt)$ and $\sin(nt)$ ($n\ge1$) form an orthogonal system. For any positive integers $m,n$, integration using the product-to-sum identities gives

$$
\begin{aligned}
    (1,1)&=2\pi,\\
    (1,\cos(nt))&=(1,\sin(nt))=0,\\
    (\cos(mt),\sin(nt))&=0,\\
    (\cos(mt),\cos(nt))&=\pi\delta_{mn},\\
    (\sin(mt),\sin(nt))&=\pi\delta_{mn},
  \end{aligned}
$$

where $\delta_{mn}$ is $1$ if $m=n$ and $0$ otherwise. For example, when $m\ne n$, the product of the two cosines is $\tfrac12(\cos((m-n)t)+\cos((m+n)t))$ and both terms integrate to zero over the period. For $m=n$, the constant term contributes $\pi$. :span[For $m=1$ and $n=2$ we can see the cancellation directly in [Figure 9.5](/notes/maths-analysis/analysis-i/fourier-analysis/#fig:fourier:mode-products). Shifting $t$ by $\pi$ reverses the sign of $\cos t$ and leaves $\cos(2t)$ unchanged.]{class="pending-review"}

::::figure{id="fig:fourier:mode-products"}

[![In the first graph, shift the left half to the right by \\pi. Each positive area matches a negative one, so the integral is zero. In the second graph both factors change sign together. The square has average value 1/2 and integral \\pi.](/notes/maths-analysis/figures/mode-products.svg){.tikz-diagram}](/notes/maths-analysis/figures/mode-products.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.5. :span[In the first graph, shift the left half to the right by $\pi$. Each positive area matches a negative one, so the integral is zero. In the second graph both factors change sign together. The square has average value $1/2$ and integral $\pi$.]{class="pending-review"}

:::

::::

Dividing each function by its norm gives the orthonormal system

$$
\frac{1}{\sqrt{2\pi}},\quad
  \frac{\cos(nt)}{\sqrt{\pi}},\quad
  \frac{\sin(nt)}{\sqrt{\pi}}
  \quad(n=1,2,\ldots).
$$

The corresponding coefficients of a function $f$ are

:::div{id="eq:analysis-i:normalized-fourier-coefficients" class="equation"}

$$
\begin{aligned}
    a_0&=\frac{1}{\sqrt{2\pi}}
      \int_{-\pi}^{\pi} f(t)\,dt,\\
    a_n&=\frac{1}{\sqrt{\pi}}
      \int_{-\pi}^{\pi} f(t)\cos(nt)\,dt,\\
    b_n&=\frac{1}{\sqrt{\pi}}
      \int_{-\pi}^{\pi} f(t)\sin(nt)\,dt
      \quad(n\ge1).
  \end{aligned}\tag{9.1}
$$

:::

These definitions use the orthonormal convention from [Proposition 9.1.5](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:fourier-projection). The Fourier series of $f$ is conventionally written

:::div{id="eq:analysis-i:trigonometric-fourier-series" class="equation"}

$$
\begin{aligned}
    f(t)\sim\frac{a_0}{\sqrt{2\pi}}
      +\sum_{n=1}^{\infty}\left(
        a_n\frac{\cos(nt)}{\sqrt{\pi}}
        +b_n\frac{\sin(nt)}{\sqrt{\pi}}\right).
  \end{aligned}\tag{9.2}
$$

:::

The symbol $\sim$ indicates that the expression is the Fourier series associated to $f$. Whether it converges to the value $f(t)$ requires a separate argument.

The partial sum $S_N f$ of [Equation 9.2](/notes/maths-analysis/analysis-i/fourier-analysis/#eq:analysis-i:trigonometric-fourier-series) through the $N$th mode is a trigonometric polynomial of degree at most $N$. By [Proposition 9.1.5](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:fourier-projection) it uniquely minimises the integrated squared distance from $f$ among these polynomials.

### Complete systems of functions {id="sec:analysis-i:complete-function-systems"}

:span[Could two different continuous periodic functions have exactly the same Fourier coefficients? Their difference would be orthogonal to every mode. This is a question about the whole system of functions, even though we compute the coefficients one at a time.]{class="pending-review"}

:::div{id="thm:analysis-i:complete-orthogonal-system" class="result definition"}

**Definition 9.1.6 (Complete orthogonal system).** An orthogonal family $S$ of nonzero vectors of $U$ is *complete* in $U$ if

$$
(w,s)=0\text{ for all }s\in S
    \quad\Longrightarrow\quad w=0.
$$

:::

Thus there is no additional nonzero vector perpendicular to every member of a complete orthogonal system.

:::div{id="thm:analysis-i:finite-orthogonal-completeness" class="result theorem"}

**Theorem 9.1.7 (Completeness of finite orthogonal systems).** A finite orthogonal family of nonzero vectors in $U$ is complete if and only if it is a basis for $U$.

:::

:::div{class="proof"}

*Proof.* Let the family be $S=\{u_1,\ldots,u_m\}$ and suppose first that it is complete. Given $u\in U$, apply [Proposition 9.1.5](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:fourier-projection) to its span $V$. Then $u=v+w$, with $v\in V$ and $w\perp V$. In particular, $(w,u_i)=0$ for each $i$, hence by completeness $w=0$. Therefore $u=v\in V$, which proves that $S$ spans $U$. We already know that $S$ is linearly independent, so it is a basis.

:span[Conversely, if $S$ is a basis and $(w,u_i)=0$ for every $i$, then writing $w$ as a linear combination of the $u_i$ gives $(w,w)=0$. Consequently $w=0$, and $S$ is complete.]{class="pending-review"} ◻

:::

:span[For an infinite system, a function may require arbitrarily many terms to approximate it. We can test whether any nonzero function is orthogonal to every term by using uniform density. First try the argument on ordinary polynomials.]{class="pending-review"}

:::div{id="thm:analysis-i:monomial-completeness" class="result example"}

**Example 9.1.8 (Completeness of the monomials).** Suppose $f\in C[a,b]$ satisfies

$$
\int_a^b f(x)x^n\,dx=0
    \quad\text{for every }n=0,1,2,\ldots.
$$

Then $f$ is identically zero. Thus the monomials $1,x,x^2,\ldots$ form a complete system in the sense that only the zero function is orthogonal to all of them.

By linearity of the integral, $(f,p)=0$ for every polynomial $p$. Given $\varepsilon>0$, the Weierstrass approximation theorem ([Theorem 8.5.1](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:weierstrass-approximation)) supplies a polynomial $p$ with $|f(x)-p(x)|<\varepsilon$ for all $x\in[a,b]$. Expanding the square and using $(f,p)=0$, we find that

$$
\begin{aligned}
    \int_a^b f(x)^2\,dx
      &=\int_a^b\bigl(f(x)-p(x)+p(x)\bigr)^2\,dx\\
      &=\int_a^b(f(x)-p(x))^2\,dx
          -\int_a^b p(x)^2\,dx\\
      &\le\int_a^b(f(x)-p(x))^2\,dx\\
      &\le\varepsilon^2(b-a).
  
\end{aligned}
$$

Since $\varepsilon$ is arbitrary, $\int_a^b f(x)^2\,dx=0$, and positive definiteness gives $f=0$.

:::

:span[Uniform density gave us completeness without assuming orthogonality of the monomials. For trigonometric polynomials we have both density and orthogonality of the modes.]{class="pending-review"}

It follows that if $f\in C_{2\pi}$ satisfies the orthogonality conditions

$$
\begin{aligned}
    \int_{-\pi}^{\pi} f(t)\cos(nt)\,dt&=0,
      &&n=0,1,2,\ldots,\\
    \int_{-\pi}^{\pi} f(t)\sin(nt)\,dt&=0,
      &&n=1,2,\ldots,
  \end{aligned}
$$

then $f=0$. Indeed the proof of [Example 9.1.8](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:monomial-completeness) applies with trigonometric polynomials in place of ordinary polynomials, using [Theorem 9.1.3](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:trigonometric-density). :span[Applying this conclusion to the difference of two continuous periodic functions shows that their Fourier coefficients determine them uniquely.]{class="pending-review"} [^101]

:::notes{id="footnotes-100"}

[^101]: :span[Fourier studied heat flowing round a ring insulated from its surroundings ([Fourier 1822](/notes/maths-analysis/references/#ref-Fourier1822), ch. IV). On a ring of radius one, a temperature wave $\cos(nx)$ fades by a factor $e^{-Kn^2t}$ in time $t$, where $K>0$ is the thermal diffusivity. A wave with three crests loses half its amplitude in a ninth of the time it takes a wave with one crest.]{class="pending-review"}

:::

::statement{key="ps11:trigonometric-completeness"}

:span[We can now distinguish two questions. Knowing all the coefficients determines $f$ in $C_{2\pi}$. How close to $f$ is the approximation obtained by keeping only the first $N$ modes?]{class="pending-review"}

## 9.2 Convergence of Fourier series {id="sec:analysis-i:convergence-of-fourier-series"}

:span[The Fourier partial sum $S_N f$ minimises the integral of the squared error among trigonometric polynomials of degree at most $N$. Can we use the density theorem to show that this error tends to zero?]{class="pending-review"} [^102]

:::notes{id="footnotes-101"}

[^102]: Dirichlet’s 1829 paper establishes convergence under specific conditions and examines shortcomings in earlier arguments  ([Dirichlet 1829](/notes/maths-analysis/references/#ref-Dirichlet1829)). Riemann later revisited representation and integration ([Riemann 1867](/notes/maths-analysis/references/#ref-Riemann1867)). This sequence of problems explains why Fourier analysis helped drive more careful definitions of function, continuity, and convergence.

:::

### Trigonometric approximation in mean square {id="sec:analysis-i:trigonometric-mean-square"}

The projection $S_N f$ :span[with coefficients given by]{class="pending-review"} [Equation 9.1](/notes/maths-analysis/analysis-i/fourier-analysis/#eq:analysis-i:normalized-fourier-coefficients) approximates $f\in C_{2\pi}$ in mean square. Indeed, fix $\varepsilon>0$. By [Theorem 9.1.3](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:trigonometric-density), choose a trigonometric polynomial $p$ with $|f(t)-p(t)|<\varepsilon$ for all $t\in\mathbb{R}$. For every $N$ at least the degree of $p$, optimality of $S_N f$ yields

$$
\int_{-\pi}^{\pi}|f(t)-S_N f(t)|^2\,dt
    \le\int_{-\pi}^{\pi}|f(t)-p(t)|^2\,dt
    \le2\pi\varepsilon^2.
$$

Thus $\|f-S_N f\|_2\to0$.

:::div{class="pending-review"}

Since $f-S_N f$ is orthogonal to each of the modes in $S_N f$, the Pythagorean identity gives

$$
\|f\|_2^2=a_0^2+\sum_{n=1}^N(a_n^2+b_n^2)+\|f-S_N f\|_2^2.
$$

:::

:span[Letting $N\to\infty$ gives the trigonometric form of *Parseval’s identity*,]{class="pending-review"}

:::div{id="eq:analysis-i:trigonometric-parseval" class="equation"}

$$
\int_{-\pi}^{\pi}|f(t)|^2\,dt
    =a_0^2+\sum_{n=1}^{\infty}(a_n^2+b_n^2).\tag{9.3}
$$

:::

[^103]

:::notes{id="footnotes-102"}

[^103]: :span[Even a smooth wave can fool a sampler. Take $N$ equally spaced readings per period. At $t_j=2\pi j/N$, the angles $(N+1)t_j$ and $t_j$ differ by $2\pi j$. The waves $\sin((N+1)t)$ and $\sin t$ give identical samples, yet their inner product over a period is zero. This is *aliasing*.]{class="pending-review"}

:::

### Bessel’s inequality and completeness {id="sec:analysis-i:bessel-inequality"}

:span[Orthogonality gave the finite identity. Uniform density made the error tend to zero. What can we still conclude for an arbitrary orthonormal system when we have no density theorem?]{class="pending-review"}

Suppose $\{u_i\}_{i=1}^{\infty}$ is an orthonormal system in a real inner product space $U$, so $(u_i,u_j)=0$ when $i\ne j$ and $(u_i,u_i)=1$. For each fixed $u\in U$, define $a_i=(u,u_i)$ and the finite projections

$$
v_N=\sum_{i=1}^N a_i u_i.
$$

By [Proposition 9.1.5](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:fourier-projection), the error $u-v_N$ is orthogonal to every $u_i$ with $i\le N$. We can therefore apply the Pythagorean identity to understand the limit as the number of included directions increases.

:::div{id="thm:analysis-i:bessel-inequality" class="result theorem"}

**Theorem 9.2.1 (Bessel’s inequality).** For an orthonormal system $\{u_i\}_{i=1}^{\infty}$ and $u\in U$, the Fourier coefficients satisfy

$$
\sum_{i=1}^{\infty}|(u,u_i)|^2\le\|u\|^2.
$$

The sum of squares converges, and the finite version of the inequality holds for any finite orthonormal system.

:::

:::div{class="proof"}

*Proof.* Write $u=v_N+w_N$ with $w_N\perp v_N$. Since the $u_i$ are orthonormal, the squared norm of this decomposition is

$$
\|u\|^2=\|v_N\|^2+\|w_N\|^2
      =\sum_{i=1}^N a_i^2+\|w_N\|^2.
$$

In particular, $\sum_{i=1}^N a_i^2\le\|u\|^2$ for each $N$. The partial sums of the nonnegative series are increasing and bounded above, so they converge to a number at most $\|u\|^2$. ◻

:::

Since $\sum a_i^2$ converges, its terms tend to zero, and hence $a_i\to0$. Bessel’s inequality also controls how much a finite projection changes when additional directions are included.

:span[Subtract the squared-norm identities for $N$ and $N+1$. The drop in squared error is exactly the square of the new coefficient, as [Figure 9.6](/notes/maths-analysis/analysis-i/fourier-analysis/#fig:fourier:bessel-residual) shows.]{class="pending-review"}

::::figure{id="fig:fourier:bessel-residual"}

[![Each row has length \\\|u\\\|^2. The first N terms keep their values. The next term takes a piece of length a\_\{N+1\}^2 from the white region representing the squared error.](/notes/maths-analysis/figures/bessel-residual.svg){.tikz-diagram}](/notes/maths-analysis/figures/bessel-residual.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.6. :span[Each row has length $\|u\|^2$. The first $N$ terms keep their values. The next term takes a piece of length $a_{N+1}^2$ from the white region representing the squared error.]{class="pending-review"}

:::

::::

:::div{id="thm:analysis-i:orthogonal-partial-sums-cauchy" class="result theorem"}

**Theorem 9.2.2 (Fourier partial sums are Cauchy).** With the coefficients $a_i=(u,u_i)$ as above, the sequence $v_N=\sum_{i=1}^N a_i u_i$ is Cauchy in the norm of $U$.

:::

:::div{class="proof"}

*Proof.* For $N_1<N_2$, orthonormality gives

$$
\begin{aligned}
    \|v_{N_2}-v_{N_1}\|^2
      &=\left\|\sum_{i=N_1+1}^{N_2} a_i u_i\right\|^2\\
      &=\sum_{i=N_1+1}^{N_2}a_i^2.
  
\end{aligned}
$$

The right-hand side tends to zero as $N_1,N_2\to\infty$ by the Cauchy criterion for the convergent series $\sum_{i=1}^{\infty}a_i^2$. ◻

:::

### Complete spaces and Parseval’s identity {id="complete-spaces-and-parsevals-identity"}

:span[To guarantee that *every* Cauchy sequence converges to an element of the space, we need completeness.]{class="pending-review"} Recall the metric notion of completeness from [Definition 2.1.2](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#thm:analysis-i:complete-metric-space). For a normed vector space $U$, the distance between $u$ and $v$ is $\|u-v\|$.

:::div{id="thm:analysis-i:banach-and-hilbert-spaces" class="result definition"}

**Definition 9.2.3 (Banach and Hilbert spaces).** A Banach space is a normed vector space in which every Cauchy sequence in the norm converges to a vector of the space. A Hilbert space is an inner product space which is complete in the norm $\|u\|=(u,u)^{1/2}$.

:::

:span[For example, a Cauchy sequence in $C[a,b]$ with the supremum norm converges uniformly by [Theorem 8.3.23](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-cauchy-criterion). Its limit is continuous by [Theorem 8.3.4](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#thm:analysis-i:uniform-limit-continuity), so $C[a,b]$ is a Banach space.]{class="pending-review"} The inner product norm of a Hilbert space makes it a Banach space.

Two different notions of completeness occur here. Completeness of the space guarantees the existence of a limit of the Cauchy projections. Completeness of the orthogonal system, in the sense of [Definition 9.1.6](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:complete-orthogonal-system), determines whether the residual is zero.

:::div{id="thm:analysis-i:parseval-identity" class="result theorem"}

**Theorem 9.2.4 (Parseval’s identity and complete systems).** Let $U$ be a Hilbert space and $\{u_i\}_{i=1}^{\infty}$ an orthonormal system in $U$. The system is complete if and only if Parseval’s identity

$$
\|u\|^2=\sum_{i=1}^{\infty}|(u,u_i)|^2
$$

holds for every $u\in U$. In that case every $u\in U$ admits the norm-convergent Fourier expansion

$$
u=\sum_{i=1}^{\infty}(u,u_i)u_i.
$$

:::

::::div{class="proof"}

*Proof.* By [Theorem 9.2.2](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:orthogonal-partial-sums-cauchy), the sequence $v_N=\sum_{i=1}^N (u,u_i)u_i$ is Cauchy. :span[Since $U$ is Hilbert, there exists a vector $v\in U$ such that $\|v_N-v\|\to0$.]{class="pending-review"} Write $w=u-v$. Fix $i$ and take $N\ge i$ so $(u-v_N,u_i)=0$.

:::div{class="pending-review"}

Bessel’s inequality for the single unit vector $u_i$ gives

$$
|(w,u_i)|=|(v_N-v,u_i)|\le\|v_N-v\|\to0.
$$

:::

Hence $(w,u_i)=0$ for every $i$.

:::div{class="pending-review"}

For $w_N=u-v_N$, the reverse triangle inequality gives

$$
\bigl|\|w_N\|-\|w\|\bigr|\le\|w_N-w\|=\|v_N-v\|\to0.
$$

:::

:span[Taking limits in the finite Pythagorean identity from the proof of [Theorem 9.2.1](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:bessel-inequality) yields]{class="pending-review"}

$$
\|u\|^2=\sum_{i=1}^{\infty}|(u,u_i)|^2+\|w\|^2.
$$

If the orthonormal family is complete, the preceding orthogonality equations force $w=0$. This yields both Parseval’s identity and the stated expansion.

Conversely, if Parseval’s identity holds for all $u\in U$, take a vector orthogonal to every $u_i$. All its Fourier coefficients vanish, so its norm is zero. Thus the vector is zero, and the system is complete. ◻

::::

[^104]

:::notes{id="footnotes-103"}

[^104]: :span[A recording keeps just enough coefficients to capture $99\%$ of a signal’s energy $\|u\|^2$. How large is the error? The discarded coefficients account for $1\%$ of the energy. Taking the square root gives an error of $10\%$ of the original norm.]{class="pending-review"}

:::

### Polynomial approximation in mean square {id="sec:analysis-i:legendre-approximation"}

:span[How can we use the same projection method for ordinary polynomials?]{class="pending-review"} The monomials in [Example 9.1.8](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:monomial-completeness) form a complete system of functions on $[-1,1]$ by the Weierstrass theorem. :span[They are not mutually orthogonal, since $(1,x^2)=2/3$. At each step, subtract from $x^n$ its projection onto the polynomials of degree less than $n$. The remainder is orthogonal to all those polynomials and still has degree $n$. This is the Gram–Schmidt procedure.]{class="pending-review"} With the usual normalisation $P_n(1)=1$, these are the Legendre polynomials.

:::div{id="thm:analysis-i:legendre-polynomials" class="result example"}

**Example 9.2.5 (Legendre polynomials).** The first four Legendre polynomials are

$$
\begin{aligned}
      P_0(x)&=1, &P_1(x)&=x,\\
      P_2(x)&=\frac12(3x^2-1),&
      P_3(x)&=\frac12(5x^3-3x).
    \end{aligned}
$$

More generally, the Rodrigues formula is

$$
P_n(x)=\frac{1}{2^n n!}
      \frac{d^n}{dx^n}\bigl((x^2-1)^n\bigr).
$$

With the inner product $(f,g)=\int_{-1}^{1} f(x)g(x)\,dx$, the orthogonality and norm formula is

$$
(P_m,P_n)=\frac{2}{2n+1}\delta_{mn}.
$$

We state the general Rodrigues and norm formulas without proof. In particular, dividing each polynomial by its norm gives the orthonormal system

$$
u_n(x)=\sqrt{\frac{2n+1}{2}}P_n(x),
    \qquad n=0,1,2,\ldots.
$$

:::

:span[The first orthogonality condition, $(P_n,P_0)=0$ for $n\ge1$, says that the signed area under $P_n$ vanishes. In [Figure 9.7](/notes/maths-analysis/analysis-i/fourier-analysis/#fig:fourier:legendre-polynomials) the odd polynomials cancel by symmetry. For $P_2$ the two outer regions together balance the middle one.]{class="pending-review"}

::::figure{id="fig:fourier:legendre-polynomials"}

[![ Each polynomial passes through (1,1). After the constant polynomial, the light and dark regions have equal area in each panel.](/notes/maths-analysis/figures/legendre-polynomials.svg){.tikz-diagram}](/notes/maths-analysis/figures/legendre-polynomials.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.7. :span[Each polynomial passes through $(1,1)$. After the constant polynomial, the light and dark regions have equal area in each panel.]{class="pending-review"}

:::

::::

Here $\|f\|_2=\bigl(\int_{-1}^1 |f(x)|^2\,dx\bigr)^{1/2}$. If $u(x)$ is approximated by polynomials $v_N(x)=\sum_{n=0}^N a_n u_n(x)$ in this norm, then

$$
\lim_{N\to\infty}\int_{-1}^1
    \left(u(x)-\sum_{n=0}^N a_nu_n(x)\right)^2\,dx=0.
$$

The least-squares polynomial approximants are obtained by taking $a_n=(u,u_n)$ as in [Proposition 9.1.5](/notes/maths-analysis/analysis-i/fourier-analysis/#thm:analysis-i:fourier-projection).

For continuous $u$ on $[-1,1]$, the Weierstrass theorem gives ordinary polynomial approximants of arbitrarily small uniform error. :span[If one such polynomial $p$ has uniform error at most $\varepsilon$, then $\|u-p\|_2^2\le2\varepsilon^2$. For every $N$ at least the degree of $p$, the best approximation $v_N$ has $\|u-v_N\|_2^2\le\|u-p\|_2^2$.]{class="pending-review"} Thus $v_N\to u$ in the norm $\|\cdot\|_2$.

### Square-integrable functions {id="sec:analysis-i:square-integrable-functions"}

On $C[a,b]$, a nonzero value persists on a neighbourhood and forces a positive squared norm. For discontinuous functions, the integral of the square can be zero even when the function is nonzero at some points. :span[To extend mean-square approximation to functions with jumps we must decide when to regard two functions as the same. In $L^2(a,b)$ we identify functions whose difference has zero integrated square.]{class="pending-review"}

:::div{class="pending-review"}

This space consists of equivalence classes of real-valued functions with $\int_a^b |f(x)|^2\,dx<\infty$. Functions that agree except on a set of measure zero represent the same element. The inner product and norm are

$$
\begin{aligned}
      (f,g)&=\int_a^b f(x)g(x)\,dx,\\
      \|f\|_2&=\left(\int_a^b |f(x)|^2\,dx\right)^{1/2}.
    \end{aligned}
$$

The full definition uses Lebesgue integration. We use only the square-integrable setting here and state without proof that $L^2(a,b)$ is a Hilbert space.

:::

[^105]

:::notes{id="footnotes-104"}

[^105]: :span[Imagine a meter that reads a signal at ten fixed instants. A signal equal to $1$ at just those instants and $0$ elsewhere gives ten readings of $1$. In $L^2$ the same signal represents the zero vector. Point evaluation depends on which representative you choose.]{class="pending-review"}

:::

:::div{id="thm:analysis-i:thomae-square-integral" class="result example"}

**Example 9.2.6 (Thomae’s function and the square-integral norm).** Recall Thomae’s function from [Example 5.1.12](/notes/maths-analysis/analysis-i/continuity/#thm:analysis-i:thomae-function),

$$
T(x)=\begin{cases}
      1/q,&x=p/q\in\mathbb{Q}\text{ in lowest terms},\\
      0,&x\notin\mathbb{Q},
    \end{cases}
$$

with $q>0$. :span[It is continuous at every irrational point and discontinuous at every rational point.]{class="pending-review"} The discontinuities form a countable set, and a countable set has measure zero. Therefore $T$ is continuous almost everywhere, consistent with its Riemann integrability established in [Example 7.3.6](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:thomae-integrability).

Moreover $0\le T^2\le T$, and the integral of $T$ over any finite closed interval is zero. Hence its squared integral norm is zero although $T$ takes positive values at all rationals. In $L^2(a,b)$, $T$ and the zero function are the same element.

:::

:::div{class="pending-review"}

On $[-1,1]$, the Legendre system gives mean-square approximation for every element of $L^2(-1,1)$. We use without proof that continuous functions are dense in this space. First approximate a given element by a continuous function within $\varepsilon/2$ in the integral norm. Then approximate that function by a polynomial within $\varepsilon/2$ in the same norm. The triangle inequality gives an error less than $\varepsilon$, and the best polynomial approximation of the same degree can only improve the bound.

:::

### Parseval’s identity on an interval and the Basel sum {id="parsevals-identity-on-an-interval-and-the-basel-sum"}

:::div{class="pending-review"}

We can now drop the periodic endpoint condition in [§ 9.2](/notes/maths-analysis/analysis-i/fourier-analysis/#sec:analysis-i:trigonometric-mean-square). Mean-square convergence and [Equation 9.3](/notes/maths-analysis/analysis-i/fourier-analysis/#eq:analysis-i:trigonometric-parseval) extend to $L^2(-\pi,\pi)$. The extension uses the fact, stated without proof here, that continuous periodic functions restricted to $[-\pi,\pi]$ are dense in $L^2(-\pi,\pi)$ in the integral norm. Indeed, after choosing a continuous periodic function close to $f$ in this norm, we may approximate it by a trigonometric polynomial as above. The triangle inequality then gives arbitrarily accurate trigonometric polynomial approximations to $f$ in mean square. Optimality gives the same error bound for the projections $S_N f$ of every sufficiently high degree. Taking the limit in the finite Pythagorean identity gives Parseval’s identity as before.

:::

:::div{class="pending-review"}

In particular, if $f\in C[-\pi,\pi]$ and all its trigonometric Fourier coefficients vanish, then $\|f\|_2=0$ by [Equation 9.3](/notes/maths-analysis/analysis-i/fourier-analysis/#eq:analysis-i:trigonometric-parseval). Since $f$ is continuous, $f$ vanishes at every point, including both endpoints. The trigonometric system is therefore also complete for continuous functions on $[-\pi,\pi]$ that are not assumed periodic.

:::

:::div{id="thm:analysis-i:basel-sum" class="result example"}

**Example 9.2.7 (The Basel sum).** We can now derive the Basel sum $\sum_{n=1}^{\infty}1/n^2$ introduced earlier in :span[[§ 4.2](/notes/maths-analysis/analysis-i/infinite-series-of-numbers/#sec:analysis-i:basel-problem)]{class="pending-review"}. We apply Parseval’s identity to the function $f(t)=t$ on $[-\pi,\pi]$. This is square-integrable. Since $t$ and $t\cos(nt)$ are odd functions, its Fourier cosine coefficients, including the constant coefficient, are zero.

For the sine coefficients, integration by parts gives

$$
\begin{aligned}
    b_n
      &=\frac{1}{\sqrt{\pi}}
        \int_{-\pi}^{\pi} t\sin(nt)\,dt\\
      &=\frac{1}{\sqrt{\pi}}\left(
        \left[-\frac{t\cos(nt)}{n}\right]_{-\pi}^{\pi}
        +\frac{1}{n}\int_{-\pi}^{\pi}\cos(nt)\,dt\right)\\
      &=\frac{2\sqrt{\pi}(-1)^{n+1}}{n}.
  
\end{aligned}
$$

Applying [Equation 9.3](/notes/maths-analysis/analysis-i/fourier-analysis/#eq:analysis-i:trigonometric-parseval) now gives

$$
4\pi\sum_{n=1}^{\infty}\frac1{n^2}
      =\int_{-\pi}^{\pi}t^2\,dt
      =\frac{2\pi^3}{3}.
$$

Dividing by $4\pi$ proves the Basel identity

$$
\sum_{n=1}^{\infty}\frac1{n^2}=\frac{\pi^2}{6}.
$$

:::

### Pointwise convergence and local regularity {id="sec:analysis-i:fourier-pointwise-convergence"}

The integral norm controls the average squared error of an approximation over a period. The pointwise question concerns the values at individual inputs. The two endpoints of $[-\pi,\pi]$, for instance, are identified by every trigonometric polynomial, whereas the function $t\mapsto t$ takes different values there.

:::div{class="pending-review"}

For $f(t)=t$ the coefficients in the Basel example give

$$
S_N f(t)=2\sum_{n=1}^N\frac{(-1)^{n+1}}{n}\sin(nt).
$$

Every term vanishes at both endpoints. The error there stays equal to $\pi$ in absolute value, even as the integral of the squared error tends to zero. The two rows of [Figure 9.8](/notes/maths-analysis/analysis-i/fourier-analysis/#fig:fourier:linear-partial-sums) show how this can happen.

:::

::::figure{id="fig:fourier:linear-partial-sums"}

[![ The upper row compares S\_N f with the dashed line f(t)=t. Below, the shaded area is the integral of \|f-S\_N f\|^2. The peaks near the endpoints grow narrower while their height stays at \\pi^2.](/notes/maths-analysis/figures/linear-partial-sums.svg){.tikz-diagram}](/notes/maths-analysis/figures/linear-partial-sums.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.8. :span[The upper row compares $S_N f$ with the dashed line $f(t)=t$. Below, the shaded area is the integral of $|f-S_N f|^2$. The peaks near the endpoints grow narrower while their height stays at $\pi^2$.]{class="pending-review"}

:::

::::

:span[Here the periodic extension has a jump at the identified endpoints. To study a Fourier series at a single point, we need information about how the function varies near that point. One way to quantify this variation is to bound it by a power of the distance.]{class="pending-review"}

:::div{id="thm:analysis-i:holder-continuity" class="result definition"}

**Definition 9.2.8 (Hölder continuity at a point).** A function $f$ is Hölder continuous at $t_0$ with exponent $0<\alpha\le1$ if there are constants $C>0$ and $\delta>0$ such that

$$
|f(t)-f(t_0)|\le C|t-t_0|^\alpha
$$

whenever $|t-t_0|<\delta$ and $t$ belongs to the domain of $f$.

:::

This condition controls how fast a function approaches its value at $t_0$. It is one of the useful regularity conditions in the study of pointwise convergence of Fourier series. [^106] :span[For a square-integrable periodic function, the established mean-square convergence does not by itself assert convergence to its value at every point.]{class="pending-review"}

:::notes{id="footnotes-105"}

[^106]: :span[How sharp is the cusp of $f(t)=\sqrt{|t|}$ at $0$? The exponent $1/2$ works with $C=1$. For any larger $\alpha$, the ratio $|t|^{1/2}/|t|^\alpha$ grows without bound as $t\to0$. The exponent records exactly how fast the graph rises.]{class="pending-review"}

:::

::statement{key="ps12:riemann-lebesgue-lemma"}

::statement{key="ps12:square-wave"}

::statement{key="ps12:rectified-sine"}

:::div{class="pending-review"}

The final exercise asks us to integrate the series for $f(t)=t$. Each partial sum vanishes at both endpoints, where $f$ takes the values $-\pi$ and $\pi$. Thus the partial sums cannot converge uniformly to $f$ on $[-\pi,\pi]$. Mean-square convergence suffices for integration. For $-\pi\le a<b\le\pi$, apply [Theorem 7.4.14](/notes/maths-analysis/analysis-i/riemann-integration/#thm:analysis-i:integral-cauchy-schwarz) on $[a,b]$ to $f-S_N f$ and the constant function $1$. It gives

$$
\left|\int_a^b(f(t)-S_N f(t))\,dt\right|
       \le \sqrt{b-a}\,\|f-S_N f\|_2\longrightarrow0,
$$

where the norm is taken over the whole period. Thus the integrals of the partial sums converge to the integral of $f$.

:::

::statement{key="ps12:fourier-series-quadratic"}
