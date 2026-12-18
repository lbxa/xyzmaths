::::div{class="proof"}

*Solution.* True. Write $T=L_2\circ L_1$. Using the adjoint criterion for orthogonal maps, we want to show that $T^*\circ T=I_V$.

:::div{class="pending-review"}

Since $L_1^*\circ L_1=L_2^*\circ L_2=I_V$, reversing the order when taking the adjoint gives

$$
\begin{aligned}
        T^*\circ T
          &=L_1^*\circ L_2^*\circ L_2\circ L_1\\
          &=L_1^*\circ I_V\circ L_1\\
          &=I_V.
      \end{aligned}
$$

This calculation applies whenever the adjoints exist, in particular in finite dimensions. We can also verify the claim directly in any real inner-product space. For $v,w\in V$, first use orthogonality of $L_2$ and then of $L_1$ to get

$$
(T(v),T(w))=(L_1(v),L_1(w))=(v,w).
$$

:::

Thus $L_2\circ L_1$ is orthogonal. ◻

::::
