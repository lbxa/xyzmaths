::::div{class="proof"}

*Solution.*

:::list

1.  **(i)** *Boundedness.* For $k\geq2$, each of the $k-1$ factors $2,3,\ldots,k$ is at least $2$, so

    $$
    k!=1\cdot2\cdots k\geq2^{k-1}.
    $$

    Consequently, for $n\geq2$,

    $$
    \begin{aligned}
            2\leq x_n
              &=2+\sum_{k=2}^n\frac1{k!}\\
              &\leq2+\sum_{k=2}^n\frac1{2^{k-1}}\\
              &=2+\frac{\tfrac12(1-(\tfrac12)^{n-1})}{1-\tfrac12}
              =3-2^{1-n}<3.
          \end{aligned}
    $$

    Since $x_1=2$, it follows that $2\leq x_n<3$ for every $n\geq1$. Thus $S$ is bounded.

2.  **(ii)** *Infimum and supremum.* We take the infimum and supremum in $\mathbb{R}$. Since $x_1=2$ and all terms are at least $2$, we have $a=\inf S=2$. Moreover, $x_{n+1}-x_n=1/(n+1)!>0$, so $(x_n)$ is strictly increasing. Since part (i) gives an upper bound, the monotone convergence theorem implies that $x_n\to L$ for some $L\in\mathbb{R}$.[^112] Each $x_n\leq L$. If $u<L$, convergence gives a term $x_n>u$, so $u$ is not an upper bound. Therefore $b=\sup S=L$.

    The factorial-series definition of $e$ is the limit of these same partial sums. Thus $L=e$, and

    $$
    a=2,\qquad b=e=\sum_{k=0}^{\infty}\frac1{k!}.
    $$

3.  **(iii)** *Rationality.* We have $a=2\in\mathbb{Q}$, but $b=e\notin\mathbb{Q}$. To prove the latter, suppose that $e=p/q$ with $p,q\in\mathbb{N}$. Choose an integer $N\geq\max\{q,2\}$. Then

    $$
    R=N!\left(e-\sum_{k=0}^N\frac1{k!}\right)
    $$

    is an integer because both $N!e=N!p/q$ and every $N!/k!$ with $0\leq k\leq N$ are integers. On the other hand,

    $$
    \begin{aligned}
            0<R
              &=\sum_{j=1}^{\infty}
                \frac1{(N+1)(N+2)\cdots(N+j)}\\
              &\leq\sum_{j=1}^{\infty}\frac1{(N+1)^j}
              =\frac1N\leq\frac12<1.
          \end{aligned}
    $$

    This contradicts $R\in\mathbb{Z}$. Thus $e$ is irrational.

    In particular, $S$ has no supremum in the ordered field $\mathbb{Q}$. Indeed, any rational upper bound $u$ must satisfy $u>e$. By the density of $\mathbb{Q}$ in $\mathbb{R}$, there is a rational $v$ with $e<v<u$, and $v$ is a smaller upper bound for $S$.

:::

 ◻

::::

:::notes{id="footnotes-110"}

[^112]: *Monotone convergence theorem.* Every increasing real sequence that is bounded above converges.

:::
