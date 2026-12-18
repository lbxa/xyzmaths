---
title: "Adjoints and isometries"
group: "Part I"
order: 16
part: "Part I"
chapter: 10
page: "135"
outline: [{"id": "sec:linear-algebra-i:adjoints", "title": "10.1 The adjoint of a linear map", "level": 2}, {"id": "moving-a-map-across-an-inner-product", "title": "Moving a map across an inner product", "level": 3}, {"id": "the-matrix-in-orthonormal-bases", "title": "The matrix in orthonormal bases", "level": 3}, {"id": "operations-on-adjoints", "title": "Operations on adjoints", "level": 3}, {"id": "sec:linear-algebra-i:self-adjoint-maps-and-symmetry", "title": "10.2 Self-adjoint maps and symmetry", "level": 2}, {"id": "reading-the-two-off-diagonal-entries", "title": "Reading the two off-diagonal entries", "level": 3}, {"id": "a-change-of-sign-a-projection-and-a-product", "title": "A change of sign, a projection and a product", "level": 3}, {"id": "the-complex-case", "title": "The complex case", "level": 3}, {"id": "sec:linear-algebra-i:kernels-and-images-of-adjoints", "title": "10.3 Kernels and images of adjoints", "level": 2}, {"id": "two-orthogonal-decompositions", "title": "Two orthogonal decompositions", "level": 3}, {"id": "sec:linear-algebra-i:isometries-and-translations", "title": "10.4 Isometries and translations", "level": 2}, {"id": "what-if-the-origin-moves", "title": "What if the origin moves?", "level": 3}, {"id": "sec:linear-algebra-i:unitary-maps", "title": "10.5 Orthonormal bases and linear isometries", "level": 2}, {"id": "sec:linear-algebra-i:orthogonal-group", "title": "10.6 The orthogonal group", "level": 2}, {"id": "matrix-notation", "title": "Matrix notation", "level": 3}, {"id": "lie-groups", "title": "Lie groups", "level": 3}, {"id": "choosing-the-axes", "title": "Choosing the axes", "level": 3}]
---

# Chapter 10. Adjoints and isometries {id="ch:linear-algebra-i:adjoints-and-isometries"}

The camera in the introduction could not count the white pixels in a photograph. Could it tell us how much brighter the first pixel was than the second?

For a photograph $p=(x,y,z)$ the camera reports just two numbers,

$$
Mp=(x+z,y+z).
$$

Subtract the readings and the third pixel disappears. We recover $(x+z)-(y+z)=x-y$ exactly. Which other linear measurements of the photograph can we recover from these two numbers?

We will learn how to move a linear map from one argument of an inner product to the other. When the same map works on either side, we will recognize a familiar pattern in real orthonormal coordinates. The entries on opposite sides of the diagonal agree.

## 10.1 The adjoint of a linear map {id="sec:linear-algebra-i:adjoints"}

