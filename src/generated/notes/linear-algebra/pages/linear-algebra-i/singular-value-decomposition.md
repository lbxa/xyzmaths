---
title: "Singular value decomposition"
group: "Part I"
order: 18
part: "Part I"
chapter: 12
page: "159"
outline: [{"id": "sec:linear-algebra-i:nonnegative-square-roots", "title": "12.1 Square roots of nonnegative maps", "level": 2}, {"id": "sec:linear-algebra-i:singular-values", "title": "12.2 Singular values", "level": 2}, {"id": "sec:linear-algebra-i:singular-vectors", "title": "12.3 Singular vectors and the matrix factorization", "level": 2}, {"id": "writing-the-decomposition-in-coordinates", "title": "Writing the decomposition in coordinates", "level": 3}, {"id": "sec:linear-algebra-i:least-squares", "title": "12.4 Least squares and the pseudoinverse", "level": 2}, {"id": "choosing-the-nearest-output", "title": "Choosing the nearest output", "level": 3}, {"id": "choosing-the-shortest-input", "title": "Choosing the shortest input", "level": 3}]
---

# Chapter 12. Singular value decomposition {id="ch:linear-algebra-i:singular-value-decomposition"}

Let $L:V\to W$ be a linear map between finite-dimensional real inner-product spaces, with $\dim V=m$ and $\dim W=n$. The eigenvector equation $L(v)=\lambda v$ makes sense for an endomorphism. Here $L(v)$ belongs to $W$ and $v$ to $V$. How can we still find directions in which $L$ acts by a simple change of scale?

The adjoint takes us back to $V$. We will use the spectral theorem on $L^*L$ to choose a basis of $V$, then use $L$ itself to choose a basis of $W$. The two bases will also tell us how to solve $L(v)=b$ as closely as possible when $b$ lies outside the image.

## 12.1 Square roots of nonnegative maps {id="sec:linear-algebra-i:nonnegative-square-roots"}

We first work with a self-adjoint transformation $A:V\to V$. It is *nonnegative* if $(A(v),v)\ge0$ for every $v\in V$. In orthonormal coordinates its matrix $M$ is symmetric and $(Ma)\cdot a\ge0$ for every coordinate column $a$.

