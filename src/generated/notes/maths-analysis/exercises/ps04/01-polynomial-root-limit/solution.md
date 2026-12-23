:::div{class="proof"}

*Solution.* :span[For $n\ge1$, the factor $5-2/n^2+100/n^3$ is at least $5-2=3$. Thus we can factor out $n^3$ and split the root to obtain]{class="pending-review"}

$$
\begin{aligned}
    (5n^3-2n+100)^{1/n}
      &=\left(n^3\left(5-\frac{2}{n^2}+\frac{100}{n^3}\right)\right)^{1/n}\\
      &=(n^3)^{1/n}\left(5-\frac{2}{n^2}+\frac{100}{n^3}\right)^{1/n}.
  
\end{aligned}
$$

Since we know $\lim_{n\to\infty}n^{1/n}=1$,

$$
\lim_{n\to\infty}n^{3/n}
      =\lim_{n\to\infty}(n^{1/n})^3=1^3=1.
$$

:span[For $n\ge5$, the second factor can be estimated using]{class="pending-review"}

$$
4<5-\frac{2}{25}
      \le5-\frac{2}{n^2}+\frac{100}{n^3}
      \le5+\frac{100}{125}<6.
$$

:span[Taking $n$th roots gives]{class="pending-review"}

$$
4^{1/n}<\left(5-\frac{2}{n^2}+\frac{100}{n^3}\right)^{1/n}<6^{1/n}.
$$

:span[Both bounds tend to $1$, so the squeeze theorem gives the same limit for the second factor. The product rule now gives]{class="pending-review"}

$$
\lim_{n\to\infty}(5n^3-2n+100)^{1/n}=1.
$$

 ◻

:::
