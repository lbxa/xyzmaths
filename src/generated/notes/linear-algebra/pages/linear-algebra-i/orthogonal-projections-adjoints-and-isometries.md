---
title: "Orthogonal projections"
group: "Part I"
order: 15
part: "Part I"
chapter: 9
page: "125"
outline: [{"id": "sec:linear-algebra-i:distances-and-polarization", "title": "9.1 Distances and polarization", "level": 2}, {"id": "recovering-a-real-inner-product", "title": "Recovering a real inner product", "level": 3}, {"id": "recovering-a-complex-inner-product", "title": "Recovering a complex inner product", "level": 3}, {"id": "sec:linear-algebra-i:orthogonal-complements-and-projections", "title": "9.2 Orthogonal complements and projections", "level": 2}, {"id": "the-shadow-on-a-line", "title": "The shadow on a line", "level": 3}, {"id": "extending-an-orthonormal-basis", "title": "Extending an orthonormal basis", "level": 3}, {"id": "projecting-onto-a-subspace", "title": "Projecting onto a subspace", "level": 3}, {"id": "sec:linear-algebra-i:orthogonal-polynomials", "title": "Orthogonal polynomials on an interval", "level": 3}, {"id": "sec:linear-algebra-i:finite-fourier-sums", "title": "9.3 Finite Fourier sums", "level": 2}]
---

# Chapter 9. Orthogonal projections {id="ch:linear-algebra-i:orthogonal-projections-adjoints-and-isometries"}

How much of a vector lies along a given line? Its inner product with a unit vector on the line gives the signed component in the real case. Even if we know only lengths, we can recover this pairing by measuring sums and differences.

With several mutually perpendicular directions we can recover one component at a time. Subtracting the components already accounted for gives a way to build an orthonormal basis. We will use this construction for polynomials and see how to read off the coefficients of a Fourier sum.

## 9.1 Distances and polarization {id="sec:linear-algebra-i:distances-and-polarization"}

An inner product induces the norm $\lVert v\rVert=\sqrt{(v,v)}$. One can also specify a norm directly. Such norms occur, for example, on the infinite-dimensional spaces studied in functional analysis.

:::div{id="thm:linear-algebra-i:normed-vector-space" class="result definition"}

**Definition 9.1.1 (Normed vector space).** A *norm* on a real vector space $V$ is a function $N:V\to[0,\infty)$ such that for every $v,w\in V$ and $c\in\mathbb{R}$,

1.  $N(cv)=|c|N(v)$ (absolute homogeneity),

2.  $N(v)=0$ if and only if $v=0$ (positive definiteness),

3.  $N(v+w)\le N(v)+N(w)$ (triangle inequality).

The pair $(V,N)$ is a *normed vector space*, and we often write $\lVert v\rVert$ for $N(v)$.

:::

