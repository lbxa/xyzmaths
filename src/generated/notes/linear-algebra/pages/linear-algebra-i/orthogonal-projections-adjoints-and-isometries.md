---
title: "Orthogonal projections, adjoints, and isometries"
group: "Linear Algebra I"
order: 15
part: "Part I · Linear Algebra I"
page: "115"
outline: [{"id": "sec:linear-algebra-i:distances-and-polarization", "title": "9.1 Distances and polarization", "level": 2}, {"id": "recovering-a-real-inner-product", "title": "Recovering a real inner product", "level": 3}, {"id": "recovering-a-complex-inner-product", "title": "Recovering a complex inner product", "level": 3}, {"id": "sec:linear-algebra-i:orthogonal-complements-and-projections", "title": "9.2 Orthogonal complements and projections", "level": 2}, {"id": "the-shadow-on-a-line", "title": "The shadow on a line", "level": 3}, {"id": "extending-an-orthonormal-basis", "title": "Extending an orthonormal basis", "level": 3}, {"id": "projecting-onto-a-subspace", "title": "Projecting onto a subspace", "level": 3}, {"id": "sec:linear-algebra-i:orthogonal-polynomials", "title": "Orthogonal polynomials on an interval", "level": 3}, {"id": "sec:linear-algebra-i:adjoints", "title": "9.3 The adjoint of a linear map", "level": 2}, {"id": "the-matrix-in-orthonormal-bases", "title": "The matrix in orthonormal bases", "level": 3}, {"id": "operations-on-adjoints", "title": "Operations on adjoints", "level": 3}, {"id": "sec:linear-algebra-i:kernels-and-images-of-adjoints", "title": "9.4 Kernels and images of adjoints", "level": 2}, {"id": "sec:linear-algebra-i:isometries-and-translations", "title": "9.5 Isometries and translations", "level": 2}, {"id": "sec:linear-algebra-i:unitary-maps", "title": "9.6 Unitary maps and transformations", "level": 2}]
---

# Chapter 9. Orthogonal projections, adjoints, and isometries {id="ch:linear-algebra-i:orthogonal-projections-adjoints-and-isometries"}

An inner product determines lengths. Conversely, the lengths of sums and differences reveal how two vectors pair. This connection lets us recognize the linear part of a map from the distances it preserves. Orthogonal projection uses the same pairing to find the component of a vector along a subspace. Subtracting that component gives a way to build orthonormal bases, even when the vectors are polynomials.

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

:::div{id="web:sections/linear-algebra-i/09-orthogonal-projections-adjoints-and-isometries/01-distances-and-polarization:1250" class="result definition"}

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

For $p=\infty$, the infinity norm or maximum norm is[^11]

$$
\lVert v\rVert_\infty=\max_{1\le j\le n}|v^j|.
$$

For a fixed coordinate vector, this is the limit of $\lVert v\rVert_p$ as $p\to\infty$.

:::notes{id="footnotes-10"}

[^11]: A computed solution meets a tolerance $\varepsilon$ in every coordinate exactly when its error vector $e$ satisfies $\lVert e\rVert_\infty\le\varepsilon$. For a sampled signal, the same norm gives the largest absolute amplitude recorded.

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

