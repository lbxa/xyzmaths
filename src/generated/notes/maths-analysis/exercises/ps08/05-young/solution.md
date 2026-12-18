:::div{class="proof"}

*Solution.* The weights $1/p_j$ lie in $(0,1)$ and sum to $1$. Each point $p_j\ln x_j$ is defined because $x_j>0$. Since the second derivative of $e^s$ is $e^s>0$ on $\mathbb{R}$, [Exercise 6.4.5](/notes/maths-analysis/analysis-i/differentiation-and-applications/#ex:ps08:jensen) applies to these weights and points. It gives

$$
\begin{aligned}
      \prod_{j=1}^{n}x_j
        &=\exp\left(\sum_{j=1}^{n}\frac1{p_j}p_j\ln x_j\right)\\
        &\le\sum_{j=1}^{n}\frac1{p_j}\exp(p_j\ln x_j)
          =\sum_{j=1}^{n}\frac{x_j^{p_j}}{p_j}.
    \end{aligned}
$$

This is the required inequality. ◻

:::
