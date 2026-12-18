::::div{class="proof"}

*Solution.* We want to show that $L\circ F=F\circ L=I_V$. For each basis vector $e_j$, we have $L(e_j)=\lambda_j e_j$ and $F(e_j)=\lambda_j^{-1}e_j$.

:::div{class="pending-review"}

Since $\lambda_j\ne0$, linearity gives

$$
\begin{aligned}
        (L\circ F)(e_j)&=\lambda_j^{-1}L(e_j)
             =\lambda_j^{-1}\lambda_j e_j=e_j,\\
        (F\circ L)(e_j)&=\lambda_j F(e_j)
             =\lambda_j\lambda_j^{-1}e_j=e_j.
      \end{aligned}
$$

Every $v\in V$ is a linear combination of the $e_j$. Both composites fix each $e_j$, so by linearity they fix $v$.

:::

Therefore $L\circ F=F\circ L=I_V$, and $F=L^{-1}$. ◻

::::