The intersection is $E\cap E^\perp=\{0\}$. [Figure 9.3](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#fig:linear-algebra-i:plane-orthogonal-complement) shows this intersection for a plane and its normal line.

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

### Extending an orthonormal basis {id="extending-an-orthonormal-basis"}

A family of mutually orthogonal nonzero vectors $v_1,\ldots,v_k$ is linearly independent. Indeed, suppose $\sum_{j=1}^k a^jv_j=0$. Taking the inner product with $v_i$ gives $a^i(v_i,v_i)=0$. Since $(v_i,v_i)>0$, each coefficient vanishes. Dividing each $v_i$ by its norm makes the family orthonormal and preserves its span. A *unitary basis* is an orthonormal basis. Its vectors satisfy $(e_j,e_k)=\delta_{jk}$, as in [§ 8.5](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#sec:linear-algebra-i:orthogonality-and-coordinate-products).

Suppose $e_1,\ldots,e_k$ form an orthonormal basis of a proper subspace $E_k$. Choose $v$ outside $E_k$, as in [Figure 9.5](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#fig:linear-algebra-i:extending-a-plane). To find a new basis vector perpendicular to $E_k$, subtract from $v$ its component along each of the known basis vectors. The remainder is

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

This is the *Gram–Schmidt process*. Starting with the first vector of an ordered basis and normalizing it, take the remaining vectors in order as the successive choices of $v$. At each step the span of the vectors used so far is preserved. In $n=\dim V$ steps this constructs an orthonormal basis of $V$. Starting instead with an orthonormal basis of a subspace $E$ extends that basis to one of $V$. The added vectors then form an orthonormal basis of $E^\perp$.

### Projecting onto a subspace {id="projecting-onto-a-subspace"}

In the extended basis the expansion of $v$ is

$$
v=(v,e_1)e_1+\cdots+(v,e_n)e_n.
$$

Its *orthogonal projection* onto $E$ keeps the first $k$ terms,

$$
\Pi_E(v)=\sum_{j=1}^k(v,e_j)e_j
          =v-\sum_{j=k+1}^n(v,e_j)e_j.
$$

For $k+1\le j\le n$, we have $(\Pi_E(v),e_j)=0$. The discarded terms form $\Pi_{E^\perp}(v)$, the component of $v$ in $E^\perp$. The two projections appear in [Figure 9.6](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#fig:linear-algebra-i:orthogonal-projection-components).

:::::div{class="margin-figure"}

::::figure{id="fig:linear-algebra-i:orthogonal-projection-components"}

[![The two components of v along E and E^\\perp, shown schematically.](/notes/linear-algebra/figures/orthogonal-projection-components.svg){.tikz-diagram}](/notes/linear-algebra/figures/orthogonal-projection-components.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.6. The two components of $v$ along $E$ and $E^\perp$, shown schematically.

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

## 9.3 The adjoint of a linear map {id="sec:linear-algebra-i:adjoints"}

Let $V,W$ be finite-dimensional inner-product spaces over the same field, $\mathbb{R}$ or $\mathbb{C}$. The subscripts on their pairings specify the space in which the inner product is taken.

:::div{id="web:sections/linear-algebra-i/09-orthogonal-projections-adjoints-and-isometries/03-adjoints:260" class="result definition"}

**Definition 9.3.1 (Adjoint).** The *adjoint* of a linear map $L:V\to W$ is the linear map $L^*:W\to V$ characterized by

$$
(L(v),w)_W=(v,L^*(w))_V
    \qquad(v\in V,\ w\in W).
$$

:::

### The matrix in orthonormal bases {id="the-matrix-in-orthonormal-bases"}

Choose orthonormal bases $E=[e_1,\ldots,e_m]$ of $V$ and $F=[f_1,\ldots,f_n]$ of $W$. The matrix $M$ of $L$ has as its $k$th column the coordinates of $L(e_k)$, so orthonormality gives

$$
L(e_k)=\sum_{j=1}^n M^j_k f_j,\qquad M^j_k=(L(e_k),f_j)_W.
$$

By linearity, $L(Ea)=\sum_{k=1}^m a^kL(e_k)=FMa$. Thus $M$ determines $L$, and any $n$-by-$m$ matrix defines a map in these bases.

Let $N$ represent $L^*$ in the reverse direction. Pairing $L^*(f_j)$ with $e_k$ reads off its $k$th coordinate. By the defining identity and conjugate symmetry,

$$
N^k_j=(L^*(f_j),e_k)_V
       =\overline{(e_k,L^*(f_j))_V}
       =\overline{(L(e_k),f_j)_W}
       =\overline{M^j_k}.
$$

These entries determine the adjoint. Its matrix is the *conjugate transpose* $M^*=\overline M^{\,T}$.[^12] In basis-row notation,

$$
L(E)=FM,\qquad L^*(F)=EM^*.
$$

For a real matrix, $M^*=M^T$.

:::notes{id="footnotes-11"}

[^12]: In quantum mechanics, $M^\dagger$, read “$M$ dagger,” denotes the Hermitian conjugate $M^*$. In an orthonormal basis, taking the conjugate transpose of the ket $\lvert\psi\rangle=(a,b)^T$ gives the bra $\langle\psi\rvert=(\overline a,\overline b)$.

:::

### Operations on adjoints {id="operations-on-adjoints"}

For maps $L_1,L_2:V\to W$ and a scalar $s$, taking adjoints gives

:::div{id="eq:linear-algebra-i:adjoint-sum-and-scalar" class="equation"}

$$
(L_1+L_2)^*=L_1^*+L_2^*,\qquad (sL_1)^*=\overline s\,L_1^*.\tag{9.1}
$$

:::

If $L_1:V\to W$ and $L_2:W\to X$, the order reverses,

$$
(L_2\circ L_1)^*=L_1^*\circ L_2^*.
$$

:::div{id="thm:linear-algebra-i:double-adjoint" class="result proposition"}

**Proposition 9.3.2 (The double adjoint).** For $L:V\to W$, one has $(L^*)^*=L$.

:::

:::div{class="proof"}

*Proof.* The second adjoint maps $V$ to $W$. For $v\in V$ and $w\in W$, applying the defining identity to $L^*$ gives

$$
\begin{aligned}
      (w,(L^*)^*(v))_W &=(L^*(w),v)_V=\overline{(v,L^*(w))_V}\\
                        &=\overline{(L(v),w)_W}=(w,L(v))_W.
    \end{aligned}
$$

Since the pairings agree for every $w$, nondegeneracy gives $(L^*)^*(v)=L(v)$ for every $v$. ◻

:::

::statement{key="hw08:skew-adjoint-quadratic-form"}

::statement{key="hw08:self-adjoint-idempotent"}

For the trace pairing in [Exercise 9.3.5](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#ex:hw08:hermitian-trace-product), use the axioms in [Definition 8.1.2](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#thm:linear-algebra-i:hermitian-inner-product).

::statement{key="hw08:hermitian-trace-product"}

For [Exercise 9.3.6](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#ex:hw08:self-adjoint-complex-matrices), recall the subspace criterion in [Definition 1.2.8](/notes/linear-algebra/linear-algebra-i/vector-spaces-and-bases/#thm:linear-algebra-i:subspace) and the rule for the adjoint of a scalar multiple in [Equation 9.1](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#eq:linear-algebra-i:adjoint-sum-and-scalar).

::statement{key="hw08:self-adjoint-complex-matrices"}

::statement{key="hw08:real-spaces-of-complex-matrices"}

## 9.4 Kernels and images of adjoints {id="sec:linear-algebra-i:kernels-and-images-of-adjoints"}

The adjoint relates two subspaces of $V$, namely $\ker L$ and $\operatorname{im}L^*$. If $v\in\ker L$, then for every $w\in W$,

$$
0=(L(v),w)_W=(v,L^*(w))_V.
$$

Thus $v$ is orthogonal to every vector in $\operatorname{im}L^*$. Similarly, if $w\in\ker L^*$, then for every $v\in V$,

$$
0=(v,L^*(w))_V=(L(v),w)_W.
$$

Here it is $w$ that is orthogonal to the image of $L$. The kernel and image identities in the two spaces are

$$
\ker L=(\operatorname{im}L^*)^\perp,\qquad
  \ker L^*=(\operatorname{im}L)^\perp.
$$

For any subspace $E$ of a finite-dimensional inner-product space, $(E^\perp)^\perp=E$. Taking orthogonal complements therefore gives

$$
(\ker L)^\perp=\operatorname{im}L^*,\qquad
  (\ker L^*)^\perp=\operatorname{im}L.
$$

In [Figure 9.7](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#fig:linear-algebra-i:adjoint-subspaces), the horizontal directions represent the two images. Each stands perpendicular to the kernel in its own space.

::::figure{id="fig:linear-algebra-i:adjoint-subspaces"}

[![The kernel of each map is orthogonal to the image of the other. The arrows show how L maps \\operatorname\{im\}L^\* onto \\operatorname\{im\}L and L^\* maps \\operatorname\{im\}L onto \\operatorname\{im\}L^\*.](/notes/linear-algebra/figures/adjoint-subspaces.svg){.tikz-diagram}](/notes/linear-algebra/figures/adjoint-subspaces.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 9.7. The kernel of each map is orthogonal to the image of the other. The arrows show how $L$ maps $\operatorname{im}L^*$ onto $\operatorname{im}L$ and $L^*$ maps $\operatorname{im}L$ onto $\operatorname{im}L^*$.

:::

::::

For $E\subseteq V$, the dimensions satisfy $\dim E+\dim E^\perp=\dim V$. In particular,

$$
\dim\ker L+\dim(\ker L)^\perp=\dim V.
$$

The ranks of $L$ and $L^*$ agree. Indeed, $\dim\operatorname{im}L=\dim(\ker L^*)^\perp$. In $W$ the latter dimension is $\dim W-\dim\ker L^*$, which equals $\dim\operatorname{im}L^*$ by [Theorem 4.3.10](/notes/linear-algebra/linear-algebra-i/kernel-image-and-rank/#thm:linear-algebra-i:rank-nullity). Thus $\operatorname{rank}L=\operatorname{rank}L^*$.

::statement{key="hw08:kernel-complement-restriction"}

::statement{key="hw08:kernel-of-adjoint-composition"}

## 9.5 Isometries and translations {id="sec:linear-algebra-i:isometries-and-translations"}

Let $V,W$ be metric spaces with distance functions $d_V,d_W$. Distances take values in $[0,\infty)$. In particular, a metric satisfies $d(x,y)=0$ exactly when $x=y$, and the triangle inequality

$$
d(x,z)\le d(x,y)+d(y,z).
$$

:::div{id="web:sections/linear-algebra-i/09-orthogonal-projections-adjoints-and-isometries/05-isometries:333" class="result definition"}

**Definition 9.5.1 (Isometry).** A map $F:V\to W$ is an *isometry* if it preserves the distance between every pair of points, meaning that

$$
d_W(F(x),F(y))=d_V(x,y)\qquad(x,y\in V).
$$

:::

In inner-product spaces the two distances are

$$
\begin{aligned}
    d_V(x,y)&=\lVert x-y\rVert_V=\sqrt{(x-y,x-y)_V},\\
    d_W(u,w)&=\lVert u-w\rVert_W=\sqrt{(u-w,u-w)_W}.
  \end{aligned}
$$

Translating both points by the same vector preserves their distance, because the translation cancels in the difference. A translation can therefore move the origin while preserving distances.

:::div{id="thm:linear-algebra-i:real-affine-isometry" class="result theorem"}

**Theorem 9.5.2 (Isometries of real inner-product spaces).** Let $V,W$ be finite-dimensional real inner-product spaces. Every isometry $F:V\to W$ has the form

$$
F(v)=R(v)+w_0,
$$

where $w_0=F(0)$ and $R:V\to W$ is linear and preserves inner products.

:::

::::div{class="proof"}

*Proof.* Set $w_0=F(0)$ and $R(v)=F(v)-w_0$. Then $R(0)=0$, and

$$
\begin{aligned}
      d_W(R(x),R(y))
        &=\lVert (F(x)-w_0)-(F(y)-w_0)\rVert_W\\
        &=\lVert F(x)-F(y)\rVert_W=d_V(x,y).
    \end{aligned}
$$

Thus $R$ is also an isometry.

:::div{class="pending-review"}

Taking $y=0$ gives $\lVert R(x)\rVert_W=\lVert x\rVert_V$. Over $\mathbb{R}$, expanding the squared distance gives

$$
2(x,y)_V=\lVert x\rVert_V^2+\lVert y\rVert_V^2-d_V(x,y)^2.
$$

All three terms are preserved by $R$. Applying the same identity in $W$ therefore gives $(R(x),R(y))_W=(x,y)_V$.

Now choose an orthonormal basis $e_1,\ldots,e_m$ of $V$ and put $f_j=R(e_j)$. The $f_j$ are orthonormal since $(f_j,f_k)_W=(e_j,e_k)_V=\delta_{jk}$. For $v=\sum_j a^je_j$, the coefficient $(R(v),f_j)_W=(v,e_j)_V=a^j$ gives the projection $u=\sum_j a^jf_j$ of $R(v)$ onto the span of the $f_j$. The orthogonal remainder has squared norm

$$
\lVert R(v)-u\rVert_W^2
      =\lVert R(v)\rVert_W^2-\lVert u\rVert_W^2
      =\lVert v\rVert_V^2-\sum_j(a^j)^2=0.
$$

Consequently $R(v)=\sum_j a^jf_j$ for every $v$. This coordinate formula makes $R$ linear and proves the asserted decomposition.

:::

 ◻

::::

## 9.6 Unitary maps and transformations {id="sec:linear-algebra-i:unitary-maps"}

In this chapter a linear map $R:V\to W$ that preserves inner products is called a *unitary map*. Over $\mathbb{R}$ it is also called an *orthogonal map*. The spaces may have different dimensions.

:::div{id="thm:linear-algebra-i:unitary-adjoint-criterion" class="result proposition"}

**Proposition 9.6.1 (Adjoint criterion for preserving inner products).** A linear map $R:V\to W$ between finite-dimensional inner-product spaces is unitary exactly when $R^*\circ R=I_V$.

:::

:::div{class="proof"}

*Proof.* For all $w,v\in V$, the defining identity of the adjoint gives

$$
(R(w),R(v))_W=(w,R^*(R(v)))_V.
$$

The left side equals $(w,v)_V$ for every $w,v$ exactly when $R^*(R(v))=v$ for every $v$, by nondegeneracy. ◻

:::

If $R$ is unitary and $v\in\ker R$, then $v=R^*(R(v))=R^*(0)=0$. Hence $R$ is injective and $\dim V\le\dim W$. The images of an orthonormal basis of $V$ form an orthonormal family in $W$, by preservation of the pairings of basis vectors. If $L_1:V\to W$ and $L_2:W\to X$ are unitary, then $L_2\circ L_1:V\to X$ is unitary as well.

When $W=V$, a unitary map $L:V\to V$ is called a *unitary transformation*. Its adjoint $L^*$ is also unitary. Both maps are bijective, and each is the inverse of the other, so

$$
L^*\circ L=L\circ L^*=I_V.
$$
