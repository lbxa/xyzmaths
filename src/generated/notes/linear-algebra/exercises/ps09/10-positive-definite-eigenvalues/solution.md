::::div{class="proof"}

*Solution.* Since $L$ is self-adjoint and $V$ is finite-dimensional, the spectral theorem gives an orthonormal basis $(e_1,\ldots,e_n)$ with $L(e_j)=\lambda_j e_j$ and $\lambda_j\in\mathbb{R}$.

Suppose first that $L$ is positive definite. Taking $v=e_j$, we obtain

$$
0<(L(e_j),e_j)=(\lambda_j e_j,e_j)
      =\lambda_j(e_j,e_j)=\lambda_j.
$$

Thus every eigenvalue is positive.

Conversely, suppose that each $\lambda_j>0$. Write $v=\sum_{j=1}^n a^j e_j$.

:::div{class="pending-review"}

Applying $L$ to each term gives $L(v)=\sum_{j=1}^n \lambda_j a^j e_j$. Since the basis is orthonormal, the terms with different indices vanish and

$$
\begin{aligned}
        (L(v),v)
          &=\sum_{j=1}^n\sum_{k=1}^n
             \lambda_j a^j\overline{a^k}(e_j,e_k)\\
          &=\sum_{j=1}^n\lambda_j\lvert a^j\rvert^2.
      \end{aligned}
$$

Every term is nonnegative. If $v\ne0$, at least one $a^j\ne0$, so its term is strictly positive. The sum vanishes exactly when $v=0$.

:::

Therefore $L$ is positive definite. ◻

::::