Choose an orthonormal eigenbasis by [Theorem 11.4.1](/notes/linear-algebra/linear-algebra-i/real-spectral-theorem/#thm:linear-algebra-i:real-spectral-theorem). If $A(e_k)=\lambda_k e_k$, then

$$
\lambda_k=(A(e_k),e_k)\ge0.
$$

We can therefore take a nonnegative square root in each eigendirection.[^48] Define $\sqrt A=A^{1/2}$ by linearity and the rule

$$
\sqrt A(e_k)=\sqrt{\lambda_k}\,e_k.
$$

Applying it twice multiplies each $e_k$ by $\lambda_k$, so $\sqrt A\circ\sqrt A=A$. The matrix of $\sqrt A$ in this basis is real diagonal, hence symmetric. For $v=\sum_k a^k e_k$ we have

$$
(\sqrt A(v),v)=\sum_{k=1}^m\sqrt{\lambda_k}\,(a^k)^2\ge0.
$$

Thus the square root is itself self-adjoint and nonnegative. We use the same notation $\sqrt M=M^{1/2}$ for its matrix in the original orthonormal coordinates.

:::notes{id="footnotes-46"}

[^48]: For the symmetric example $B$ in [Figure 11.1](/notes/linear-algebra/linear-algebra-i/real-spectral-theorem/#fig:linear-algebra-i:matrix-hierarchy), keep its orthonormal eigenbasis $Q$ and take the square roots of $1$ and $3$. This gives
    
    $$
    \sqrt{B}=Q\begin{bmatrix}1&0\\0&\sqrt{3}\end{bmatrix}Q^T.
    $$

:::

::statement{key="ps09:positive-definite-eigenvalues"}

## 12.2 Singular values {id="sec:linear-algebra-i:singular-values"}

Return to $L:V\to W$. For any $v\in V$ the squared length of its image is a pairing in the domain,

$$
\lVert L(v)\rVert^2=(L(v),L(v))_W=(L^*L(v),v)_V.
$$

In particular $L^*L$ is nonnegative. It is also self-adjoint, since $(L^*L)^*=L^*(L^*)^*=L^*L$. Hence we can form

$$
\lvert L\rvert=\sqrt{L^*L}:V\longrightarrow V.
$$

[^49]

:::notes{id="footnotes-47"}

[^49]: The single bars in $\lvert L\rvert$ denote a map. The double bars in $\lVert L(v)\rVert$ denote a number.

:::

Let $s_1,\ldots,s_m$ be the eigenvalues of $\lvert L\rvert$, counted with multiplicity. They are nonnegative, and the eigenvalues of $L^*L$ in the same basis are $s_1^2,\ldots,s_m^2$. How many of the $s_k$ are positive?

:::div{class="pending-review"}

If $L^*L(v)=0$, the squared-length identity gives $\lVert L(v)\rVert^2=0$, so $L(v)=0$. Conversely, $L(v)=0$ implies $L^*L(v)=0$, as in [Exercise 10.3.3](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#ex:ps08:kernel-of-adjoint-composition). In the common eigenbasis, $s_j$ and $s_j^2$ vanish for exactly the same indices. The corresponding basis vectors therefore span

$$
\ker\lvert L\rvert=\ker(L^*L)=\ker L.
$$

:::

Thus the number of zero entries in the list is

$$
\dim\ker\lvert L\rvert=\dim\ker(L^*L)=\dim\ker L.
$$

By [Theorem 4.3.10](/notes/linear-algebra/linear-algebra-i/kernel-image-and-rank/#thm:linear-algebra-i:rank-nullity),

$$
\operatorname{rank}\lvert L\rvert=m-\dim\ker L
      =\operatorname{rank}L.
$$

:::div{id="thm:linear-algebra-i:singular-values" class="result definition"}

**Definition 12.2.1 (Singular values).** Put $r=\operatorname{rank}L$ and list the positive eigenvalues first, so $s_j>0$ for $1\le j\le r$ and $s_j=0$ for $r<j\le m$. We call $s_1,\ldots,s_r$ the *singular values* of $L$, counting repetitions.

:::

This convention lists only the positive values. The remaining $m-r$ directions belong to the kernel.

## 12.3 Singular vectors and the matrix factorization {id="sec:linear-algebra-i:singular-vectors"}

Choose an orthonormal eigenbasis $e_1,\ldots,e_m$ of $\lvert L\rvert$ in the order just described. These are the *right singular vectors*. The last $m-r$ form a basis of $\ker L$, and the first $r$ form a basis of $(\ker L)^\perp$.

For $1\le j\le r$, put $\widetilde f_j=L(e_j)$. :span[If we list the kernel vectors first, the argument in the proof of [Lemma 4.3.9](/notes/linear-algebra/linear-algebra-i/kernel-image-and-rank/#thm:linear-algebra-i:adapted-basis) shows that $\widetilde f_1,\ldots,\widetilde f_r$ form a basis of the image. Thus $L$ takes a basis of $(\ker L)^\perp$ to a basis of $\operatorname{im}L$. This is the isomorphism in [Exercise 10.3.2](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#ex:ps08:kernel-complement-restriction).]{class="pending-review"}

The reason for using the eigenvectors of $\lvert L\rvert$ becomes apparent when we pair two of their images. Since $\lvert L\rvert$ is self-adjoint, we get

$$
\begin{aligned}
    (\widetilde f_j,\widetilde f_k)_W
      &=(L(e_j),L(e_k))_W=(L^*L(e_j),e_k)_V\\
      &=(\lvert L\rvert(e_j),\lvert L\rvert(e_k))_V\\
      &=s_js_k(e_j,e_k)_V
       =\begin{cases}
          s_k^2&\text{if }j=k,\\
          0&\text{if }j\ne k.
        \end{cases}
  \end{aligned}
$$

Thus the images are orthogonal, and their lengths are the singular values. Normalizing gives the *left singular vectors*

$$
f_j=\frac{\widetilde f_j}{\lVert\widetilde f_j\rVert}
     =\frac{L(e_j)}{s_j},\qquad 1\le j\le r.
$$

Extend this orthonormal basis of the image to an orthonormal basis $f_1,\ldots,f_n$ of $W$ as in [§ 9.2](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#sec:linear-algebra-i:orthogonal-complements-and-projections). The added vectors span $(\operatorname{im}L)^\perp$.

In these bases $L(e_j)=s_j f_j$ for $j\le r$ and $L(e_j)=0$ for $j>r$. By linearity,

$$
L\left(\sum_{j=1}^m a^j e_j\right)=\sum_{j=1}^r a^j s_j f_j.
$$

The two decompositions in [Figure 12.1](/notes/linear-algebra/linear-algebra-i/singular-value-decomposition/#fig:linear-algebra-i:singular-subspaces) show where the coordinates go. The dimension counts are $r+\dim\ker L=m$ and $r+\dim(\operatorname{im}L)^\perp=n$.

::::figure{id="fig:linear-algebra-i:singular-subspaces"}

[![The images of the first r basis vectors in V span \\operatorname\{im\}L. The remaining basis vectors in V map to zero. The vertical axis in W represents (\\operatorname\{im\}L)^\\perp.](/notes/linear-algebra/figures/singular-subspaces.svg){.tikz-diagram}](/notes/linear-algebra/figures/singular-subspaces.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 12.1. The images of the first $r$ basis vectors in $V$ span $\operatorname{im}L$. The remaining basis vectors in $V$ map to zero. The vertical axis in $W$ represents $(\operatorname{im}L)^\perp$.

:::

::::

### Writing the decomposition in coordinates {id="writing-the-decomposition-in-coordinates"}

Let $u_1,\ldots,u_m$ and $v_1,\ldots,v_n$ be the standard bases of $\mathbb{R}^m$ and $\mathbb{R}^n$. Define isometries $S:\mathbb{R}^m\to V$ and $T:\mathbb{R}^n\to W$ by $S(u_j)=e_j$ and $T(v_k)=f_k$. The adjoint $S^*$ takes a vector of $V$ back to its column of coordinates in the $e_j$ basis.

Let $D$ be the $n$-by-$m$ matrix whose first $r$ diagonal entries are $s_1,\ldots,s_r$, with all other entries zero. The coordinate calculation above gives the *singular value decomposition*, or SVD,

$$
L=TDS^*,\qquad
  D=\begin{bmatrix}
    \operatorname{diag}(s_1,\ldots,s_r)&0\\
    0&0
  \end{bmatrix}.
$$

Reading from right to left, $S^*$ finds the input coordinates, $D$ scales the first $r$ and discards the rest, and $T$ assembles the output from the $f_k$. For $V=\mathbb{R}^m$ and $W=\mathbb{R}^n$ with their standard dot products, $S\in\mathrm O(m)$ and $T\in\mathrm O(n)$, so the matrix factorization is $L=TDS^T$.

## 12.4 Least squares and the pseudoinverse {id="sec:linear-algebra-i:least-squares"}

Given $b\in W$, how small can we make the error $\varepsilon_v=\lVert L(v)-b\rVert$? Adding a vector $w\in\ker L$ leaves the error unchanged, since

$$
\varepsilon_{v+w}=\lVert L(v+w)-b\rVert
                   =\lVert L(v)-b\rVert=\varepsilon_v.
$$

Among the inputs with least error we seek the one of smallest norm.

:::::div{class="margin-figure"}

::::figure{id="fig:linear-algebra-i:nearest-output"}

[![The perpendicular from b to S ends at p. Moving to another point s in S increases the squared distance by \\lVert p-s\\rVert^2.](/notes/linear-algebra/figures/nearest-output.svg){.tikz-diagram}](/notes/linear-algebra/figures/nearest-output.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 12.2. The perpendicular from $b$ to $S$ ends at $p$. Moving to another point $s$ in $S$ increases the squared distance by $\lVert p-s\rVert^2$.

:::

::::

:::::

:::div{class="pending-review"}

### Choosing the nearest output {id="choosing-the-nearest-output"}

Write $S=\operatorname{im}L$ and let $p=\Pi_S(b)$. For every $s\in S$, the vector $b-p$ is perpendicular to $p-s$, as in [Figure 12.2](/notes/linear-algebra/linear-algebra-i/singular-value-decomposition/#fig:linear-algebra-i:nearest-output). By the Pythagorean identity in [Exercise 8.5.2](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#ex:lec08:pythagorean-theorem),

$$
\lVert b-s\rVert^2=\lVert b-p\rVert^2+\lVert p-s\rVert^2.
$$

Only the second term varies. It vanishes at $s=p$, so the minimizers are precisely the inputs with $L(v)=p$.

### Choosing the shortest input {id="choosing-the-shortest-input"}

The bases in [§ 12.3](/notes/linear-algebra/linear-algebra-i/singular-value-decomposition/#sec:linear-algebra-i:singular-vectors) show that restricting $L$ to $(\ker L)^\perp$ gives a bijection onto $S$. Thus exactly one $v_0\in(\ker L)^\perp$ satisfies $L(v_0)=p$. All solutions have the form $v_0+w$ with $w\in\ker L$, so

$$
\lVert v_0+w\rVert^2=\lVert v_0\rVert^2+\lVert w\rVert^2.
$$

The minimum occurs only at $w=0$. Thus $v_0$ is the unique shortest vector among the least-squares solutions.

:::

The *Moore–Penrose pseudoinverse* $L^\dagger:W\to V$ sends $b$ to this $v_0$. The projection and inverse in [Figure 12.3](/notes/linear-algebra/linear-algebra-i/singular-value-decomposition/#fig:linear-algebra-i:pseudoinverse) give the formula

$$
L^\dagger b=\left(L\big|_{(\ker L)^\perp}\right)^{-1}
              \bigl(\Pi_{\operatorname{im}L}(b)\bigr).
$$

Both steps are linear, so $L^\dagger$ is linear. We write $L^*$ for the adjoint.

:::div{class="pending-review"}

In the singular vector bases, projection keeps the first $r$ coordinates of $b$. Since $L(e_j)=s_j f_j$ for $j\le r$, inverting the restriction divides each of these by $s_j$. Thus

$$
L^\dagger b=\sum_{j=1}^r\frac{(b,f_j)_W}{s_j}\,e_j.
$$

:::

::::figure{id="fig:linear-algebra-i:pseudoinverse"}

[![In W the dashed segment gives the residual b-p. In V the dashed line represents all inputs with output p. Its intersection with (\\ker L)^\\perp is v\_0=L^\\dagger b.](/notes/linear-algebra/figures/pseudoinverse.svg){.tikz-diagram}](/notes/linear-algebra/figures/pseudoinverse.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 12.3. In $W$ the dashed segment gives the residual $b-p$. In $V$ the dashed line represents all inputs with output $p$. Its intersection with $(\ker L)^\perp$ is $v_0=L^\dagger b$.

:::

::::
