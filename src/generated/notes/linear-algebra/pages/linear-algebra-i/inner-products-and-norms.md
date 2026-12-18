---
title: "Inner products and norms"
group: "Part I"
order: 14
part: "Part I"
chapter: 8
page: "117"
outline: [{"id": "sec:linear-algebra-i:real-inner-products", "title": "8.1 Real and Hermitian inner products", "level": 2}, {"id": "the-dot-product", "title": "The dot product", "level": 3}, {"id": "the-real-inner-product-axioms", "title": "The real inner-product axioms", "level": 3}, {"id": "why-the-real-field-matters", "title": "Why the real field matters", "level": 3}, {"id": "testing-real-inner-products", "title": "Testing real inner products", "level": 3}, {"id": "sec:linear-algebra-i:examples-of-inner-products", "title": "8.2 Examples of inner products", "level": 2}, {"id": "polynomials", "title": "Polynomials", "level": 3}, {"id": "trigonometric-polynomials", "title": "Trigonometric polynomials", "level": 3}, {"id": "matrices", "title": "Matrices", "level": 3}, {"id": "complex-functions", "title": "Complex functions", "level": 3}, {"id": "sec:linear-algebra-i:inner-product-nondegeneracy", "title": "8.3 Nondegeneracy", "level": 2}, {"id": "nondegeneracy-and-positivity", "title": "Nondegeneracy and positivity", "level": 3}, {"id": "sec:linear-algebra-i:inner-product-norms-and-angles", "title": "8.4 Norms and angles", "level": 2}, {"id": "a-minimization-problem", "title": "A minimization problem", "level": 3}, {"id": "angles", "title": "Angles", "level": 3}, {"id": "sec:linear-algebra-i:orthogonality-and-coordinate-products", "title": "8.5 Orthogonality and coordinate inner products", "level": 2}, {"id": "an-inner-product-chosen-from-a-basis", "title": "An inner product chosen from a basis", "level": 3}]
---

# Chapter 8. Inner products and norms {id="ch:linear-algebra-i:inner-products-and-norms"}

An inner product gives a vector space additional structure. It allows us to measure lengths and angles and to speak of orthogonal vectors. The ordinary dot product is the prototype, but the same properties apply to spaces of polynomials, trigonometric polynomials, and matrices.

What happens to the length of a vector when we multiply it by $i$? The answer explains why the complex inner product needs a conjugate. We will see the same conjugation in products of matrices and functions.

## 8.1 Real and Hermitian inner products {id="sec:linear-algebra-i:real-inner-products"}

### The dot product {id="the-dot-product"}

For columns $v,w\in\mathbb{R}^n$, the dot product sums the products of corresponding coordinates. Transposing a column gives a row, so

$$
v\cdot w=\sum_{j=1}^n v^jw^j=v^Tw=w^Tv=w\cdot v.
$$

The dot product is positive definite, symmetric, and linear in each input. These are the properties used to define an inner product on an abstract real vector space.

### The real inner-product axioms {id="the-real-inner-product-axioms"}

[^29]

:::notes{id="footnotes-27"}

[^29]: Checking the properties in this order often makes proofs easier. Positive definiteness can rule out a candidate quickly. Once symmetry is established, linearity in the second argument implies linearity in the first. For real $a,b,c,d$ and $v_1,v_2\in V$, put $w=cv_1+dv_2$. Then
    
    $$
    \begin{aligned}
          &(av_1+bv_2,w)\\
          &\quad=(w,av_1+bv_2)\\
          &\quad=a(w,v_1)+b(w,v_2)\\
          &\quad=a(v_1,w)+b(v_2,w).
        \end{aligned}
    $$

:::

:::div{id="thm:linear-algebra-i:real-inner-product" class="result definition"}

**Definition 8.1.1 (Real inner product).** An inner product on a real vector space $V$ is a function

$$
B:V\times V\longrightarrow\mathbb{R}
$$

with the following properties.

