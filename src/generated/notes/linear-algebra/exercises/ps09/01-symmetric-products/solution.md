:::div{class="proof"}

*Solution.* First let $A$ and $B$ be symmetric matrices of the same size. Suppose $AB=BA$. Transposing both sides and using $A^T=A$ and $B^T=B$, we obtain

$$
(AB)^T=(BA)^T=A^TB^T=AB.
$$

Thus $AB$ is symmetric. Conversely, if $AB$ is symmetric, then

$$
AB=(AB)^T=B^TA^T=BA.
$$

The product is therefore symmetric exactly when the factors commute.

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
