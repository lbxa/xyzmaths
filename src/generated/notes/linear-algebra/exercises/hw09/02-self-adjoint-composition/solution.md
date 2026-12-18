::::::div{class="proof"}

*Solution.* False. Take $V=\mathbb{R}^2$ with its usual inner product and use the matrices from [Exercise 6.4.4](/notes/linear-algebra/linear-algebra-i/determinants-of-linear-maps/#ex:hw09:symmetric-products).

:::div{class="pending-review"}

To obtain $AB$ in the order $L_2\circ L_1$, let $L_1(v)=Bv$ and $L_2(v)=Av$, where

$$
A=\begin{bmatrix}1&0\\0&2\end{bmatrix},\qquad
      B=\begin{bmatrix}4&1\\1&3\end{bmatrix}.
$$

Both maps are self-adjoint since $A$ and $B$ are symmetric in the standard orthonormal basis. The matrices of the composite and its adjoint are respectively

$$
AB=\begin{bmatrix}4&1\\2&6\end{bmatrix},\qquad
      (AB)^T=BA=\begin{bmatrix}4&2\\1&6\end{bmatrix}.
$$

The off-diagonal entries differ.

:::

The first columns tell us where the two products send $e_1=(1,0)^T$, as shown in [Figure C.5](/notes/linear-algebra/appendices/exercise-solutions/#fig:hw09:first-column-products).

:::::div{class="margin-figure"}

::::figure{id="fig:hw09:first-column-products"}

[![Since Ae\_1=e\_1, BAe\_1=Be\_1=(4,1)^T. Applying A last doubles the second coordinate, so ABe\_1=(4,2)^T.](/notes/linear-algebra/figures/first-column-products.svg){.tikz-diagram}](/notes/linear-algebra/figures/first-column-products.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.5. Since $Ae_1=e_1$, $BAe_1=Be_1=(4,1)^T$. Applying $A$ last doubles the second coordinate, so $ABe_1=(4,2)^T$.

:::

::::

:::::

Thus $L_2\circ L_1\ne (L_2\circ L_1)^*$. ◻

::::::
