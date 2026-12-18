---
title: "The real spectral theorem"
group: "Part I"
order: 17
part: "Part I"
chapter: 11
page: "151"
outline: [{"id": "sec:linear-algebra-i:orthogonal-diagonalization", "title": "11.1 Orthogonal diagonalization", "level": 2}, {"id": "sec:linear-algebra-i:schur-decomposition", "title": "11.2 Schur decomposition", "level": 2}, {"id": "sec:linear-algebra-i:rayleigh-quotient", "title": "11.3 The Rayleigh quotient", "level": 2}, {"id": "what-the-maximum-would-tell-us", "title": "What the maximum would tell us", "level": 3}, {"id": "sec:linear-algebra-i:real-spectral-theorem", "title": "11.4 An orthonormal eigenbasis", "level": 2}, {"id": "what-symmetry-adds-to-diagonalization", "title": "What symmetry adds to diagonalization", "level": 3}, {"id": "a-related-quotient-for-the-laplacian", "title": "A related quotient for the Laplacian", "level": 3}]
---

# Chapter 11. The real spectral theorem {id="ch:linear-algebra-i:real-spectral-theorem"}

An eigenbasis makes the matrix of a transformation diagonal. An orthonormal basis makes lengths and angles easy to compute. When can one basis do both jobs?

We work in a finite-dimensional real inner-product space $V$. We first find a necessary symmetry and see why it forces a triangular matrix to be diagonal. Then we use a maximum on the unit sphere to find the eigenvectors that we need.

## 11.1 Orthogonal diagonalization {id="sec:linear-algebra-i:orthogonal-diagonalization"}