1.  It is positive definite, so

    $$
    B(v,v)\ge0,\qquad B(v,v)=0\quad\Longleftrightarrow\quad v=0.
    $$

2.  It is symmetric, so $B(v,w)=B(w,v)$.

3.  It is bilinear. For $a,b\in\mathbb{R}$ and $u,v,w\in V$,

    $$
    \begin{aligned}
              B(au+bv,w)&=aB(u,w)+bB(v,w),\\
              B(u,av+bw)&=aB(u,v)+bB(u,w).
            \end{aligned}
    $$

:::

We also write $(v,w)$ for the scalar $B(v,w)$. The context distinguishes the inner product from an ordered pair. In the multilinear terminology of [§ 5.3](/notes/linear-algebra/linear-algebra-i/determinants/#sec:linear-algebra-i:antisymmetric-multilinear-functions), a real inner product is a tensor with two inputs. Both real inner products and determinant functions are examples of multilinear functions.

### Why the real field matters {id="why-the-real-field-matters"}

For $z=(i,0,\ldots,0)^T$ the real dot product formula gives $z^Tz=i^2=-1$. The problem persists for any complex bilinear pairing. If $(v,v)>0$ for a nonzero $v$, then bilinearity gives

$$
(iv,iv)=i^2(v,v)=-(v,v)<0.
$$

Conjugating the second factor resolves the sign problem. For a complex number $z=x+iy$ we have $z\overline z=x^2+y^2$, which is positive unless $z=0$. The *standard Hermitian product* on $\mathbb{C}^n$ uses this observation in each coordinate. It is given by

$$
(v,w)=\sum_{k=1}^n v^k\overline{w^k}.
$$

Writing $v^k=a^k+ib^k$ with real $a^k,b^k$, we obtain

$$
(v,v)=\sum_{k=1}^n\bigl((a^k)^2+(b^k)^2\bigr).
$$

This is the squared Euclidean length of the column of $2n$ real coordinates $a^1,b^1,\ldots,a^n,b^n$.

The sum is additive in each argument. A scalar $c$ comes out of the first argument unchanged, giving $(cv,w)=c(v,w)$. In the second argument it lies under the conjugation sign, so

$$
(v,cw)=\sum_{k=1}^n v^k\overline{cw^k}
         =\overline c\,(v,w).
$$

Interchanging the vectors also introduces a conjugate, since

$$
(w,v)=\sum_{k=1}^n w^k\overline{v^k}
       =\overline{\sum_{k=1}^n v^k\overline{w^k}}
       =\overline{(v,w)}.
$$

:::div{id="thm:linear-algebra-i:hermitian-inner-product" class="result definition"}

**Definition 8.1.2 (Hermitian inner product).** A *Hermitian inner product* on a complex vector space $V$ is a function $V\times V\to\mathbb{C}$, written $(v,w)$, with the following properties for all $u,v,w\in V$ and $a,b\in\mathbb{C}$.

1.  It is positive definite. The scalar $(v,v)$ is real and nonnegative, and $(v,v)=0$ exactly when $v=0$.

2.  It is conjugate symmetric, so $(w,v)=\overline{(v,w)}$.

3.  It is linear in the first argument and conjugate linear in the second. These two rules, together called *sesquilinearity*, give

    $$
    \begin{aligned}
              (au+bv,w)&=a(u,w)+b(v,w),\\
              (u,av+bw)&=\overline a\,(u,v)+\overline b\,(u,w).
            \end{aligned}
    $$

:::

Thus $(iv,iv)=i\overline{i}\,(v,v)=(v,v)$, so multiplication by $i$ preserves length. Since conjugation fixes every real number, the same rules over $\mathbb{R}$ give the real inner-product axioms. We use *inner product* for either pairing, according to the scalar field.

### Testing real inner products {id="testing-real-inner-products"}

::statement{key="ps07:coordinate-inner-products"}

::statement{key="ps07:tensor-inner-products"}

## 8.2 Examples of inner products {id="sec:linear-algebra-i:examples-of-inner-products"}

The real dot product adds products of corresponding entries. For functions we can integrate the product instead. In both settings we conjugate the second factor when we pass to complex scalars.

### Polynomials {id="polynomials"}

:::div{id="web:sections/linear-algebra-i/08-inner-products-and-norms/02-examples-of-inner-products:315" class="result example"}

**Example 8.2.1.** Let $\mathcal P_n(\mathbb{R})$ be the real polynomials of degree at most $n$, including the zero polynomial. An inner product on this space is

$$
(p,q)=\int_{-1}^1 p(x)q(x)\,dx.
$$

In particular,

$$
(p,p)=\int_{-1}^1 p(x)^2\,dx\ge0,
    \qquad (p,p)=0\quad\Longleftrightarrow\quad p=0.
$$

:::

### Trigonometric polynomials {id="trigonometric-polynomials"}

:::div{id="web:sections/linear-algebra-i/08-inner-products-and-norms/02-examples-of-inner-products:693" class="result example"}

**Example 8.2.2.** Let $\mathcal T_n$ be the real trigonometric polynomials

$$
f(x)=\sum_{k=0}^n\bigl(a_k\cos(kx)+b_k\sin(kx)\bigr),
    \qquad a_k,b_k\in\mathbb{R}.
$$

On this space, use the inner product

$$
(f,g)=\int_0^{2\pi}f(x)g(x)\,dx.
$$

:::

Polynomial and trigonometric families are useful for approximating more general functions, with applications to partial differential equations. Inner products also play a role in analysis on infinite-dimensional function spaces.

### Matrices {id="matrices"}

:::div{id="web:sections/linear-algebra-i/08-inner-products-and-norms/02-examples-of-inner-products:1217" class="result definition"}

**Definition 8.2.3 (Trace of a matrix).** Summing the diagonal entries of a matrix $A\in\mathrm M_{n\times n}(\mathbb{R})$ gives its trace

$$
\operatorname{tr}A=\sum_{i=1}^n A^i_i.
$$

:::

:::div{id="web:sections/linear-algebra-i/08-inner-products-and-norms/02-examples-of-inner-products:1421" class="result example"}

**Example 8.2.4.** On the vector space $\mathrm M_{n\times n}(\mathbb{R})$, an inner product is

$$
(A,B)=\operatorname{tr}(B^TA)
      =\sum_{i=1}^n\sum_{j=1}^n B^i_jA^i_j.
$$

Thus matrices are paired by summing the products of their corresponding entries.

:::

For complex $m$-by-$n$ matrices the same construction pairs each entry with the conjugate of its counterpart. Put $B^*=\overline B^{\,T}$, the *conjugate transpose* of $B$. The product $B^*A$ is square even when $A$ and $B$ are rectangular, and the pairing is

$$
(A,B)=\sum_{j=1}^m\sum_{k=1}^n A^j_k\overline{B^j_k}
       =\operatorname{tr}(B^*A).
$$

### Complex functions {id="complex-functions"}

For polynomials $f,g$ of degree at most $n$ with complex coefficients, the corresponding integral on $[0,1]$ is

$$
(f,g)=\int_0^1 f(x)\overline{g(x)}\,dx.
$$

The integrand for $(f,f)$ is $\lvert f(x)\rvert^2$.

On an interval of length $2\pi$, consider the finite Fourier sums

$$
f(x)=\sum_{k=0}^N a_k e^{ikx},\qquad
  g(x)=\sum_{k=0}^N b_k e^{ikx}
$$

with complex coefficients. Use the inner product

$$
(f,g)=\int_0^{2\pi} f(x)\overline{g(x)}\,dx.
$$

In [§ 9.3](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#sec:linear-algebra-i:finite-fourier-sums) we will include negative frequencies and recover the coefficients from this integral.

## 8.3 Nondegeneracy {id="sec:linear-algebra-i:inner-product-nondegeneracy"}

An inner product allows us to recognize a vector by its pairings with all other vectors.

:::div{id="thm:linear-algebra-i:inner-product-nondegeneracy" class="result proposition"}

**Proposition 8.3.1 (Nondegeneracy of an inner product).** For $v\in V$,

$$
(v,w)=0\text{ for every }w\in V
    \quad\Longleftrightarrow\quad v=0.
$$

:::

:::div{class="proof"}

*Proof.* If every pairing is zero, take $w=v$. Then $(v,v)=0$, so positive definiteness gives $v=0$. Conversely, linearity in the first argument gives $(0,w)=0$ for every $w$. ◻

:::

:::div{id="thm:linear-algebra-i:inner-product-determines-vector" class="result proposition"}

**Proposition 8.3.2 (A vector is determined by its pairings).** If $v_1,v_2\in V$ satisfy

$$
(v_1,w)=(v_2,w)\qquad\text{for every }w\in V,
$$

then $v_1=v_2$.

:::

:::div{class="proof"}

*Proof.* Linearity in the first argument gives $(v_1-v_2,w)=0$ for every $w\in V$. By [Proposition 8.3.1](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#thm:linear-algebra-i:inner-product-nondegeneracy), $v_1-v_2=0$, hence $v_1=v_2$. ◻

:::

:::div{id="thm:linear-algebra-i:maps-determined-by-pairings" class="result corollary"}

**Corollary 8.3.3 (Maps determined by their pairings).** Let $W$ be a real inner-product space, and let $L_1,L_2:V\to W$ be maps. If

$$
(L_1(v),w)=(L_2(v),w)\qquad
    \text{for every }v\in V\text{ and }w\in W,
$$

then $L_1=L_2$.

:::

::::div{class="pending-review"}

:::div{class="proof"}

*Proof.* Fix an arbitrary $v\in V$. The hypothesis says that the two vectors $L_1(v),L_2(v)\in W$ have equal inner products with every $w\in W$. By [Proposition 8.3.2](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#thm:linear-algebra-i:inner-product-determines-vector), they are equal. This holds for every input $v$, so the maps agree everywhere and $L_1=L_2$. ◻

:::

::::

Such comparisons are useful in the calculus of variations, where an identity can be tested by pairing with arbitrary vectors or functions.

### Nondegeneracy and positivity {id="nondegeneracy-and-positivity"}

In the proof of [Proposition 8.3.1](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#thm:linear-algebra-i:inner-product-nondegeneracy) we used positivity to deduce nondegeneracy. Can a pairing distinguish every vector from zero even if it fails the positivity test? Compare the two pairings below. Only the second argument changes.

::statement{key="review:complex-bilinear-pairing"}

::statement{key="review:hermitian-positivity"}

## 8.4 Norms and angles {id="sec:linear-algebra-i:inner-product-norms-and-angles"}

:::div{id="web:sections/linear-algebra-i/08-inner-products-and-norms/04-norms-and-angles:88" class="result definition"}

**Definition 8.4.1 (Induced norm).** The norm induced by a real inner product is the nonnegative number

$$
\lVert v\rVert=\sqrt{(v,v)}.
$$

:::

For the ordinary dot product on $\mathbb{R}^n$, this is the Euclidean magnitude. Squaring the norm and using positive definiteness gives

$$
\lVert v\rVert^2=(v,v),\qquad
  \lVert v\rVert=0\quad\Longleftrightarrow\quad v=0.
$$

The axioms for a norm specified independently of an inner product appear in [Definition 9.1.1](/notes/linear-algebra/linear-algebra-i/orthogonal-projections-adjoints-and-isometries/#thm:linear-algebra-i:normed-vector-space).

:::div{id="thm:linear-algebra-i:cauchy-schwarz" class="result theorem"}

**Theorem 8.4.2 (Cauchy–Schwarz inequality).** For any $v,w$ in a real inner-product space,

$$
\lvert(v,w)\rvert\le\lVert v\rVert\lVert w\rVert.
$$

Equality holds if and only if the pair $v,w$ is linearly dependent, including the cases in which either vector is zero.

:::

::::div{class="pending-review"}

:::div{class="proof"}

*Proof.* The minimization argument in [Exercise 8.4.3](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#ex:ps07:minimization-and-cauchy-schwarz), proved in its solution on [the linked page](/notes/linear-algebra/appendices/exercise-solutions/#sol:ps07:minimization-and-cauchy-schwarz), uses only the inner-product axioms and establishes

$$
(v,w)^2\leq(v,v)(w,w)
$$

for all $v,w\in V$. It also proves that equality holds exactly when $v=sw$ or $w=sv$ for some real scalar $s$.

By the definition of the induced norm,

$$
\lvert(v,w)\rvert^2=(v,w)^2,
    \qquad
    \bigl(\lVert v\rVert\lVert w\rVert\bigr)^2=(v,v)(w,w).
$$

Both $\lvert(v,w)\rvert$ and $\lVert v\rVert\lVert w\rVert$ are nonnegative. Taking nonnegative square roots therefore gives the stated inequality and preserves equality.

To identify the equality condition, suppose the pair is dependent. Choose real $a,b$, not both zero, with $av+bw=0$. If $a\ne0$, then $v=-(b/a)w$. If $a=0$, then $b\ne0$ and $w=0=0v$. Conversely, $v=sw$ gives the nontrivial relation $v-sw=0$, and $w=sv$ gives $w-sv=0$. Thus the scalar-multiple alternatives are equivalent to linear dependence, including the zero-vector cases. This proves the full equality characterization. ◻

:::

::::

The same norm $\lVert v\rVert=\sqrt{(v,v)}$ makes sense for a Hermitian inner product because $(v,v)$ is real and nonnegative. The Cauchy–Schwarz inequality holds here too, with $\lvert(v,w)\rvert$ the complex modulus. Equality requires $v=cw$ or $w=cv$ for some $c\in\mathbb{C}$. In both fields the induced norm satisfies the triangle inequality

$$
\lVert v+w\rVert\le\lVert v\rVert+\lVert w\rVert.
$$

### A minimization problem {id="a-minimization-problem"}

Minimizing a squared norm leads to the Cauchy–Schwarz inequality in [Exercise 8.4.3](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#ex:ps07:minimization-and-cauchy-schwarz). In this exercise, single bars denote the induced norm.

::statement{key="ps07:minimization-and-cauchy-schwarz"}

### Angles {id="angles"}

For nonzero $v,w$ in a real inner-product space, the angle $\theta\in[0,\pi]$ is described by

$$
(v,w)=\lVert v\rVert\lVert w\rVert\cos\theta,
  \qquad
  \cos\theta=\frac{(v,w)}{\lVert v\rVert\lVert w\rVert}.
$$

The Cauchy–Schwarz inequality puts the displayed quotient in $[-1,1]$, so it determines an angle in $[0,\pi]$. This relation gives a notion of angle using the inner product, including when the vectors are functions or matrices. In the ordinary real plane, it has the geometric meaning shown in [Figure 8.1](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#fig:linear-algebra-i:inner-product-angle).

:::::div{class="margin-figure"}

::::figure{id="fig:linear-algebra-i:inner-product-angle"}

[![A real-plane schematic with the ordinary dot product. The vectors have lengths \\lVert v\\rVert, \\lVert w\\rVert, and angle \\theta.](/notes/linear-algebra/figures/inner-product-angle.svg){.tikz-diagram}](/notes/linear-algebra/figures/inner-product-angle.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.1. A real-plane schematic with the ordinary dot product. The vectors have lengths $\lVert v\rVert$, $\lVert w\rVert$, and angle $\theta$.

:::

::::

:::::

## 8.5 Orthogonality and coordinate inner products {id="sec:linear-algebra-i:orthogonality-and-coordinate-products"}

:::div{id="web:sections/linear-algebra-i/08-inner-products-and-norms/05-orthogonality-and-coordinate-products:122" class="result definition"}

**Definition 8.5.1 (Orthogonality and orthonormality).** Vectors $v,w$ are orthogonal if $(v,w)=0$.:span[]{id="index:orthogonality:1"} A family $\{v_j\}$ is mutually orthogonal if

$$
(v_i,v_j)=0\qquad\text{whenever }i\ne j.
$$

It is orthonormal if it is mutually orthogonal and $(v_j,v_j)=1$ for every $j$.:span[]{id="index:orthonormality:1"}

:::

The Pythagorean identity can be expressed using only the properties of an inner product. In [Figure 8.2](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#fig:linear-algebra-i:vector-triangles), the vector joining the tips of $v$ and $w$ is $w-v$. When $v$ and $w$ are orthogonal, this vector is the hypotenuse of a right triangle.

:::::div{class="margin-figure"}

::::figure{id="fig:linear-algebra-i:vector-triangles"}

[![The side w-v runs from the tip of v to the tip of w. The left triangle has a right angle at their common origin.](/notes/linear-algebra/figures/vector-triangles.svg){.tikz-diagram}](/notes/linear-algebra/figures/vector-triangles.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 8.2. The side $w-v$ runs from the tip of $v$ to the tip of $w$. The left triangle has a right angle at their common origin.

:::

::::

:::::

::statement{key="lec08:pythagorean-theorem"}

### An inner product chosen from a basis {id="an-inner-product-chosen-from-a-basis"}

How can we give a real vector space $V$ an inner product if none has been specified? Fix an ordered basis $E=[e_1,\ldots,e_n]$ of $V$. For $v=Ea$ and $w=Eb$, define

$$
(v,w)_E=a\cdot b=\sum_{j=1}^n a^jb^j.
$$

This makes $E$ an orthonormal basis:span[]{id="index:orthonormal-basis:1"} for the chosen inner product because

$$
(e_i,e_j)_E=\delta_{ij}.
$$

Here $\delta_{ij}$ is the *Kronecker delta*,:span[]{id="index:kronecker-delta:1"} defined by

$$
\delta_{ij}=
  \begin{cases}
    1&\text{if }i=j,\\
    0&\text{if }i\ne j.
  \end{cases}
$$

The diagonal values $(e_i,e_i)_E=1$ say that the basis vectors have unit norm, while the off-diagonal values $(e_i,e_j)_E=0$ say that distinct basis vectors are orthogonal. Thus the single formula $(e_i,e_j)_E=\delta_{ij}$ records both parts of orthonormality. The matrix of these pairings is the identity matrix $I_n$, with the same $0$–$1$ pattern denoted by $\delta^i_j$ in [§ 7.2](/notes/linear-algebra/linear-algebra-i/eigenvalues-and-diagonalization/#sec:linear-algebra-i:characteristic-polynomials-and-similarity).

[^30]

:::notes{id="footnotes-28"}

[^30]: Leopold Kronecker’s paper on bilinear forms was read to the Berlin Academy on 15 October 1866. He describes discussions with Weierstrass about theta functions as the motivation for his algebraic investigation. In the paper, the delta expresses that a linear substitution followed by its inverse gives the identity. The same identity pattern appears here in orthonormal coordinates. ([Kronecker \[1866\] 1895, 145, 150](/notes/linear-algebra/references/#ref-Kronecker1895BilinearForms))

:::

Bilinearity makes the role of the delta explicit. For $v=Ea$ and $w=Eb$,

$$
\begin{aligned}
    (v,w)_E
      &=\sum_{i=1}^n\sum_{j=1}^n a^ib^j(e_i,e_j)_E\\
      &=\sum_{i=1}^n\sum_{j=1}^n a^ib^j\delta_{ij}\\
      &=\sum_{i=1}^n a^ib^i.
  \end{aligned}
$$

Only terms with equal indices survive. To extract the $i$th coordinate of $v$, pair it with $e_i$ to obtain

$$
(v,e_i)_E=\sum_{j=1}^n a^j\delta_{ji}=a^i.
$$

Conversely, prescribing $(e_i,e_j)=\delta_{ij}$ determines the inner product by bilinearity. Choosing a basis therefore provides a way to equip the vector space with an inner product.
