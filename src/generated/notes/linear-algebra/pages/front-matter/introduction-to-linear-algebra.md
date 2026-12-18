---
title: "Introduction"
group: "Front matter"
order: 6
page: "15"
outline: [{"id": "two-arrows-determine-a-linear-map", "title": "Two arrows determine a linear map", "level": 2}, {"id": "what-the-camera-cannot-see", "title": "What the camera cannot see", "level": 2}, {"id": "the-missing-constant", "title": "The missing constant", "level": 2}, {"id": "what-makes-a-matrix-nice", "title": "What makes a matrix nice?", "level": 2}, {"id": "why-does-linearity-reach-so-far", "title": "Why does linearity reach so far?", "level": 2}, {"id": "what-if-the-rule-is-nonlinear", "title": "What if the rule is nonlinear?", "level": 2}]
---

# Introduction {id="ch:introduction-to-linear-algebra" class="unnumbered"}

When is one measurement worth more than two?

Suppose we want to train a neural network to count the white pixels in a black-and-white photograph. Our camera has just three pixels. Write $1$ for white and $0$ for black. For a photograph $(x,y,z)$, the camera sends the network two numbers,

$$
M(x,y,z)=(x+z,y+z).
$$

A photograph and its negative differ at every pixel. Our camera can miss every one of those changes, since

$$
M(0,0,1)=(1,1)=M(1,1,0).
$$

The network must answer one in the first case and two in the second. It gets the same input both times. Before training even begins, we know it cannot always be right.[^1]

:::notes{id="footnotes"}

[^1]: Training might tell us which of the two photographs is more likely. The readings cannot tell us which one the camera saw.

:::

A *single* reading, $x+y+z$, would have solved the problem. It discards the positions of the white pixels. For counting, their positions are exactly what we can afford to forget.

Statistical mechanics gives us a similar choice. In the Ising model of a magnet each spin points up ($+1$) or down ($-1$). The average gives the magnetization per spin.[^2] Exchanging two spins leaves the average unchanged. It can change the energy, which depends on how many neighbouring pairs agree.

:::notes{id="footnotes-2"}

[^2]: Both rows have zero magnetization,
    
    $$
    \begin{gathered}
          \uparrow\ \uparrow\ \downarrow\ \downarrow\\
          \uparrow\ \downarrow\ \uparrow\ \downarrow
        \end{gathered}
    $$
    
    but only the first has neighbours that point the same way.

:::

How do we find *all* the changes a measurement misses? With sums and averages we can subtract before or after we measure. For two photographs $p$ and $q$, the camera’s formula gives[^3]

$$
M(p-q)=M(p)-M(q).
$$

Two photographs give the same readings precisely when their difference gives zero.

:::notes{id="footnotes-3"}

[^3]: The entries of $p-q$ can be negative. A white pixel turning black contributes $0-1=-1$.

:::

This is our first use of *linearity*. The same principle tells us how a quantum state evolves and helps us train a neural network. We can see it at work by following just two arrows in the plane.

## Two arrows determine a linear map {id="two-arrows-determine-a-linear-map" class="unnumbered"}

Let $e_1=(1,0)$ point right and $e_2=(0,1)$ point up. The *linear combination* $xe_1+ye_2$ takes us from the origin to $(x,y)$. These combinations fill the plane, so we say that the arrows *span* it. They form a *basis* because every point has exactly one such description.

For a *linear transformation*, or *linear map*, we can combine the arrows first and then transform the result, or transform each arrow and combine the results with the same coefficients. In particular, for all real $x,y$ a linear map $L$ satisfies

$$
L(xe_1+ye_2)=xL(e_1)+yL(e_2).
$$

Once we know $L(e_1)$ and $L(e_2)$, this formula tells us where every point goes.[^4]

:::notes{id="footnotes-4"}

[^4]: If both arrows stay put, then $L(x,y)=(x,y)$ for every point. The two arrows are the columns of the identity matrix $\left[\begin{smallmatrix}1&0\\0&1\end{smallmatrix}\right]$.

:::

Suppose the rightward step stays put while the upward step becomes a diagonal step to $(1,1)$. This gives the *shear*[^5]

