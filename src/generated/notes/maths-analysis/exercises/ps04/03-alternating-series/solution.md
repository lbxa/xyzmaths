::::div{class="proof"}

*Solution.* :span[We apply the Cauchy criterion to the partial sums]{class="pending-review"}

$$
S_n=\sum_{k=0}^{n}(-1)^k a_k,\qquad n\ge0.
$$

:::div{class="pending-review"}

For $m>n$, the tail has $\ell=m-n$ terms. Setting $k=n+j$ and factoring out the sign of the first term gives

$$
S_m-S_n=\sum_{k=n+1}^{m}(-1)^k a_k=(-1)^{n+1}T,
      \qquad
      T=\sum_{j=1}^{\ell}(-1)^{j-1}a_{n+j}.
$$

Thus $|S_m-S_n|=|T|$. We will bound $T$ from below and above by pairing its terms in two ways.

:::

An empty sum below is zero. If $\ell=2r$ with $r\ge1$, every term is paired. If $\ell=2r+1$ with $r\ge0$, the last term :span[$a_m$]{class="pending-review"} remains unpaired. Thus

$$
\begin{aligned}
    T&=\sum_{j=1}^{r}(a_{n+2j-1}-a_{n+2j})
      &&\text{if }\ell=2r,\\
    T&=\sum_{j=1}^{r}(a_{n+2j-1}-a_{n+2j})+a_m
      &&\text{if }\ell=2r+1.
  
\end{aligned}
$$

:span[Each difference is nonnegative since $(a_n)$ is nonincreasing. Any unpaired $a_m$ is also nonnegative, so $T\ge0$.]{class="pending-review"}

Leaving the first term alone and pairing from the second gives

$$
\begin{aligned}
    T&=a_{n+1}-\sum_{j=1}^{r-1}(a_{n+2j}-a_{n+2j+1})-a_m
      &&\text{if }\ell=2r,\\
    T&=a_{n+1}-\sum_{j=1}^{r}(a_{n+2j}-a_{n+2j+1})
      &&\text{if }\ell=2r+1.
  
\end{aligned}
$$

The last term is subtracted in the even case. In the odd case, every term after the first is paired. This includes $\ell=1$, when $r=0$ and $T=a_{n+1}$.

:span[Every quantity subtracted from $a_{n+1}$ is nonnegative. Combining the two bounds gives $|S_m-S_n|=|T|=T\le a_{n+1}$.]{class="pending-review"}

Since $\lim_{n\to\infty}a_n=0$, for every $\varepsilon>0$ there exists $N\in\mathbb{N}$ such that $a_n<\varepsilon$ for all $n\ge N$.

Thus, for all $m>n\ge N$,

$$
|S_m-S_n|\le a_{n+1}\le a_n<\varepsilon.
$$

Swapping the indices preserves the absolute difference, and equal indices give zero. :span[Thus $(S_n)$ is Cauchy and converges by completeness of $\mathbb{R}$. Hence the alternating series converges.]{class="pending-review"} ◻

::::
