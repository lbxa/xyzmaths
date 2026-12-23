:::div{class="proof"}

*Solution.* First let $A$ and $B$ be symmetric matrices of the same size. :span[Transposing the product reverses the order, so]{class="pending-review"}

$$
(AB)^T=B^TA^T=BA.
$$

:span[If the factors commute, this equals $AB$, so $AB$ is symmetric. Conversely, symmetry gives $AB=(AB)^T=BA$.]{class="pending-review"}

To find a pair that fails this test, take

$$
A=\begin{bmatrix}1&0\\0&2\end{bmatrix},\qquad
    B=\begin{bmatrix}a&b\\b&d\end{bmatrix}.
$$

Multiplying on the left by $A$ doubles the second row, giving

$$
AB=\begin{bmatrix}a&b\\2b&2d\end{bmatrix}.
$$

Setting $b=1$ makes the off-diagonal entries unequal for any $a,d\in\mathbb{R}$. For instance, we can choose

$$
A=\begin{bmatrix}1&0\\0&2\end{bmatrix},\qquad
    B=\begin{bmatrix}4&1\\1&3\end{bmatrix}.
$$

Both matrices are symmetric, but $AB\ne(AB)^T=BA$. ◻

:::