Applying the triangle inequality to $w$ and $-v$ gives $\lVert w-v\rVert\le\lVert w\rVert+\lVert v\rVert$, as in [Figure 8.2](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#fig:linear-algebra-i:vector-triangles). Given any norm, taking the norm of the difference between two vectors defines the distance function

$$
d(v,w)=\lVert v-w\rVert.
$$

This distance function, or *metric*, makes a normed vector space a metric space.

:::div{id="web:sections/linear-algebra-i/09-orthogonal-projections/01-distances-and-polarization:1250" class="result definition"}

**Definition 9.1.2 (Metric space).** A *metric space* is a set $V$ together with a function $d:V\times V\to[0,\infty)$, called a *metric*, such that for all $x,y,z\in V$,

1.  $d(x,y)=0$ if and only if $x=y$,

2.  $d(x,y)=d(y,x)$ (symmetry), and

3.  $d(x,z)\le d(x,y)+d(y,z)$ (triangle inequality).

:::

For a real coordinate vector $v=(v^1,\ldots,v^n)$, the Euclidean norm is $\lVert v\rVert_2=\sqrt{v\cdot v}$. It belongs to the family of coordinate $p$-norms

$$
\lVert v\rVert_p=\left(\sum_{j=1}^n |v^j|^p\right)^{1/p}
  \quad(1\le p<\infty).
$$

Multiplying $v$ by $c$ multiplies the sum by $|c|^p$. Taking the $p$th root gives the factor $|c|$ required by homogeneity.

Among positive exponents, $1\le p\le\infty$ is precisely the range that gives a norm in every dimension.

In [Figure 9.1](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#fig:linear-algebra-i:taxicab-distance), the taxicab or Manhattan norm ($p=1$) measures a shortest street route. The Euclidean norm ($p=2$) measures the diagonal between the same intersections.

:::::div{class="margin-figure"}

::::figure{id="fig:linear-algebra-i:taxicab-distance"}

[![The taxi travels three blocks east and two north, for a total of 3+2=5. The dashed diagonal has length \\sqrt\{3^2+2^2\}=\\sqrt\{13\} by the Pythagorean theorem.](/notes/linear-algebra/figures/taxicab-distance.svg){.tikz-diagram}](/notes/linear-algebra/figures/taxicab-distance.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.1. The taxi travels three blocks east and two north, for a total of $3+2=5$. The dashed diagonal has length $\sqrt{3^2+2^2}=\sqrt{13}$ by the Pythagorean theorem.

:::

::::

:::::

For $p=\infty$, the infinity norm or maximum norm is[^31]

$$
\lVert v\rVert_\infty=\max_{1\le j\le n}|v^j|.
$$

For a fixed coordinate vector, this is the limit of $\lVert v\rVert_p$ as $p\to\infty$.

:::notes{id="footnotes-29"}

[^31]: A computed solution meets a tolerance $\varepsilon$ in every coordinate exactly when its error vector $e$ satisfies $\lVert e\rVert_\infty\le\varepsilon$. For a sampled signal, the same norm gives the largest absolute amplitude recorded.

:::

### Recovering a real inner product {id="recovering-a-real-inner-product"}

Polarization refers to the procedure of recovering an inner product $(\,\cdot\,,\,\cdot\,)$ from the norm $\lVert \,\cdot\, \rVert$ it induces. Suppose the inner product is real. Subtract the squared length of $v-w$ from that of $v+w$. Since $\lVert u\rVert^2=(u,u)$, this gives

$$
\lVert v+w\rVert^2-\lVert v-w\rVert^2
    =(v+w,v+w)-(v-w,v-w).
$$

Bilinearity lets us expand each inner product in both arguments. In the second expansion, $(-w,-w)=(w,w)$ because the two minus signs cancel. Thus

$$
\begin{aligned}
    (v+w,v+w)&=(v,v)+(v,w)+(w,v)+(w,w),\\
    (v-w,v-w)&=(v,v)-(v,w)-(w,v)+(w,w).
  \end{aligned}
$$

By symmetry, $(w,v)=(v,w)$, so the two cross terms in each row are equal. The terms $(v,v)$ and $(w,w)$ have the same sign in both rows, so subtracting the second row from the first cancels them and gives

$$
\begin{aligned}
    \lVert v+w\rVert^2-\lVert v-w\rVert^2
      &= (v,v)+2(v,w)+(w,w)\\
      &\quad-\bigl((v,v)-2(v,w)+(w,w)\bigr)\\
      &=2(v,w)-\bigl(-2(v,w)\bigr)\\
      &=4(v,w).
  \end{aligned}
$$

Dividing both sides by four gives the *real polarization identity*

$$
(v,w)=\tfrac14\bigl(\lVert v+w\rVert^2-\lVert v-w\rVert^2\bigr).
$$

[Figure 9.2](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#fig:linear-algebra-i:barcode-counts) illustrates this recovery for two DNA strings.

:::::div{class="margin-figure"}

::::figure{id="fig:linear-algebra-i:barcode-counts"}

[![Counting adjacent letter pairs turns each string into a vector. The arrows have squared lengths 5 and 5, and the dashed segment has squared length 2, giving a dot product of (5+5-2)/2=4. Kuksa and Pavlovic used normalized word-count vectors to identify bird species from DNA barcodes (Kuksa and Pavlovic 2009).](/notes/linear-algebra/figures/barcode-counts.svg){.tikz-diagram}](/notes/linear-algebra/figures/barcode-counts.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.2. Counting adjacent letter pairs turns each string into a vector. The arrows have squared lengths $5$ and $5$, and the dashed segment has squared length $2$, giving a dot product of $(5+5-2)/2=4$. Kuksa and Pavlovic used normalized word-count vectors to identify bird species from DNA barcodes ([Kuksa and Pavlovic 2009](/notes/linear-algebra/references/#ref-KuksaPavlovic2009Barcodes)).

:::

::::

:::::

Starting with an arbitrary norm gives a candidate pairing by the same formula. To conclude that this pairing is a real inner product, one must verify positive definiteness, symmetry, and bilinearity as required by [Definition 8.1.1](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#thm:linear-algebra-i:real-inner-product).

### Recovering a complex inner product {id="recovering-a-complex-inner-product"}

Write $z=(v,w)$ and $s=(v,v)+(w,w)$. By conjugate symmetry in [Definition 8.1.2](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#thm:linear-algebra-i:hermitian-inner-product), $(w,v)=\overline z$. Expanding the squared norms gives

$$
\lVert v+w\rVert^2=s+\overline z+z,\qquad
  \lVert v-w\rVert^2=s-\overline z-z.
$$

To distinguish $z$ from $\overline z$, replace $w$ by $iw$. Now $(v,iw)=-iz$, $(iw,v)=i\overline z$, and $(iw,iw)=(w,w)$. Thus

$$
\lVert v+iw\rVert^2=s-iz+i\overline z,\qquad
  \lVert v-iw\rVert^2=s+iz-i\overline z.
$$

Subtract within each pair of identities. Adding $i$ times the second difference to the first cancels the coefficient of $\overline z$ and leaves $4z$. The *complex polarization identity* is therefore

$$
\begin{aligned}
    (v,w)={}&\tfrac14\bigl(\lVert v+w\rVert^2-\lVert v-w\rVert^2\bigr)\\
             &+\tfrac{i}{4}\bigl(\lVert v+iw\rVert^2-\lVert v-iw\rVert^2\bigr).
  \end{aligned}
$$

## 9.2 Orthogonal complements and projections {id="sec:linear-algebra-i:orthogonal-complements-and-projections"}

Let $V$ be a finite-dimensional real or complex inner-product space. Two vectors $v,w$ are orthogonal when $(v,w)=0$. Collecting the vectors orthogonal to every element of a subspace $E\subseteq V$ gives its *orthogonal complement*

$$
E^\perp=\{v\in V\mid (v,w)=0\text{ for every }w\in E\}.
$$

If $v$ belongs to both subspaces, it is orthogonal to itself. Then $(v,v)=0$, so $v=0$. Thus $E\cap E^\perp=\{0\}$, and the two subspaces are transversal in the sense of [§ 7.6](/notes/linear-algebra/linear-algebra-i/eigenvalues-and-diagonalization/#sec:linear-algebra-i:direct-sums). [Figure 9.3](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#fig:linear-algebra-i:plane-orthogonal-complement) shows this intersection for a plane and its normal line.

::::figure{id="fig:linear-algebra-i:plane-orthogonal-complement"}

[![A plane E and its orthogonal complement meet at the origin.](/notes/linear-algebra/figures/plane-orthogonal-complement.svg){.tikz-diagram}](/notes/linear-algebra/figures/plane-orthogonal-complement.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.3. A plane $E$ and its orthogonal complement meet at the origin.

:::

::::

### The shadow on a line {id="the-shadow-on-a-line"}

Fix a nonzero vector $v$. In [Figure 9.4](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#fig:linear-algebra-i:projection-shadow), parallel rays of sunlight meet the line spanned by $v$ at right angles. Following a ray from the tip of $w$ down to the line locates the tip of its *orthogonal projection* $\Pi_v(w)$. The projection lies on the line, so it has the form $cv$. The displacement $w-cv$ from the tip of the shadow back to the tip of $w$ is perpendicular to $v$. Thus $0=(w-cv,v)=(w,v)-c(v,v)$, which determines both the coefficient and the projection,

$$
c=\frac{(w,v)}{\lVert v\rVert^2},\qquad
  \Pi_v(w)=\frac{(w,v)}{\lVert v\rVert^2}\,v.
$$

Here the first argument of the inner product is linear. In the real case we may equally write $(v,w)$ for the numerator.

::::figure{id="fig:linear-algebra-i:projection-shadow"}

[![The thick arrow on the line is the shadow of w. Adding the dashed perpendicular vector w-\\Pi\_v(w) to the shadow recovers w.](/notes/linear-algebra/figures/projection-shadow.svg){.tikz-diagram}](/notes/linear-algebra/figures/projection-shadow.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.4. The thick arrow on the line is the shadow of $w$. Adding the dashed perpendicular vector $w-\Pi_v(w)$ to the shadow recovers $w$.

:::

::::

Writing $u=v/\lVert v\rVert$ gives the perpendicular component as $w-\Pi_v(w)=w-(w,u)u$. Since $\Pi_v(w)$ is perpendicular to this component, $(\Pi_v(w),w)=\lVert\Pi_v(w)\rVert^2$. If $v,w$ are independent and $(w,v)\ne0$, the projection is a nonzero multiple of $v$, so $\Pi_v(w),w$ span the same plane as $v,w$. If $w$ is already perpendicular to $v$, its shadow is zero.

::statement{key="review:unit-vector-decomposition"}

### Extending an orthonormal basis {id="extending-an-orthonormal-basis"}

A family of mutually orthogonal nonzero vectors $v_1,\ldots,v_k$ is linearly independent. Indeed, suppose $\sum_{j=1}^k a^jv_j=0$. Taking the inner product with $v_i$ gives $a^i(v_i,v_i)=0$. Since $(v_i,v_i)>0$, each coefficient vanishes. Dividing each $v_i$ by its norm makes the family orthonormal and preserves its span. An *orthonormal basis*:span[]{id="index:orthonormal-basis:2"}:span[]{id="index:basis-orthonormal:1"} $e_1,\ldots,e_n$, sometimes called a *unitary basis*,:span[]{id="index:unitary-basis-see-orthonormal-basis:1"} satisfies $(e_j,e_k)=\delta_{jk}$, as in [§ 8.5](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#sec:linear-algebra-i:orthogonality-and-coordinate-products). :span[There we chose an inner product to make a given basis orthonormal over $\mathbb{R}$. The same question makes sense over $\mathbb{C}$.]{class="pending-review"}

::statement{key="ps09:prescribed-unitary-basis"}

:span[Now keep the inner product fixed. How can we extend an orthonormal family by one vector?]{class="pending-review"} Suppose $e_1,\ldots,e_k$ form an orthonormal basis of a proper subspace $E_k$. Choose $v$ outside $E_k$, as in [Figure 9.5](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#fig:linear-algebra-i:extending-a-plane). To find a new basis vector perpendicular to $E_k$, subtract from $v$ its component along each of the known basis vectors. The remainder is

$$
r=v-\sum_{j=1}^k(v,e_j)e_j.
$$

For each $1\le i\le k$, orthonormality gives

$$
(r,e_i)=(v,e_i)-\sum_{j=1}^k(v,e_j)(e_j,e_i)
          =(v,e_i)-(v,e_i)=0.
$$

Moreover, $r\ne0$, since otherwise $v$ would equal a linear combination of $e_1,\ldots,e_k$. We can therefore take $e_{k+1}=r/\lVert r\rVert$. Together with the first $k$ vectors it forms an orthonormal basis of $E_{k+1}=\operatorname{span}(E_k\cup\{v\})$. Indeed, the new vector belongs to this span, and adding the subtracted components back to $r$ recovers $v$.

::::figure{id="fig:linear-algebra-i:extending-a-plane"}

[![The unit vectors e\_1 and e\_2 follow the two grid directions in E\_2. The dashed segment from \\Pi\_\{E\_2\}(v) to the tip of v shows the nonzero perpendicular component r.](/notes/linear-algebra/figures/extending-a-plane.svg){.tikz-diagram}](/notes/linear-algebra/figures/extending-a-plane.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.5. The unit vectors $e_1$ and $e_2$ follow the two grid directions in $E_2$. The dashed segment from $\Pi_{E_2}(v)$ to the tip of $v$ shows the nonzero perpendicular component $r$.

:::

::::

This is the *Gram–Schmidt process*.:span[]{id="index:gram-schmidt-process:1"}:span[]{id="index:orthonormal-basis-extension:1"} Starting with the first vector of an ordered basis and normalizing it, take the remaining vectors in order as the successive choices of $v$. At each step the span of the vectors used so far is preserved. In $n=\dim V$ steps this constructs an orthonormal basis of $V$. Starting instead with an orthonormal basis of a subspace $E$ extends that basis to one of $V$. The added vectors then form an orthonormal basis of $E^\perp$.

### Projecting onto a subspace {id="projecting-onto-a-subspace"}

In the extended basis, write $v=\sum_{i=1}^n a^i e_i$.:span[]{id="index:orthonormal-basis-coordinates:1"} Pairing with just one basis vector selects a single coefficient,

$$
(v,e_j)=\sum_{i=1}^n a^i(e_i,e_j)=a^j.
$$

Since we use the first argument for $v$, this calculation also recovers complex coefficients without conjugating them. Thus

$$
v=(v,e_1)e_1+\cdots+(v,e_n)e_n.
$$

Its *orthogonal projection*:span[]{id="index:projection-onto-a-subspace:1"} onto $E$ keeps the first $k$ terms,

$$
\Pi_E(v)=\sum_{j=1}^k(v,e_j)e_j
          =v-\sum_{j=k+1}^n(v,e_j)e_j.
$$

For $k+1\le j\le n$, we have $(\Pi_E(v),e_j)=0$. The discarded terms form $\Pi_{E^\perp}(v)$, the component of $v$ in $E^\perp$. Every $v$ therefore has the unique decomposition

$$
v=\Pi_E(v)+\Pi_{E^\perp}(v),\qquad V=E\oplus E^\perp.
$$

The two projections appear in [Figure 9.6](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#fig:linear-algebra-i:orthogonal-projection-components).

:::::div{class="margin-figure"}

::::figure{id="fig:linear-algebra-i:orthogonal-projection-components"}

[![The projections of v onto E and E^\\perp add up to v.](/notes/linear-algebra/figures/orthogonal-projection-components.svg){.tikz-diagram}](/notes/linear-algebra/figures/orthogonal-projection-components.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.6. The projections of $v$ onto $E$ and $E^\perp$ add up to $v$.

:::

::::

:::::

### Orthogonal polynomials on an interval {id="sec:linear-algebra-i:orthogonal-polynomials"}

Gram–Schmidt also constructs bases of polynomials. The choice of inner product determines which polynomials are orthogonal. On the space of real polynomials, take a nonnegative weight $w$ for which $\int_{-\infty}^{\infty}p(x)^2w(x)\,dx$ is finite for every polynomial $p$ and positive whenever $p\ne0$. The corresponding weighted inner product is

$$
(p,q)_w=\int_{-\infty}^{\infty}p(x)q(x)w(x)\,dx.
$$

The Gaussian $w(x)=e^{-x^2/2}$ is one such weight. Another is the weight equal to $1$ on $[-1,1]$ and $0$ elsewhere. The latter recovers the inner product $(p,q)=\int_{-1}^1p(x)q(x)\,dx$ from [§ 8.2](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#sec:linear-algebra-i:examples-of-inner-products). If $\int_{-1}^1p(x)^2\,dx=0$, continuity and nonnegativity force $p$ to vanish throughout the interval. A polynomial vanishing on an interval is the zero polynomial, which gives positive definiteness.

::statement{key="lec08:weighted-polynomial-pairing"}

For the interval weight, let $E_k$ be the space of polynomials of degree at most $k$. Apply Gram–Schmidt to $1,x,x^2,\ldots$, so that the first $k+1$ orthonormal polynomials $p_0,\ldots,p_k$ span $E_k$. A constant $c$ has squared norm $2c^2$, so we choose $p_0(x)=1/\sqrt{2}$. To extend this basis to $E_1$, write $p_1(x)=a_1x+a_0$. Orthogonality to $p_0$ requires

$$
0=(p_0,p_1)=\frac{1}{\sqrt{2}}\int_{-1}^1(a_1x+a_0)\,dx
    =\sqrt{2}\,a_0.
$$

Thus $p_1(x)=a_1x$. Its squared norm is $\int_{-1}^1a_1^2x^2\,dx=2a_1^2/3$, so choosing the positive leading coefficient gives $p_1(x)=\sqrt{3/2}\,x$.

Rescaling each $p_k$ to have value $1$ at the right endpoint gives the *Legendre polynomials*

$$
L_k(x)=\frac{p_k(x)}{p_k(1)},\qquad L_0(x)=1,\quad L_1(x)=x.
$$

This rescaling preserves orthogonality and degree. The linear operator $D$ on polynomials defined by

$$
D(p)=\frac{d}{dx}\left((1-x^2)\frac{dp}{dx}\right)
$$

has $L_k$ as an eigenfunction with eigenvalue $-k(k+1)$, so $D(L_k)=-k(k+1)L_k$. An explicit expression for the polynomial of degree $k$ is Rodrigues’ formula

$$
L_k(x)=\frac{1}{2^k k!}\frac{d^k}{dx^k}(x^2-1)^k.
$$

These orthogonal functions occur in problems with symmetry in electrostatics and fluid flow.

## 9.3 Finite Fourier sums {id="sec:linear-algebra-i:finite-fourier-sums"}

For the Legendre polynomials we subtracted projections to obtain orthogonal functions. On $[0,2\pi]$ the complex exponentials of integer frequency are already orthogonal. This lets us isolate a single frequency in a sum by taking one inner product.

Fix a nonnegative integer $N$. For each integer $k$ from $-N$ to $N$, let $v_k(x)=e^{ikx}$. On the complex vector space

$$
V_N=\operatorname{span}\{v_{-N},\ldots,v_N\}
$$

use the pairing $(f,g)=\int_0^{2\pi}f(x)\overline{g(x)}\,dx$ from [§ 8.2](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#sec:linear-algebra-i:examples-of-inner-products). Conjugation reverses the sign of the second frequency, so

$$
(v_j,v_k)=\int_0^{2\pi}e^{ijx}e^{-ikx}\,dx
            =\int_0^{2\pi}e^{i(j-k)x}\,dx.
$$

If $j=k$, the integrand is $1$ and the integral is $2\pi$. If $j\ne k$, then $j-k$ is a nonzero integer, and we obtain

$$
\left.\frac{e^{i(j-k)x}}{i(j-k)}\right|_0^{2\pi}
  =\frac{e^{2\pi i(j-k)}-1}{i(j-k)}=0.
$$

[^32] Each $v_k$ has norm $\sqrt{2\pi}$. Thus the functions

$$
u_k(x)=\frac{e^{ikx}}{\sqrt{2\pi}},\qquad -N\le k\le N,
$$

form an orthonormal basis of $V_N$.

:::notes{id="footnotes-30"}

[^32]: Euler’s formula $e^{ix}=\cos x+i\sin x$ gives $e^{2\pi i m}=1$ for every integer $m$.

:::

For $f\in V_N$ the coordinate expansion is

$$
f(x)=\sum_{k=-N}^N(f,u_k)u_k(x).
$$

:::div{class="pending-review"}

One factor of $1/\sqrt{2\pi}$ occurs inside the inner product and another in $u_k(x)$. Writing the sum in terms of the original exponentials therefore gives

$$
f(x)=\sum_{k=-N}^N a_k e^{ikx},\qquad
  a_k=\frac{1}{2\pi}\int_0^{2\pi}f(t)e^{-ikt}\,dt.
$$

:::

The coefficient integrals still make sense for an integrable $2\pi$-periodic function $f$. How well does the finite sum approximate such a function? In what sense, and for which functions, does the sum converge to $f$ as $N$ tends to infinity? These questions lead from finite-dimensional projections to harmonic analysis.
