::::::div{class="proof"}

*Solution.* Write the columns of $M$ as $v_1,\ldots,v_n$. Transposing turns each column into the corresponding row, so

$$
M=\begin{bmatrix}
      \vert&\vert&&\vert\\
      v_1&v_2&\cdots&v_n\\
      \vert&\vert&&\vert
    \end{bmatrix},\qquad
    M^T=\begin{bmatrix}
      -&v_1^T&-\\
      -&v_2^T&-\\
      &\vdots&\\
      -&v_n^T&-
    \end{bmatrix}.
$$

Suppose $M$ is orthogonal. Multiplying rows by columns gives

$$
M^TM=
    \begin{bmatrix}
      v_1^Tv_1&v_1^Tv_2&\cdots&v_1^Tv_n\\
      v_2^Tv_1&v_2^Tv_2&\cdots&v_2^Tv_n\\
      \vdots&\vdots&\ddots&\vdots\\
      v_n^Tv_1&v_n^Tv_2&\cdots&v_n^Tv_n
    \end{bmatrix}=I_n.
$$

We only need to look at the $i,j$ entry. It says that

$$
(M^TM)_{ij}=v_i^Tv_j=(v_i,v_j)=\delta_{ij}
       =\begin{cases}1&\text{if }i=j,\\0&\text{if }i\ne j.\end{cases}
$$

Thus the columns are pairwise orthogonal. :span[The diagonal entries give $\lVert v_i\rVert^2=1$, so the columns are also unit vectors.]{class="pending-review"} For $i\ne j$, [Figure C.6](/notes/linear-algebra/appendices/exercise-solutions/#fig:review:orthonormal-column-pair) shows these two facts in the plane spanned by $v_i$ and $v_j$.

:::::div{class="margin-figure"}

::::figure{id="fig:review:orthonormal-column-pair"}

[![The two diagonal entries v\_i^Tv\_i=v\_j^Tv\_j=1 put both tips on the unit circle. The off-diagonal entry v\_i^Tv\_j=0 gives the right angle.](/notes/linear-algebra/figures/orthonormal-column-pair.svg){.tikz-diagram}](/notes/linear-algebra/figures/orthonormal-column-pair.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.6. The two diagonal entries $v_i^Tv_i=v_j^Tv_j=1$ put both tips on the unit circle. The off-diagonal entry $v_i^Tv_j=0$ gives the right angle.

:::

::::

:::::

Being nonzero and mutually orthogonal, they are linearly independent. We have $n$ such vectors in an $n$-dimensional space, so they form an orthonormal basis of $\mathbb{R}^n$.

Conversely, suppose the columns form an orthonormal basis. For every $i,j$ we then have

$$
(M^TM)_{ij}=v_i^Tv_j=\delta_{ij}.
$$

These are precisely the entries of $I_n$, so $M^TM=I_n$. ◻

::::::
