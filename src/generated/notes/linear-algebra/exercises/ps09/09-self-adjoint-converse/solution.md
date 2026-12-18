::::div{class="proof"}

*Solution.* Let $(e_1,\ldots,e_n)$ be an orthonormal basis of eigenvectors with $L(e_j)=\lambda_j e_j$ and $\lambda_j\in\mathbb{R}$. Choose any $v,w\in V$ and write

$$
v=\sum_{j=1}^n a^j e_j,\qquad w=\sum_{k=1}^n b^k e_k.
$$

We want to show that $(L(v),w)=(v,L(w))$.

:::div{class="pending-review"}

Since $(e_j,e_k)=\delta_{jk}$, expanding the left side gives

$$
\begin{aligned}
        (L(v),w)
          &=\sum_{j=1}^n\sum_{k=1}^n
            \lambda_j a^j\overline{b^k}(e_j,e_k)\\
          &=\sum_{j=1}^n \lambda_j a^j\overline{b^j}.
      \end{aligned}
$$

On the right the eigenvalue occurs in the second argument, so it is conjugated along with the coefficient. Thus

$$
(v,L(w))=\sum_{j=1}^n a^j\overline{\lambda_j b^j}
              =\sum_{j=1}^n \lambda_j a^j\overline{b^j},
$$

where the last equality uses $\overline{\lambda_j}=\lambda_j$. Over $\mathbb{R}$ the conjugates have no effect.

:::

The two inner products agree for every $v,w\in V$. Hence $L$ is self-adjoint. ◻

::::