In [§ 9.3](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#sec:linear-algebra-i:finite-fourier-sums) we picked out one coefficient by pairing a sum with a single function. Here we can pick out the first reading by pairing $Mp$ with $(1,0)$, or the difference of the readings by pairing it with $(1,-1)$.

Allow $p$ to range over $\mathbb{R}^3$ and give the two readings arbitrary weights $w=(a,b)\in\mathbb{R}^2$. With the usual dot products,

$$
\begin{aligned}
    (Mp,w)_{\mathbb{R}^2}
      &=a(x+z)+b(y+z)\\
      &=ax+by+(a+b)z\\
      &=(p,(a,b,a+b))_{\mathbb{R}^3}.
  \end{aligned}
$$

The two weights on the readings have become three weights on the pixels. As [Figure 10.1](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#fig:linear-algebra-i:camera-and-adjoint) shows, the third pixel receives both weights.

::::figure{id="fig:linear-algebra-i:camera-and-adjoint"}

[![The shared pixel z sits between x and y because it contributes to both readings. Follow the arrows back in the second panel. The weight on z is the sum of the weights on the two readings.](/notes/linear-algebra/figures/camera-and-adjoint.svg){.tikz-diagram}](/notes/linear-algebra/figures/camera-and-adjoint.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 10.1. The shared pixel $z$ sits between $x$ and $y$ because it contributes to both readings. Follow the arrows back in the second panel. The weight on $z$ is the sum of the weights on the two readings.

:::

::::

Write $M^*(a,b)=(a,b,a+b)$ for this rule. To count the white pixels we would need the weights $(1,1,1)$. The first two entries force $a=b=1$, but then the third entry is $2$.[^33]

:::notes{id="footnotes-31"}

[^33]: The adjoint takes weights back to the input space. It cannot reconstruct a photograph. The two photographs $(0,0,1)$ and $(1,1,0)$ still give the same readings.

:::

### Moving a map across an inner product {id="moving-a-map-across-an-inner-product"}

Let $V,W$ be finite-dimensional inner-product spaces over the same field, $\mathbb{R}$ or $\mathbb{C}$. Given a linear map $L:V\to W$, fix $w\in W$. Can we find a single vector in $V$ whose pairing with each input $v$ gives the measurement $(L(v),w)_W$?

:::div{id="thm:linear-algebra-i:adjoint" class="result definition"}

**Definition 10.1.1 (Adjoint).** The *adjoint*:span[]{id="index:adjoint:1"} of a linear map $L:V\to W$ is the linear map $L^*:W\to V$ characterized by

$$
(L(v),w)_W=(v,L^*(w))_V
    \qquad(v\in V,\ w\in W).
$$

:::

For each $w$, at most one vector can do this. If two vectors give the same pairing with every $v$, their difference is orthogonal to every vector in $V$, including itself. Hence the difference is zero. To find the vector, we can test the identity on the members of an orthonormal basis.

### The matrix in orthonormal bases {id="the-matrix-in-orthonormal-bases"}

Choose orthonormal bases $E=[e_1,\ldots,e_m]$ of $V$ and $F=[f_1,\ldots,f_n]$ of $W$. The matrix $M$ of $L$ has as its $k$th column the coordinates of $L(e_k)$, so orthonormality gives

$$
L(e_k)=\sum_{j=1}^n M^j_k f_j,\qquad M^j_k=(L(e_k),f_j)_W.
$$

By linearity, the $j$th coordinate of the image of $v=Ea$ is

$$
(L(v),f_j)_W=\sum_{k=1}^m a^k(L(e_k),f_j)_W
               =\sum_{k=1}^m M^j_k a^k.
$$

Collecting these coordinates gives $L(Ea)=FMa$. Thus $M$ determines $L$, and any $n$-by-$m$ matrix defines a map in these bases.

If the adjoint exists, let $N$ represent it in the reverse direction. Pairing $L^*(f_j)$ with $e_k$ reads off its $k$th coordinate. By the defining identity and conjugate symmetry,

$$
N^k_j=(L^*(f_j),e_k)_V
       =\overline{(e_k,L^*(f_j))_V}
       =\overline{(L(e_k),f_j)_W}
       =\overline{M^j_k}.
$$

These entries determine the adjoint. Its matrix is the *conjugate transpose*:span[]{id="index:conjugate-transpose:1"} $M^*=\overline M^{\,T}$.[^34] In basis-row notation,

$$
L(E)=FM,\qquad L^*(F)=EM^*.
$$

For a real matrix, $M^*=M^T$.

:::notes{id="footnotes-32"}

[^34]: In quantum mechanics, $M^\dagger$, read “$M$ dagger,” denotes the Hermitian conjugate $M^*$. In an orthonormal basis, taking the conjugate transpose of the ket $\lvert\psi\rangle=(a,b)^T$ gives the bra $\langle\psi\rvert=(\overline a,\overline b)$.

:::

This calculation leaves only one candidate for the adjoint. The next exercise verifies that it works for all vectors, which gives existence.

::statement{key="lec09:adjoint-verification"}

### Operations on adjoints {id="operations-on-adjoints"}

For maps $L_1,L_2:V\to W$ and a scalar $s$, taking adjoints gives

:::div{id="eq:linear-algebra-i:adjoint-sum-and-scalar" class="equation"}

$$
(L_1+L_2)^*=L_1^*+L_2^*,\qquad (sL_1)^*=\overline s\,L_1^*.\tag{10.1}
$$

:::

If $L_1:V\to W$ and $L_2:W\to X$, we start with a measurement in $X$. We must first carry it back to $W$ and then to $V$. This reverses the order of the maps, giving

$$
(L_2\circ L_1)^*=L_1^*\circ L_2^*.
$$

:::div{id="thm:linear-algebra-i:double-adjoint" class="result proposition"}

**Proposition 10.1.3 (The double adjoint).** For $L:V\to W$, one has $(L^*)^*=L$.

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

The camera and its adjoint have different domains. But we can apply $M^*$ to a pair of weights and then apply $M$ to the result. The composite $MM^*$ maps $\mathbb{R}^2$ to itself. What is its adjoint?

## 10.2 Self-adjoint maps and symmetry {id="sec:linear-algebra-i:self-adjoint-maps-and-symmetry"}

The rule for a composition and [Proposition 10.1.3](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#thm:linear-algebra-i:double-adjoint) give

$$
(MM^*)^*=(M^*)^*M^*=MM^*.
$$

The composite is its own adjoint. The camera $M$ adds the third weight in $M^*(a,b)=(a,b,a+b)$ to each of the first two, giving

$$
MM^*(a,b)=M(a,b,a+b)=(2a+b,a+2b).
$$

In the standard basis the matrix of this map is

$$
B=\begin{bmatrix}2&1\\1&2\end{bmatrix},
$$

the symmetric matrix in [Figure 2](/notes/linear-algebra/front-matter/introduction-to-linear-algebra/#fig:introduction:matrix-hierarchy).[^35] Could we recognize this symmetry before choosing coordinates?

:::notes{id="footnotes-33"}

[^35]: The first reading picks up one copy of $b$ through the shared pixel $z$. The second picks up one copy of $a$ through the same pixel. These contributions give the two off-diagonal entries of $B$.

:::

:::div{id="thm:linear-algebra-i:self-adjoint-map" class="result definition"}

**Definition 10.2.1 (Self-adjoint map).** A linear transformation $L:V\to V$ of a finite-dimensional inner-product space is *self-adjoint*:span[]{id="index:self-adjoint-map:1"} if $L^*=L$. Equivalently, for every $v,w\in V$,

$$
(L(v),w)=(v,L(w)).
$$

:::

We can move the same map from one argument to the other. Over $\mathbb{R}$, symmetry of the inner product lets us write $(v,L(w))=(L(w),v)$. Thus self-adjointness says exactly that the bilinear form $b(v,w)=(L(v),w)$ is symmetric,

$$
b(v,w)=b(w,v).
$$

An orthonormal basis lets us read this equality one entry at a time.

:::div{id="thm:linear-algebra-i:self-adjoint-symmetric-matrix" class="result proposition"}

**Proposition 10.2.2 (Self-adjointness and symmetric matrices).** Let $L$ be a linear transformation of a finite-dimensional real inner-product space. Then $L$ is self-adjoint if and only if its matrix in some orthonormal basis is symmetric. In that case its matrix is symmetric in every orthonormal basis.:span[]{id="index:symmetric-matrix-and-self-adjointness:1"}

:::

::::div{class="pending-review"}

:::div{class="proof"}

*Proof.* Choose any orthonormal basis $E=[e_1,\ldots,e_n]$ and let $C$ be the matrix of $L$ in this basis. If $L=L^*$, then

$$
C^i_j=(L(e_j),e_i)=(e_j,L(e_i))=(L(e_i),e_j)=C^j_i.
$$

The middle equality uses self-adjointness. The next uses symmetry of the real inner product. Hence $C^T=C$.

Conversely, suppose $C^T=C$ in one orthonormal basis. By [§ 10.1](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#sec:linear-algebra-i:adjoints), $C^T$ represents $L^*$ in that basis. The maps $L$ and $L^*$ have the same matrix in the same basis, so $L=L^*$. ◻

:::

::::

### Reading the two off-diagonal entries {id="reading-the-two-off-diagonal-entries"}

Compare the matrices $A$ and $B$ from the introduction in [Figure 10.2](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#fig:linear-algebra-i:symmetry-in-orthonormal-coordinates). How much of the image of $e_1$ lies along $e_2$? How much of the image of $e_2$ lies along $e_1$? For a self-adjoint map the two signed components must agree.

::::figure{id="fig:linear-algebra-i:symmetry-in-orthonormal-coordinates"}

[![Compare the vertical component of the first arrow with the horizontal component of the second. The gray marks give 0 and 2 for A, and 1 and 1 for B.](/notes/linear-algebra/figures/symmetry-in-orthonormal-coordinates.svg){.tikz-diagram}](/notes/linear-algebra/figures/symmetry-in-orthonormal-coordinates.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 10.2. Compare the vertical component of the first arrow with the horizontal component of the second. The gray marks give $0$ and $2$ for $A$, and $1$ and $1$ for $B$.

:::

::::

The matrix $A$ fails this test for the usual dot product. Yet in the basis $(1,0),(1,1)$ its matrix is diagonal and hence symmetric. The two basis vectors have dot product $1$. This is why the orthonormality hypothesis in [Proposition 10.2.2](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#thm:linear-algebra-i:self-adjoint-symmetric-matrix) matters.

### A change of sign, a projection and a product {id="a-change-of-sign-a-projection-and-a-product"}

What happens if moving $L$ across the pairing changes its sign? Test the resulting identity with the same vector in both arguments.

::statement{key="hw08:skew-adjoint-quadratic-form"}

In [Exercise 9.2.1](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#ex:review:unit-vector-decomposition) the shadow of a vector and the remainder were perpendicular. Projecting the shadow again leaves it fixed. Can we use $L^2=L$ and $L^*=L$ to recover the right angle in [Figure 10.3](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#fig:linear-algebra-i:projection-remainder)?

:::::div{class="margin-figure"}

::::figure{id="fig:linear-algebra-i:projection-remainder"}

[![The two shorter arrows add up to v. The exercise asks why they meet at a right angle.](/notes/linear-algebra/figures/projection-remainder.svg){.tikz-diagram}](/notes/linear-algebra/figures/projection-remainder.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 10.3. The two shorter arrows add up to $v$. The exercise asks why they meet at a right angle.

:::

::::

:::::

::statement{key="hw08:self-adjoint-idempotent"}

In [Exercise 6.4.4](/notes/linear-algebra/linear-algebra-i/determinants-of-linear-maps/#ex:hw09:symmetric-products) we asked when the product of two symmetric matrices is symmetric. In an orthonormal basis that question becomes the following one about maps.[^36]

:::notes{id="footnotes-34"}

[^36]: Compare the order of the factors in $(AB)^T$ with the order of the maps in $(L_2\circ L_1)^*$.

:::

::statement{key="hw09:self-adjoint-composition"}

### The complex case {id="the-complex-case"}

In a complex orthonormal basis the matrix of $L^*$ is the conjugate transpose $C^*=\overline C^{\,T}$. Thus $L$ is self-adjoint exactly when $C=C^*$. Such a matrix is called *Hermitian*:span[]{id="index:hermitian-matrix:1"}. Its entries satisfy $C^i_j=\overline{C^j_i}$.

::statement{key="review:complex-adjoint-classification"}

In [Exercise 8.3.5](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#ex:review:hermitian-positivity) conjugating the second vector gave a sum of squares. In the next pairing, the trace collects the contributions from the columns. Use the axioms in [Definition 8.1.2](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#thm:linear-algebra-i:hermitian-inner-product).

::statement{key="hw08:hermitian-trace-product"}

For [Exercise 10.2.8](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#ex:hw08:self-adjoint-complex-matrices), recall the subspace criterion in [Definition 1.2.8](/notes/linear-algebra/linear-algebra-i/vector-spaces-and-bases/#thm:linear-algebra-i:subspace) and the rule for the adjoint of a scalar multiple in [Equation 10.1](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#eq:linear-algebra-i:adjoint-sum-and-scalar).

::statement{key="hw08:self-adjoint-complex-matrices"}

::statement{key="hw08:real-spaces-of-complex-matrices"}

## 10.3 Kernels and images of adjoints {id="sec:linear-algebra-i:kernels-and-images-of-adjoints"}

The two photographs $p=(0,0,1)$ and $q=(1,1,0)$ give the same readings. Their difference $q-p=(1,1,-1)$ spans the kernel of the camera, since $x+z=y+z=0$ forces $x=y=-z$. Any measurement we can recover from the readings must stay fixed as we move along the line through $p$ and $q$.[^37]

:::notes{id="footnotes-35"}

[^37]: Only $p$ and $q$ on this line have all their entries in $\{0,1\}$. Allowing real pixel values lets us follow the whole line.

:::

For a linear measurement this requirement has a geometric meaning. Every vector of weights $M^*(a,b)$ is perpendicular to the change the camera misses, since

$$
((a,b,a+b),(1,1,-1))=a+b-(a+b)=0.
$$

Conversely, if $(s,t,u)$ is perpendicular to $(1,1,-1)$, then $u=s+t$. These are precisely the weights $M^*(s,t)$. Thus the plane in [Figure 10.4](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#fig:linear-algebra-i:camera-kernel-and-weights) contains every recoverable linear measurement.

::::figure{id="fig:linear-algebra-i:camera-kernel-and-weights"}

[![The line through p and q runs parallel to \\ker M. Every point on it gives the same readings, including the point where the line meets \\operatorname\{im\}M^\*. The view of \\mathbb\{R\}^3 is schematic.](/notes/linear-algebra/figures/camera-kernel-and-weights.svg){.tikz-diagram}](/notes/linear-algebra/figures/camera-kernel-and-weights.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 10.4. The line through $p$ and $q$ runs parallel to $\ker M$. Every point on it gives the same readings, including the point where the line meets $\operatorname{im}M^*$. The view of $\mathbb{R}^3$ is schematic.

:::

::::

### Two orthogonal decompositions {id="two-orthogonal-decompositions"}

Now let $L:V\to W$ be any linear map between finite-dimensional inner-product spaces. If $v\in\ker L$, then for every $w\in W$,

$$
0=(L(v),w)_W=(v,L^*(w))_V.
$$

Thus $v$ is orthogonal to every vector in $\operatorname{im}L^*$. Similarly, if $w\in\ker L^*$, then for every $v\in V$,

$$
0=(v,L^*(w))_V=(L(v),w)_W.
$$

Here it is $w$ that is orthogonal to the image of $L$.

:::div{class="pending-review"}

Conversely, suppose $v$ is orthogonal to $\operatorname{im}L^*$. Then $(L(v),w)_W=(v,L^*(w))_V=0$ for every $w\in W$. By [Proposition 8.3.1](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#thm:linear-algebra-i:inner-product-nondegeneracy), $L(v)=0$. Applying this argument to $L^*$ and using $(L^*)^*=L$ gives the reverse implication in $W$ as well.

:::

We have proved both identities[^38]

$$
\ker L=(\operatorname{im}L^*)^\perp,\qquad
  \ker L^*=(\operatorname{im}L)^\perp.
$$

For any subspace $E$ of a finite-dimensional inner-product space, $(E^\perp)^\perp=E$. Taking orthogonal complements therefore gives

$$
(\ker L)^\perp=\operatorname{im}L^*,\qquad
  (\ker L^*)^\perp=\operatorname{im}L.
$$

In [Figure 10.5](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#fig:linear-algebra-i:adjoint-subspaces), each horizontal direction represents an image. It stands perpendicular to the kernel in its own space.

:::notes{id="footnotes-36"}

[^38]: For a self-adjoint map the two decompositions coincide. In particular, $V=\operatorname{im}L\oplus\ker L$ is an orthogonal sum.

:::

::::figure{id="fig:linear-algebra-i:adjoint-subspaces"}

[![In this schematic each axis represents a subspace. The arrows show how L maps \\operatorname\{im\}L^\* onto \\operatorname\{im\}L and L^\* maps \\operatorname\{im\}L onto \\operatorname\{im\}L^\*.](/notes/linear-algebra/figures/adjoint-subspaces.svg){.tikz-diagram}](/notes/linear-algebra/figures/adjoint-subspaces.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 10.5. In this schematic each axis represents a subspace. The arrows show how $L$ maps $\operatorname{im}L^*$ onto $\operatorname{im}L$ and $L^*$ maps $\operatorname{im}L$ onto $\operatorname{im}L^*$.

:::

::::

For a subspace $E\subseteq V$, the dimensions satisfy $\dim E+\dim E^\perp=\dim V$. In particular,

$$
\dim\ker L+\dim(\ker L)^\perp=\dim V.
$$

The ranks of $L$ and $L^*$ agree. Indeed, $\dim\operatorname{im}L=\dim(\ker L^*)^\perp$. In $W$ the latter dimension is $\dim W-\dim\ker L^*$, which equals $\dim\operatorname{im}L^*$ by [Theorem 4.3.10](/notes/linear-algebra/linear-algebra-i/kernel-image-and-rank/#thm:linear-algebra-i:rank-nullity). Thus $\operatorname{rank}L=\operatorname{rank}L^*$.

::statement{key="review:adjoint-orthogonal-complements"}

For the camera, every line of inputs with the same readings meets the plane $(\ker M)^\perp$ in just one point. Can we choose one input for each attainable output in the same way for $L$?

::statement{key="hw08:kernel-complement-restriction"}

The order of the two maps matters. The composite $LL^*$ acts on the output space $W$, as $MM^*$ did for the camera. The composite $L^*L$ acts on $V$. Does applying $L^*$ after $L$ lose any more input directions?

::statement{key="hw08:kernel-of-adjoint-composition"}

## 10.4 Isometries and translations {id="sec:linear-algebra-i:isometries-and-translations"}

Does symmetry preserve lengths? Take the matrix $B=MM^*$ from [§ 10.2](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#sec:linear-algebra-i:self-adjoint-maps-and-symmetry). The unit vector $u=(1,1)/\sqrt{2}$ points along a diagonal of the unit square. We have

$$
Bu=\frac{1}{\sqrt{2}}\begin{bmatrix}2&1\\1&2\end{bmatrix}
    \begin{bmatrix}1\\1\end{bmatrix}=3u.
$$

The length triples. In the perpendicular direction, $B$ fixes every vector, since $B(1,-1)=(1,-1)$.

Compare this with the counterclockwise quarter-turn $R$ from [Example 7.3.5](/notes/linear-algebra/linear-algebra-i/eigenvalues-and-diagonalization/#ex:linear-algebra-i:rotation-no-real-eigenvalue). Its adjoint turns clockwise, yet $R$ preserves every length. [Figure 10.6](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#fig:linear-algebra-i:symmetric-stretch-and-rotation) shows the difference on the unit circle.

::::figure{id="fig:linear-algebra-i:symmetric-stretch-and-rotation"}

[![On the left, B maps the dashed unit circle onto an ellipse. On the right, the quarter-turn R carries the circle onto itself. Both panels use the same scale.](/notes/linear-algebra/figures/symmetric-stretch-and-rotation.svg){.tikz-diagram}](/notes/linear-algebra/figures/symmetric-stretch-and-rotation.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 10.6. On the left, $B$ maps the dashed unit circle onto an ellipse. On the right, the quarter-turn $R$ carries the circle onto itself. Both panels use the same scale.

:::

::::

### What if the origin moves? {id="what-if-the-origin-moves"}

We can test whether a map preserves distances even before we know whether it is linear. Let $V,W$ be metric spaces with distance functions $d_V,d_W$ as in [§ 9.1](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#sec:linear-algebra-i:distances-and-polarization).

:::div{id="web:sections/linear-algebra-i/10-adjoints-and-isometries/04-isometries:1489" class="result definition"}

**Definition 10.4.1 (Isometry).** A map $F:V\to W$ is an *isometry*:span[]{id="index:isometry:1"} if it preserves the distance between every pair of points, meaning that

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

Translating both points by the same vector preserves their distance, because the translation cancels in the difference. A translation can therefore move the origin while preserving distances. In [Figure 10.7](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#fig:linear-algebra-i:centering-an-isometry) we undo just that translation before studying the images of the vectors.

:::::div{class="margin-figure"}

::::figure{id="fig:linear-algebra-i:centering-an-isometry"}

[![Subtracting F(0) moves the gray triangle to the origin and preserves all three side lengths.](/notes/linear-algebra/figures/centering-an-isometry.svg){.tikz-diagram}](/notes/linear-algebra/figures/centering-an-isometry.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 10.7. Subtracting $F(0)$ moves the gray triangle to the origin and preserves all three side lengths.

:::

::::

:::::

:::div{id="thm:linear-algebra-i:real-affine-isometry" class="result theorem"}

**Theorem 10.4.2 (Isometries of real inner-product spaces).** Let $V,W$ be finite-dimensional real inner-product spaces. Every isometry $F:V\to W$ has the form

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

## 10.5 Orthonormal bases and linear isometries {id="sec:linear-algebra-i:unitary-maps"}

What happens to an orthonormal basis when a linear map $R:V\to W$ preserves inner products? If $e_1,\ldots,e_m$ form such a basis of $V$, then

$$
(R(e_j),R(e_k))_W=(e_j,e_k)_V=\delta_{jk}.
$$

The images span $\operatorname{im}R$ by linearity, so they form an *orthonormal basis* of the image.:span[]{id="index:orthonormal-basis-under-a-linear-isometry:1"} They need not span $W$.

We call such a map $R$ a *linear isometry*.:span[]{id="index:linear-isometry:1"}:span[]{id="index:isometry-linear:1"} Over $\mathbb{R}$ we also call it an *orthogonal map*.:span[]{id="index:orthogonal-map:1"}:span[]{id="index:unitary-map:1"}[^39]

:::notes{id="footnotes-37"}

[^39]: Some authors call an orthonormal basis a *unitary basis*. On complex spaces, a *unitary map* usually means a linear isometry that is onto.

:::

For a self-adjoint transformation, the same map can act on either argument of an inner product. A linear isometry satisfies a different condition. Applying it to *both* arguments must leave the inner product unchanged. What happens when we move one of those two copies across the pairing?

:::div{id="thm:linear-algebra-i:unitary-adjoint-criterion" class="result proposition"}

**Proposition 10.5.1 (Adjoint criterion for preserving inner products).** A linear map $R:V\to W$ between finite-dimensional inner-product spaces preserves inner products exactly when $R^*\circ R=I_V$.

:::

:::div{class="proof"}

*Proof.* For all $w,v\in V$, the defining identity of the adjoint gives

$$
(R(w),R(v))_W=(w,R^*(R(v)))_V.
$$

The left side equals $(w,v)_V$ for every $w,v$ exactly when $R^*(R(v))=v$ for every $v$, by nondegeneracy. ◻

:::

Recall the question about composing self-adjoint maps in [Exercise 10.2.5](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#ex:hw09:self-adjoint-composition). What changes when each map preserves inner products?

::statement{key="hw09:orthogonal-composition"}

If $R$ is a linear isometry and $v\in\ker R$, then $v=R^*(R(v))=R^*(0)=0$. Hence $R$ is injective and $\dim V\le\dim W$. If $L_1:V\to W$ and $L_2:W\to X$ each preserve inner products, so does their composite $L_2\circ L_1$.

Now let $L:V\to V$ be a linear isometry of a finite-dimensional space. Injectivity gives surjectivity, so $L$ takes each orthonormal basis of $V$ to another orthonormal basis of $V$. The identity $L^*\circ L=I_V$ identifies $L^*$ as the inverse of $L$. Thus

$$
L^*\circ L=L\circ L^*=I_V.
$$

By the same adjoint criterion, $L^*$ is also a linear isometry.

## 10.6 The orthogonal group {id="sec:linear-algebra-i:orthogonal-group"}

A real square matrix $M$ sends each standard basis vector $e_j$ to its $j$th column $c_j$. If $M$ preserves inner products, what must be true of its columns?

:::div{id="thm:linear-algebra-i:orthogonal-matrix" class="result definition"}

**Definition 10.6.1 (Orthogonal matrix).** A real $n$-by-$n$ matrix is *orthogonal*:span[]{id="index:orthogonal-matrix:1"} if its columns form an *orthonormal* basis of $\mathbb{R}^n$.

:::

The $j,k$ entry of $M^TM$ is $c_j\cdot c_k$. Thus the equation $M^TM=I_n$ tests both requirements at once.[^40] The zeros off the diagonal say that the columns are pairwise perpendicular. Each diagonal entry is $\lVert c_j\rVert^2$, so the ones on the diagonal say that every column has length $1$.

:::notes{id="footnotes-38"}

[^40]: The name can be misleading. The columns of $D=\left[\begin{smallmatrix}1&0\\0&3\end{smallmatrix}\right]$ form an orthogonal basis of $\mathbb{R}^2$. The second column has length $3$, so $D$ is not an orthogonal matrix.

:::

:::div{id="thm:linear-algebra-i:orthogonal-matrix-inverse" class="result property"}

**Property 10.6.2 (Inverse of an orthogonal matrix).** :span[]{id="index:orthogonal-matrix-inverse:1"} Let $L$ be an orthogonal transformation of an $n$-dimensional real inner-product space $V$. In any orthonormal basis of $V$, the matrix $M$ of $L$ satisfies

$$
M^TM=I_n \qquad\text{or, equivalently,}\qquad M^{-1}=M^T.
$$

:::

In this basis $M^T$ represents the adjoint $L^*$ by [§ 10.1](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#sec:linear-algebra-i:adjoints). Since $L^*=L^{-1}$, the transpose of $M$ is its inverse.

::statement{key="review:orthogonal-matrix-columns"}

The orthogonal transformations of $V$ form the set

$$
\mathrm O(V)=\{L:V\to V\mid L\text{ is linear and }L^*L=I_V\}.
$$

Here and below, juxtaposition of maps denotes composition. By [§ 10.5](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#sec:linear-algebra-i:unitary-maps), the inverse of $L$ is $L^*$, and $LL^*=I_V$ as well. Thus the inverse belongs to $\mathrm O(V)$. For $L_1,L_2\in\mathrm O(V)$, reversing the order when taking the adjoint gives

$$
(L_2L_1)^*(L_2L_1)
    =L_1^*(L_2^*L_2)L_1=L_1^*L_1=I_V.
$$

So the composite is orthogonal. Composition is associative, and the identity belongs to the set. These properties make $\mathrm O(V)$ a *transformation group*, called the *orthogonal group*:span[]{id="index:orthogonal-group:1"} of $V$. [^41]

:::notes{id="footnotes-39"}

[^41]: The orthogonal group is an example of a Lie group. See [Definition 10.6.4](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#thm:linear-algebra-i:lie-group).

:::

### Matrix notation {id="matrix-notation"}

We read $\mathfrak{gl}$ as “general linear algebra.”:span[]{id="index:general-linear-algebra:1"}[^42] For a field $\mathbb F$, this is the space of all $n$-by-$n$ matrices,

$$
\mathfrak{gl}(n,\mathbb F)=\mathbb F^{n\times n}.
$$

The capital letters in [Table 10.1](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#tab:linear-algebra-i:linear-groups) denote two groups under matrix multiplication, the *general linear group*:span[]{id="index:general-linear-group:1"} $\mathrm{GL}$ and its subgroup, the *special linear group*:span[]{id="index:special-linear-group:1"} $\mathrm{SL}$.

:::notes{id="footnotes-40"}

[^42]: Why an algebra? We can add, scale and multiply $n$-by-$n$ matrices. The zero matrix belongs to $\mathfrak{gl}(n,\mathbb F)$ even though it has no inverse.

:::

:::::div{id="tab:linear-algebra-i:linear-groups"}

::::tabular{widths="0,0"}

:::caption

Table 10.1. By [§ 5.5](/notes/linear-algebra/linear-algebra-i/determinants/#sec:linear-algebra-i:basic-determinant-properties), matrices in $\mathrm{SL}(n,\mathbb{R})$ preserve oriented volume.

:::

| Notation                     | Which $n$-by-$n$ matrices $M$?     |
|:-----------------------------|:-----------------------------------|
| $\mathfrak{gl}(n,\mathbb F)$ | All matrices over $\mathbb F$      |
| $\mathrm{GL}(n,\mathbb F)$   | Invertible matrices, $\det M\ne 0$ |
| $\mathrm{SL}(n,\mathbb F)$   | Matrices with $\det M=1$           |

::::

:::::

The lower-case $\mathfrak{sl}$ denotes the vector space of trace-zero matrices,

$$
\mathfrak{sl}(n,\mathbb F)
    =\{A\in\mathfrak{gl}(n,\mathbb F)\mid\operatorname{tr}A=0\}.
$$

Over $\mathbb{R}$, the orthogonal and special orthogonal groups are

$$
\begin{aligned}
    \mathrm O(n)&=\{M\in\mathrm{GL}(n,\mathbb{R})\mid M^TM=I_n\},\\
    \mathrm{SO}(n)&=\mathrm O(n)\cap\mathrm{SL}(n,\mathbb{R}).
  \end{aligned}
$$

The symbol $\mathfrak o(n)$ denotes the space of real skew-symmetric matrices, those satisfying $A^T=-A$.[^43]

:::notes{id="footnotes-41"}

[^43]: The quarter-turn and shear in [Figure 3.6](/notes/linear-algebra/linear-algebra-i/linear-equations-and-maps/#fig:linear-algebra-i:rotation-shear-grid) both belong to $\mathrm{SL}(2,\mathbb{R})$. They preserve oriented area. The shear sends $(0,1)$ to $(1,1)$, increasing its length from $1$ to $\sqrt{2}$. The quarter-turn also preserves lengths, so it belongs to $\mathrm{SO}(2)$.

:::

Over $\mathbb{C}$ the conjugate transpose takes the place of the transpose. The unitary and special unitary groups are

$$
\begin{aligned}
    \mathrm U(n)&=\{M\in\mathrm{GL}(n,\mathbb{C})\mid M^*M=I_n\},\\
    \mathrm{SU}(n)&=\mathrm U(n)\cap\mathrm{SL}(n,\mathbb{C}).
  \end{aligned}
$$

Here $\mathfrak u(n)$ consists of complex matrices satisfying $A^*=-A$, and $\mathfrak{su}(n)$ consists of those members of $\mathfrak u(n)$ with trace zero.

### Lie groups {id="lie-groups"}

When we compose two rotations, how does the result change as we vary the angles? Local coordinates on the group let us study this question with calculus.[^44]

:::notes{id="footnotes-42"}

[^44]: :span[Lie groups take their name from the Norwegian mathematician Sophus Lie (1842–1899), whose surname is pronounced “Lee.” In the 1870s his work on differential equations led him to study continuous groups of transformations ([O’Connor and Robertson 2000](/notes/linear-algebra/references/#ref-OConnorRobertson2000Lie)). He asked which quantities these transformations leave unchanged ([Lie and Engel \[1888\] 2010, 1\:107–8](/notes/linear-algebra/references/#ref-LieEngelTransformationGroups)). In [Example 10.6.5](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#ex:linear-algebra-i:plane-rotation-group), the angle varies while each point keeps its distance from the origin.]{class="pending-review"}

:::

:::div{id="thm:linear-algebra-i:lie-group" class="result definition"}

**Definition 10.6.4 (Lie group).** A *Lie group*:span[]{id="index:lie-group:1"} is a group $G$ equipped with a smooth manifold structure for which multiplication $(g,h)\mapsto gh$ and inversion $g\mapsto g^{-1}$ are smooth.

:::

On a smooth manifold, local coordinates near each point range over an open subset of $\mathbb{R}^d$. On overlaps, the coordinate changes are smooth. In local coordinates, *smooth* means differentiable to every order.

The groups $\mathrm O(n)$, $\mathrm{SO}(n)$, $\mathrm U(n)$ and $\mathrm{SU}(n)$ are Lie groups, as are $\mathrm{GL}(n,\mathbb F)$ and $\mathrm{SL}(n,\mathbb F)$ for $\mathbb F=\mathbb{R}$ or $\mathbb{C}$. We check the case of $\mathrm{SO}(2)$.

::::::div{id="ex:linear-algebra-i:plane-rotation-group" class="result example"}

**Example 10.6.5 (Plane rotations).** What can the second column of a matrix in $\mathrm{SO}(2)$ be once we know the first? Write the first column as a unit vector $u=(\cos\theta,\sin\theta)$. The second must have unit length and be perpendicular to $u$. The two possibilities in [Figure 10.8](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#fig:linear-algebra-i:rotation-columns) are $v=(-\sin\theta,\cos\theta)$ and $-v$.

:::::div{class="margin-figure"}

::::figure{id="fig:linear-algebra-i:rotation-columns"}

[![A counterclockwise quarter-turn takes u to v. Choosing the dashed vector -v as the second column would reverse orientation.](/notes/linear-algebra/figures/rotation-columns.svg){.tikz-diagram}](/notes/linear-algebra/figures/rotation-columns.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 10.8. A counterclockwise quarter-turn takes $u$ to $v$. Choosing the dashed vector $-v$ as the second column would reverse orientation.

:::

::::

:::::

Since $\det[u\ v]=\cos^2\theta+\sin^2\theta=1$, choosing $-v$ would give determinant $-1$. Thus $\mathrm{SO}(2)$ consists precisely of the rotations from [Exercise 7.4.3](/notes/linear-algebra/linear-algebra-i/eigenvalues-and-diagonalization/#ex:hw06:rotation-eigenvalues), given by

$$
R_\theta=[u\ v]=
      \begin{bmatrix}\cos\theta&-\sin\theta\\
                      \sin\theta& \cos\theta\end{bmatrix}.
$$

The first column identifies the group with the unit circle. On a short arc, the angle $\theta$ is a coordinate. Two continuous choices of angle on the same arc differ by a fixed multiple of $2\pi$, so the changes of coordinates are smooth.

The angle addition formulas give

$$
R_\alpha R_\beta=R_{\alpha+\beta},\qquad R_\alpha^{-1}=R_{-\alpha}.
$$

In angle coordinates, multiplication is addition and inversion is negation, up to whole turns. Both operations are smooth. The $2$ in $\mathrm{SO}(2)$ gives the size of the matrices. A single local coordinate suffices, so the Lie group has dimension $1$.

::::::

### Choosing the axes {id="choosing-the-axes"}

Return to a finite-dimensional real inner-product space $V$. Choosing the columns of an orthogonal matrix amounts to choosing an orthonormal basis.[^45] Can we choose the axes so that a self-adjoint map acts by scaling each axis separately?

:::notes{id="footnotes-43"}

[^45]: In [§ 11.1](/notes/linear-algebra/linear-algebra-i/real-spectral-theorem/#sec:linear-algebra-i:orthogonal-diagonalization) we write $B=MAM^{-1}$. The matrix $A\in\mathfrak{gl}(n,\mathbb{R})$ may be singular. We need $M\in\mathrm{GL}(n,\mathbb{R})$ so we can change coordinates back. For two orthonormal bases, $M^{-1}=M^T$.

:::

Suppose we have found one unit eigenvector $e$ of $L=L^*$, with $L(e)=\lambda e$. For every $v$ perpendicular to $e$,

$$
(L(v),e)=(v,L(e))=\lambda(v,e)=0.
$$

Thus $L$ carries $e^\perp$ into itself. We can look for the remaining axes inside a space of one lower dimension. How do we find the first eigenvector?