Recall from [Proposition 7.2.3](/notes/linear-algebra/linear-algebra-i/eigenvalues-and-diagonalization/#thm:linear-algebra-i:similarity-invariants) that if $B=MAM^{-1}$, then $A$ and $B$ have the same eigenvalues. In fact, if $Av=\lambda v$, then $B(Mv)=MAv=\lambda Mv$. When $M$ is orthogonal, the change of coordinates also preserves inner products. By [Property 10.6.2](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#thm:linear-algebra-i:orthogonal-matrix-inverse), we can then write $B=MAM^T$.

:::div{id="web:sections/linear-algebra-i/11-real-spectral-theorem/01-orthogonal-diagonalization:468" class="result definition"}

**Definition 11.1.1 (Orthogonal equivalence and diagonalization).** Real $n$-by-$n$ matrices $A,B$ are *orthogonally equivalent* if $B=MAM^T$ for some $M\in\mathrm O(n)$. A matrix is *orthogonally diagonalizable* if it is orthogonally equivalent to a diagonal matrix. Equivalently, we can write

$$
A=MDM^T
$$

with $M$ orthogonal and $D$ real diagonal.

:::

Multiplying on the right by $M$ gives $AM=MD$. Thus the columns of $M$ are eigenvectors, and by [§ 10.6](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#sec:linear-algebra-i:orthogonal-group) they form an orthonormal basis. The factorization also forces a symmetry, since[^46]

$$
A^T=(MDM^T)^T=MD^TM^T=MDM^T=A.
$$

:::notes{id="footnotes-44"}

[^46]: In [Figure 2](/notes/linear-algebra/front-matter/introduction-to-linear-algebra/#fig:introduction:matrix-hierarchy), the matrix $\left[\begin{smallmatrix}1&2\\0&3\end{smallmatrix}\right]$ is diagonalizable. Its unequal off-diagonal entries already rule out an orthonormal eigenbasis. We return to the two layers in [Figure 11.1](/notes/linear-algebra/linear-algebra-i/real-spectral-theorem/#fig:linear-algebra-i:matrix-hierarchy).

:::

For a linear transformation $L:V\to V$, orthogonal diagonalizability means that $V$ has an orthonormal basis of eigenvectors of $L$. By [Proposition 10.2.2](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#thm:linear-algebra-i:self-adjoint-symmetric-matrix), symmetry in an orthonormal basis means exactly that $L^*=L$. We can see this directly on the eigenvectors.

:::div{id="thm:linear-algebra-i:orthonormal-eigenbasis-implies-self-adjoint" class="result proposition"}

**Proposition 11.1.2 (An orthonormal eigenbasis implies self-adjointness).** If $L:V\to V$ is orthogonally diagonalizable, then $L^*=L$.

:::

:::div{class="proof"}

*Proof.* Choose an orthonormal eigenbasis $e_1,\ldots,e_n$, with $L(e_j)=\lambda_j e_j$. To find $L^*(e_j)$, compute each of its coordinates. Over $\mathbb{R}$, symmetry and the adjoint identity give

$$
\begin{aligned}
      (L^*(e_j),e_i)&=(e_i,L^*(e_j))=(L(e_i),e_j)\\
                    &=\lambda_i(e_i,e_j)=\lambda_j\delta_{ij}.
    \end{aligned}
$$

Hence $L^*(e_j)=\lambda_j e_j=L(e_j)$. The maps agree on the whole basis, so $L^*=L$. ◻

:::

## 11.2 Schur decomposition {id="sec:linear-algebra-i:schur-decomposition"}

A lower triangular matrix has a useful last column. In dimension three, for example, the equation

$$
L([e_1,e_2,e_3])=[e_1,e_2,e_3]
  \begin{bmatrix}
    t^1_1&0&0\\
    t^2_1&t^2_2&0\\
    t^3_1&t^3_2&t^3_3
  \end{bmatrix}
$$

says that $L(e_1)$ may have all three components, $L(e_2)$ lies in the span of $e_2,e_3$, and $L(e_3)=t^3_3e_3$. This suggests starting with a single unit eigenvector and making it the last basis vector.

:::div{class="pending-review"}

Over $\mathbb{R}$ even this first step can fail, as the rotation in [Example 7.3.5](/notes/linear-algebra/linear-algebra-i/eigenvalues-and-diagonalization/#ex:linear-algebra-i:rotation-no-real-eigenvalue) shows. We will assume that the characteristic polynomial *splits over $\mathbb{R}$*, meaning that all its roots are real. The point of the determinant calculation below is to check that this hypothesis survives each reduction in dimension.

:::

:::div{id="thm:linear-algebra-i:schur-real-spectrum" class="result theorem"}

**Theorem 11.2.1 (Schur decomposition with real eigenvalues).** Let $L:V\to V$ be linear. :span[Suppose $p_L$ splits over $\mathbb{R}$.]{class="pending-review"} There is an orthonormal basis $E=[e_1,\ldots,e_n]$ in which $L(E)=ET$ for a lower triangular matrix $T$.

:::

::::div{class="proof"}

*Proof.* We induct on $n=\dim V$. In dimension zero the basis is empty, and in dimension one any unit vector gives the required basis. Let $n\ge2$ and assume the result in dimension $n-1$.

Choose a real eigenvalue $\lambda_n$ and a corresponding unit eigenvector $e_n$. Put $\widehat V=e_n^\perp$. Choose a basis $v_1,\ldots,v_{n-1}$ of $\widehat V$ and append $e_n$ to obtain a basis $B$ of $V$. Write $L(B)=BM$. For $k<n$,

$$
L(v_k)=\sum_{j=1}^{n-1}M^j_k v_j+M^n_k e_n.
$$

Since $L(e_n)=\lambda_n e_n$, the matrix has block form

$$
M=\begin{bmatrix}\widehat M&0\\ b&\lambda_n\end{bmatrix},
    \qquad b=[M^n_1,\ldots,M^n_{n-1}].
$$

Expanding the determinant along the last column gives

$$
\det(M-xI_n)=(\lambda_n-x)\det(\widehat M-xI_{n-1}).
$$

To apply induction we need a transformation of $\widehat V$ into itself. The term $M^n_k e_n$ shows why simply applying $L$ to a vector of $\widehat V$ may take us out of that space. Project back by setting

$$
\widehat\Pi(v)=v-(v,e_n)e_n,\qquad
    \widehat L(u)=\widehat\Pi(L(u))\quad(u\in\widehat V).
$$

Indeed, $(\widehat\Pi(v),e_n)=(v,e_n)-(v,e_n)=0$. The projection keeps each $v_j$ and kills $e_n$, so

$$
\widehat L(v_k)=\sum_{j=1}^{n-1}M^j_k v_j.
$$

Thus $\widehat M$ represents $\widehat L$.

:::div{class="pending-review"}

The determinant identity gives $p_L(x)=(\lambda_n-x)p_{\widehat L}(x)$. Removing one real linear factor leaves a polynomial that still splits over $\mathbb{R}$, even when $\lambda_n$ is a repeated root.

:::

By induction there is an orthonormal basis $e_1,\ldots,e_{n-1}$ of $\widehat V$ in which $\widehat L$ has lower triangular matrix $\widehat T$. Appending $e_n$ gives an orthonormal basis $E$ of $V$.

:::div{class="pending-review"}

For each $k<n$ the only component to restore is $c_k e_n$, where $c_k=(L(e_k),e_n)$. These coefficients refer to the new basis. With $c=[c_1,\ldots,c_{n-1}]$, we have

$$
L(E)=ET,\qquad
    T=\begin{bmatrix}\widehat T&0\\c&\lambda_n\end{bmatrix}.
$$

This last row leaves every entry above the diagonal zero.

:::

 ◻

::::

For a real matrix $A$ with this splitting property, let $R$ have the orthonormal basis vectors as columns. Then $AR=RT$, so

$$
R^TAR=T,\qquad A=RTR^T.
$$

If $L$ is self-adjoint, its matrix in this orthonormal basis satisfies $T=T^T$. Every zero above the diagonal then forces a zero below it. Thus $T$ is diagonal.

This proves orthogonal diagonalizability for a self-adjoint map whose characteristic polynomial splits over $\mathbb{R}$. Can we find real eigenvectors using self-adjointness alone?

## 11.3 The Rayleigh quotient {id="sec:linear-algebra-i:rayleigh-quotient"}

Let $L:V\to V$ be self-adjoint and $V\ne\{0\}$. For $v\ne0$, compare the squared-length ratio $Q(v)$ with the *Rayleigh quotient* $q(v)$, defined by

$$
Q(v)=\frac{\lVert L(v)\rVert^2}{\lVert v\rVert^2}
      =\frac{(L(v),L(v))}{(v,v)},\qquad
  q(v)=\frac{(L(v),v)}{(v,v)}.
$$

If $L(v)=\lambda v$, then $Q(v)=\lambda^2$. Pairing $L(v)$ with $v$ gives $q(v)=\lambda$, recovering the sign as well. For any nonzero real $a$, we have $q(av)=q(v)$ since both numerator and denominator acquire a factor $a^2$. [^47]

:::notes{id="footnotes-45"}

[^47]: In orthonormal coordinates $q(v)$ is the quotient from [§ 7.1](/notes/linear-algebra/linear-algebra-i/eigenvalues-and-diagonalization/#sec:linear-algebra-i:eigenvalues-and-eigenspaces). Here the matrix is symmetric.

:::

### What the maximum would tell us {id="what-the-maximum-would-tell-us"}

Suppose for a moment that we already had an orthonormal eigenbasis $e_1,\ldots,e_n$. Order the eigenvalues so that $\lambda_1\le\cdots\le\lambda_n$. For $v=\sum_k a^k e_k$, the cross terms in both inner products vanish, giving

$$
q(v)=\frac{\sum_{k=1}^n\lambda_k(a^k)^2}
             {\sum_{j=1}^n(a^j)^2}
      =\sum_{k=1}^n b^k\lambda_k,\qquad
  b^k=\frac{(a^k)^2}{\sum_{j=1}^n(a^j)^2}.
$$

The weights $b^k$ are nonnegative and sum to one. Thus $\lambda_1\le q(v)\le\lambda_n$. To attain the upper bound, every coefficient belonging to an eigenvalue below $\lambda_n$ must vanish. This leaves exactly the nonzero vectors satisfying $L(v)=\lambda_n v$, even if several basis vectors share that eigenvalue.

This suggests maximizing $q$ to find one eigenvector, then repeating on its orthogonal complement. We must show that a maximizer is an eigenvector without assuming an eigenbasis exists.

## 11.4 An orthonormal eigenbasis {id="sec:linear-algebra-i:real-spectral-theorem"}

How long is $A^{100}x$? In an eigenbasis we multiply each coordinate of $x$ by the hundredth power of the corresponding eigenvalue. If the basis is orthonormal, the change of coordinates preserves inner products and lengths. We can measure the result without changing back. Can we tell whether such a basis exists before finding a single eigenvalue?

:::div{id="thm:linear-algebra-i:real-spectral-theorem" class="result theorem"}

**Theorem 11.4.1 (Real spectral theorem).** A real square matrix $A$ is symmetric if and only if it is orthogonally diagonalizable.:span[]{id="index:spectral-theorem:1"} That is,

$$
A^T=A \quad\Longleftrightarrow\quad A=QDQ^T
$$

for some orthogonal $Q$ and real diagonal $D$. The columns of $Q$ form an orthonormal eigenbasis of $A$. :span[]{id="index:orthonormal-eigenbasis:1"}:span[]{id="index:orthonormal-basis-of-eigenvectors:1"}

Equivalently, a linear map $L:V\to V$ on a finite-dimensional real inner-product space is self-adjoint if and only if $V$ has an orthonormal basis $e_1,\ldots,e_n$ with $L(e_k)=\lambda_k e_k$ for real $\lambda_1,\ldots,\lambda_n$.

:::

::::div{class="proof"}

*Proof.* In orthonormal coordinates $A^T$ represents $L^*$, and $AQ=QD$ gives the eigenvector equations column by column. Thus the two statements agree by [§ 11.1](/notes/linear-algebra/linear-algebra-i/real-spectral-theorem/#sec:linear-algebra-i:orthogonal-diagonalization). An orthonormal eigenbasis implies $L^*=L$ by [Proposition 11.1.2](/notes/linear-algebra/linear-algebra-i/real-spectral-theorem/#thm:linear-algebra-i:orthonormal-eigenbasis-implies-self-adjoint). Conversely, suppose $L^*=L$ and put $n=\dim V$.

For $n=0$ the empty basis suffices. Suppose $n>0$. The unit sphere $S=\{v\in V\mid\lVert v\rVert=1\}$ is nonempty and compact because $V$ is finite-dimensional. The Rayleigh quotient is continuous on $S$, so by the extreme value theorem it attains a maximum at some $e_n\in S$.

Put $\lambda_n=q(e_n)$. Every nonzero vector can be scaled to unit length without changing $q$. Thus $e_n$ is also a maximizer on $V\setminus\{0\}$.

Fix any direction $w\in V$. For $t$ sufficiently close to zero, $e_n+tw\ne0$, so the function $t\mapsto q(e_n+tw)$ has a maximum at zero. Consequently

$$
0=\left.\frac{d}{dt}\right|_{t=0}
    \frac{(L(e_n+tw),e_n+tw)}{(e_n+tw,e_n+tw)}.
$$

:::div{class="pending-review"}

Write the numerator as $A(t)$ and the denominator as $B(t)$. By linearity and bilinearity their derivatives at zero are

$$
\begin{aligned}
      A'(0)&=(L(w),e_n)+(L(e_n),w)=2(L(e_n),w),\\
      B'(0)&=(w,e_n)+(e_n,w)=2(e_n,w).
    \end{aligned}
$$

The first line uses self-adjointness to move $L$ from $w$ to $e_n$. Since $A(0)=\lambda_n$ and $B(0)=1$, the quotient rule gives

$$
0=A'(0)-\lambda_n B'(0)
     =2(L(e_n)-\lambda_n e_n,w).
$$

This holds for every $w$. By [Proposition 8.3.1](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#thm:linear-algebra-i:inner-product-nondegeneracy), $L(e_n)=\lambda_n e_n$.

:::

Complete $e_n$ to an orthonormal basis with $e_n$ last. The last column of the matrix of $L$ vanishes above $\lambda_n$. Self-adjointness makes the matrix symmetric, so the last row also vanishes to the left of $\lambda_n$. The matrix is therefore

$$
\begin{bmatrix}\widehat M&0\\0&\lambda_n\end{bmatrix}.
$$

Thus $L$ carries $e_n^\perp$ into itself, as we saw from the inner product in [§ 10.6](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#sec:linear-algebra-i:orthogonal-group). Its restriction is self-adjoint, since the block $\widehat M$ is symmetric in an orthonormal basis of this complement. Repeating the argument there reduces the dimension by one each time. The resulting unit eigenvectors are mutually orthogonal and form a basis of $V$. ◻

::::

For a symmetric $A$, read $A=QDQ^T$ from right to left. The matrix $Q^T$ gives the eigenbasis coordinates, $D$ scales them, and $Q$ takes us back. Only $D$ can change lengths.

:::div{class="pending-review"}

In a hundred copies of this product, adjacent factors $Q^TQ$ cancel. Since the final $Q$ preserves length, we have

$$
\lVert A^{100}x\rVert
  =\lVert QD^{100}Q^Tx\rVert
  =\lVert D^{100}Q^Tx\rVert.
$$

:::

### What symmetry adds to diagonalization {id="what-symmetry-adds-to-diagonalization"}

Let $A$ and $B$ be the matrices labelled *Diagonalizable* and *Symmetric* in [Figure 11.1](/notes/linear-algebra/linear-algebra-i/real-spectral-theorem/#fig:linear-algebra-i:matrix-hierarchy). Each has eigenvalues $1$ and $3$, so each is similar to the diagonal matrix $D$ just above them. Can we reach $D$ in both cases by a change of coordinates that preserves lengths and angles?

::::figure{id="fig:linear-algebra-i:matrix-hierarchy"}

[![The hierarchy from Figure 2. Over \\mathbb\{R\}, the symmetric matrices are exactly those that admit an orthogonal diagonalization.](/notes/linear-algebra/figures/matrix-hierarchy.svg){.tikz-diagram}](/notes/linear-algebra/figures/matrix-hierarchy.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 11.1. The hierarchy from [Figure 2](/notes/linear-algebra/front-matter/introduction-to-linear-algebra/#fig:introduction:matrix-hierarchy). Over $\mathbb{R}$, the symmetric matrices are exactly those that admit an orthogonal diagonalization.

:::

::::

For $A$ we can use the columns of the shear from [§ 7.5](/notes/linear-algebra/linear-algebra-i/eigenvalues-and-diagonalization/#sec:linear-algebra-i:diagonalization). For $B$ we normalize the eigenvectors $(1,-1)$ and $(1,1)$. Ordering the columns by increasing eigenvalue gives

$$
S=\begin{bmatrix}1&1\\0&1\end{bmatrix},
  \qquad
  Q=\frac{1}{\sqrt{2}}\begin{bmatrix}1&1\\-1&1\end{bmatrix}.
$$

Since $AS=SD$, $BQ=QD$ and $Q^TQ=I$, we obtain

$$
S^{-1}\underbrace{\begin{bmatrix}1&2\\0&3\end{bmatrix}}_{A}S
  =\underbrace{\begin{bmatrix}1&0\\0&3\end{bmatrix}}_{D}
  =Q^T\underbrace{\begin{bmatrix}2&1\\1&2\end{bmatrix}}_{B}Q.
$$

In either eigenbasis a hundred applications take the coordinates $(a,b)$ to $(a,3^{100}b)$. :span[For $B$ the columns of $Q$ are orthonormal, so the squared length goes from $a^2+b^2$ to $a^2+(3^{100}b)^2$.]{class="pending-review"} For $A$ the columns of $S$ have dot product $1$, so the Pythagorean theorem does not apply.

Could we choose perpendicular eigenvectors for $A$ instead? Normalizing them would give an orthogonal diagonalization. By [Theorem 11.4.1](/notes/linear-algebra/linear-algebra-i/real-spectral-theorem/#thm:linear-algebra-i:real-spectral-theorem) this would force $A^T=A$, yet the off-diagonal entries of $A$ are $2$ and $0$.

::statement{key="hw09:self-adjoint-converse"}

### A related quotient for the Laplacian {id="a-related-quotient-for-the-laplacian"}

For a real function of $n$ variables the Laplacian is the sum of the second partial derivatives,

$$
\Delta f=\sum_{k=1}^n\frac{\partial^2 f}{\partial x_k^2}.
$$

Consider a bounded domain $D\subset\mathbb{R}^n$ with smooth boundary. Take smooth real functions on the closure of $D$ that vanish on $\partial D$. For a nonzero such function, integration by parts has no boundary term, and the corresponding quotient for $-\Delta$ is

$$
q(f)=\frac{\int_D \nabla f\cdot\nabla f\,dx}{\int_D f^2\,dx}
      =\frac{\int_D f(-\Delta f)\,dx}{\int_D f^2\,dx}.
$$

With the normalization $\int_D\lvert\nabla f\rvert^2\,dx=1$ the numerator is one, so $q(f)>0$. The associated eigenvalue problem has *Dirichlet boundary conditions*,

$$
-\Delta f=\lambda f\quad\text{in }D,\qquad
  f=0\quad\text{on }\partial D.
$$

The analogy concerns the quotient. A self-adjoint operator here requires a suitable choice of function space and domain. The finite-dimensional compactness argument above does not by itself give an eigenbasis for this problem.
