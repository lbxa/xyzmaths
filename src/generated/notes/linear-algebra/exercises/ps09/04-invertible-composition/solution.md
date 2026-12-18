:::div{class="proof"}

*Solution.* Since $V$ is finite-dimensional, we can represent $A$ and $B$ by matrices $M$ and $N$ in the same basis. The matrix of $A\circ B$ is $MN$. By multiplicativity of the determinant and the determinant criterion for invertibility,

$$
\begin{aligned}
      A\circ B\text{ is invertible}
        &\iff \det(MN)\ne0\\
        &\iff \det(M)\det(N)\ne0\\
        &\iff \det(M)\ne0\text{ and }\det(N)\ne0\\
        &\iff A\text{ and }B\text{ are invertible}.
    \end{aligned}
$$

 ◻

:::