$$
S(x,y)=x(1,0)+y(1,1)=(x+y,y).
$$

Follow the dots in [Figure 1](/notes/linear-algebra/front-matter/introduction-to-linear-algebra/#fig:introduction:diagonal-grid-steps). Each step along the diagonal goes one unit right and one up. The shear turns each step into $(2,1)$.

:::notes{id="footnotes-5"}

[^5]: What if we first rotate the plane a quarter turn counterclockwise? The product $SR$ applies the rotation $R$ and then the shear $S$. [Figure 3.6](/notes/linear-algebra/linear-algebra-i/linear-equations-and-maps/#fig:linear-algebra-i:rotation-shear-grid) follows the arrows through both steps.

:::

::::figure{id="fig:introduction:diagonal-grid-steps"}

[![Both maps fix the origin and keep each family of grid lines parallel. In the last grid the unequal spacing bends the diagonal.](/notes/linear-algebra/figures/diagonal-grid-steps.svg){.tikz-diagram}](/notes/linear-algebra/figures/diagonal-grid-steps.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 1. Both maps fix the origin and keep each family of grid lines parallel. In the last grid the unequal spacing bends the diagonal.

:::

::::

In the last grid the same step $v$ gives different displacements. This rules out linearity, since a linear map gives $L(p+v)-L(p)=L(v)$ at every starting point $p$.

The images of the two arrows form the columns of the shear matrix. Multiplication combines them with coefficients $x$ and $y$, giving

$$
\begin{bmatrix}1&1\\0&1\end{bmatrix}
  \begin{bmatrix}x\\y\end{bmatrix}
  =x\begin{bmatrix}1\\0\end{bmatrix}
   +y\begin{bmatrix}1\\1\end{bmatrix}
  =\begin{bmatrix}x+y\\y\end{bmatrix}.
$$

The shear leaves $y$ unchanged. Subtracting it from $x+y$ recovers $x$.[^6] What prevents us from working backwards with the camera?

:::notes{id="footnotes-6"}

[^6]: Column order matters. Interchanging the two columns gives $\left[\begin{smallmatrix}1&1\\1&0\end{smallmatrix}\right]$, which sends $(x,y)$ to $(x+y,x)$. Now we can read off $x$ directly.

:::

## What the camera cannot see {id="what-the-camera-cannot-see" class="unnumbered"}

Light up one pixel at a time. The three pairs of readings give us the columns of the camera’s matrix, just as the two arrows gave us the columns of the shear. For any real $x,y,z$ the readings are

$$
M(x,y,z)=
  \begin{bmatrix}1&0&1\\0&1&1\end{bmatrix}
  \begin{bmatrix}x\\y\\z\end{bmatrix}
  =\begin{bmatrix}x+z\\y+z\end{bmatrix}.
$$

The third column is the sum of the first two. That is why lighting the third pixel has exactly the same effect as lighting the first two together.

We can find every such ambiguity at once. Let the entries range over all real numbers so that we can add, subtract and scale freely. If we subtract $t$ from $z$, we must add $t$ to both $x$ and $y$ to keep the readings unchanged. Thus the changes the camera misses are precisely

$$
(t,t,-t)=t(1,1,-1),\qquad t\in\mathbb{R}.
$$

They give zero in both readings. The set of inputs that a linear map sends to zero is called its *kernel*.

We can recover a quantity from the readings alone only if it stays fixed under every change the camera misses. The sum $x+y+z$ changes by $t+t-t=t$. Taking $t=1$ carries our first photograph to its negative and changes the count by one.

Which pairs of readings can the map on real triples produce?[^7] Every pair $(u,v)$ occurs, since we can take $(x,y,z)=(u,v,0)$. The set of possible outputs, called the *image*, is the whole plane.[^8] No pair determines a unique real triple.

:::notes{id="footnotes-7"}

[^7]: A map is *surjective* if it reaches every point of its target and *injective* if distinct inputs give distinct outputs. A map with both properties is *bijective*.

[^8]: The first two columns already span the plane. The map has rank $2$, the dimension of its image. This is full rank for a two-row matrix with three columns. [Example 4.3.2](/notes/linear-algebra/linear-algebra-i/kernel-image-and-rank/#ex:linear-algebra-i:full-rank-dependent-columns) returns to these columns.

:::

## The missing constant {id="the-missing-constant" class="unnumbered"}

Suppose we know the derivative of a polynomial at every point. We still cannot recover its constant term. What does this familiar fact from calculus have to do with our photographs?

The rule $(ap+bq)'=ap'+bq'$ for polynomials $p,q$ and real numbers $a,b$ says exactly that differentiation is linear. Its kernel consists of the constant polynomials.[^9]

:::notes{id="footnotes-8"}

[^9]: In [§ 4.4](/notes/linear-algebra/linear-algebra-i/kernel-image-and-rank/#sec:linear-algebra-i:differentiation), knowing the derivatives of the individual powers of $x$ plays the same role as knowing where the two basis arrows go.

:::

Let $L$ be either map. Given one input $v$, how do we find *all* the inputs with the same output? Adding any element of the kernel to $v$ leaves $L(v)$ unchanged. Conversely, if $L(w)=L(v)$, then

$$
L(w-v)=L(w)-L(v)=0.
$$

So every such $w$ differs from $v$ by an element of the kernel. For the camera we can add any multiple of $(1,1,-1)$. For the polynomial we can add any constant.

## What makes a matrix nice? {id="what-makes-a-matrix-nice" class="unnumbered"}

Can we predict the result of applying a matrix a hundred times? The camera returns two numbers and needs three to start again. The shear’s matrix is *square*. It has as many rows as columns, so its output can serve as its next input.[^10]

:::notes{id="footnotes-9"}

[^10]: At the base, *rectangular* means any $m$-by-$n$ matrix. We allow $m=n$.

:::

As we climb the pyramid of real matrices in [Figure 2](/notes/linear-algebra/front-matter/introduction-to-linear-algebra/#fig:introduction:matrix-hierarchy), it gets easier to do the calculation one coordinate at a time.

::::figure{id="fig:introduction:matrix-hierarchy"}

[![Every class contains the one above it. Each matrix appears in the highest layer it reaches.](/notes/linear-algebra/figures/matrix-hierarchy.svg){.tikz-diagram}](/notes/linear-algebra/figures/matrix-hierarchy.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure 2. Every class contains the one above it. Each matrix appears in the highest layer it reaches.

:::

::::

The shear $S$ adds $y$ to $x$ and leaves $y$ alone. Each application adds the same amount, so after a hundred steps we have[^11]

$$
S^{100}(x,y)=(x+100y,y).
$$

For the shear we spotted a shortcut by inspection. We would like one that works for a whole class of matrices. Suppose we could find a basis in which the matrix just scales each coordinate. Then we could raise each scale factor to the hundredth power. A matrix that admits such a basis is *diagonalizable*.

:::notes{id="footnotes-10"}

[^11]: The superscript in $S^{100}$ counts how many times we apply $S$.

:::

Why does the shear stop at the square layer? It fixes every horizontal arrow. For any other arrow we have $y\ne 0$. If $(x+y,y)=c(x,y)$, the second coordinate forces $c=1$. The first would then give $x+y=x$, which is impossible. All the arrows that work lie on one line. They cannot span the plane.

Move up one layer and call the matrix there $A$. It fixes $u=(1,0)$ and triples $v=(1,1)$, since

$$
\begin{bmatrix}1&2\\0&3\end{bmatrix}
  \begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}1\\0\end{bmatrix},
  \qquad
  \begin{bmatrix}1&2\\0&3\end{bmatrix}
  \begin{bmatrix}1\\1\end{bmatrix}=3\begin{bmatrix}1\\1\end{bmatrix}.
$$

These two arrows form a basis. Repeating the same two scalings gives[^12]

$$
A^{100}(au+bv)=au+3^{100}bv.
$$

The next two examples have exactly the same scale factors. What changes is the geometry of the basis.

:::notes{id="footnotes-11"}

[^12]: The arrows $u$ and $v$ are *eigenvectors*. Their scale factors $1$ and $3$ are the corresponding *eigenvalues*. [§ 7.5](/notes/linear-algebra/linear-algebra-i/eigenvalues-and-diagonalization/#sec:linear-algebra-i:diagonalization) develops this change of basis.

:::

The next matrix $B$ is *symmetric*. Its entries match across the main diagonal. Along the two diagonals of the grid we find

$$
B(1,-1)=(1,-1),\qquad B(1,1)=3(1,1).
$$

The arrows for $A$ meet at $45^\circ$. Those for $B$ meet at $90^\circ$. Divide each arrow for $B$ by its length, $\sqrt{2}$, and we have two perpendicular unit vectors. They still have scale factors $1$ and $3$. The real spectral theorem guarantees an *orthonormal* basis of eigenvectors for every real symmetric matrix.[^13]

:::notes{id="footnotes-12"}

[^13]: Choosing perpendicular unit vectors lets us measure lengths and angles in the new coordinates just as we did in the old ones. See [Theorem 11.4.1](/notes/linear-algebra/linear-algebra-i/real-spectral-theorem/#thm:linear-algebra-i:real-spectral-theorem).

:::

In a *diagonal* square matrix all entries off the main diagonal vanish. The standard axes already do the job. Our example sends $(x,y)$ to $(x,3y)$, so its hundredth power sends $(x,y)$ to $(x,3^{100}y)$.

At the top, the *identity* fixes every vector. Every basis works, and a hundred applications leave us where we started.

## Why does linearity reach so far? {id="why-does-linearity-reach-so-far" class="unnumbered"}

We chose what our camera would add up. Sometimes the rule for combining inputs comes from a law of physics.

Consider a single bit of quantum information, a *qubit*. Its two standard basis states $u$ and $v$ play the part of our two arrows. A qubit can be in a *superposition* $au+bv$, where the coefficients are now complex numbers with $\lvert a\rvert^2+\lvert b\rvert^2=1$. An ideal quantum gate $U$ acts on this state by the rule

$$
U(au+bv)=aU(u)+bU(v).
$$

As with the shear, knowing where two vectors go tells us what happens to every combination of them.

Could two different states give the same output, as our two photographs did? An ideal gate preserves the length of every vector, including the difference between two states.[^14] Its kernel contains only zero, so distinct inputs stay distinct. In fact, another gate can undo the first.

:::notes{id="footnotes-13"}

[^14]: An ideal gate takes an orthonormal basis to another orthonormal basis. Such a transformation is called *unitary*. In [§ 10.5](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#sec:linear-algebra-i:unitary-maps) we find its inverse.

:::

## What if the rule is nonlinear? {id="what-if-the-rule-is-nonlinear" class="unnumbered"}

Training a neural network is a problem in optimization. How should we adjust millions of weights to reduce an error that depends nonlinearly on them?[^15]

:::notes{id="footnotes-14"}

[^15]: Part I ends with an optimization problem we can solve exactly. If $L(v)=b$ has no solution, which point in the image of $L$ comes closest to $b$? See [§ 12.4](/notes/linear-algebra/linear-algebra-i/singular-value-decomposition/#sec:linear-algebra-i:least-squares).

:::

Write $w$ for the current list of weights and $F(w)$ for the error. Suppose $F$ is differentiable at $w$. For a small change $h$ in the weights, the derivative gives the approximation

$$
F(w+h)-F(w)\approx DF(w)h.
$$

For fixed $w$, the derivative $DF(w)$ is a linear map of $h$. To estimate the effect of changing all the weights at once, we add the contributions of the individual changes.[^16] If $DF(w)h<0$, a sufficiently small step in the direction $h$ reduces the error. If $h$ lies in the kernel, the first-order change vanishes, though the error itself may still change.

:::notes{id="footnotes-15"}

[^16]: Compare the last grid in [Figure 1](/notes/linear-algebra/front-matter/introduction-to-linear-algebra/#fig:introduction:diagonal-grid-steps). The effect of a step depends on where it starts. As $w$ changes, so can $DF(w)$.

:::

Linear algebra has entered our learning problem twice. A local approximation helps us adjust the weights. The kernel of $M$ tells us exactly why no adjustment can separate our two photographs.

How did a calculation about two arrows take us so far? We could add and scale the arrows. We can do the same with polynomials, matrices and lists of weights. To prove a result once and use it in all these settings, we begin by writing down the laws those operations share. They are the axioms of a *vector space*.
