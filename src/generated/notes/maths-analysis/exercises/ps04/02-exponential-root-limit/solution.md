:::div{class="proof"}

*Solution.* *Case $(0\le a\le1)$*. For $n\ge1$, we have $0\le a^n\le1$, including when $a=0$ or $a=1$. Therefore,

$$
\begin{aligned}
    n&\le a^n+n\le n+1\le2n,\\
    n^{1/n}&\le(a^n+n)^{1/n}\le(2n)^{1/n}.
  
\end{aligned}
$$

The parentheses matter here. The entire product $2n$ is inside the root, and

$$
(2n)^{1/n}=2^{1/n}n^{1/n}\longrightarrow1\cdot1=1.
$$

:span[Since $n^{1/n}\to1$ as well, the squeeze theorem gives $(a^n+n)^{1/n}\to1$. In particular, taking $a=1$ gives $(1+n)^{1/n}\to1$.]{class="pending-review"}

*Case $(a>1)$*. Since $a^n\ge1$ for $n\ge1$, we have $n\le na^n$. Hence

$$
\begin{aligned}
    a^n&\le a^n+n\le a^n+na^n=a^n(1+n),\\
    a&\le(a^n+n)^{1/n}
      \le a(1+n)^{1/n}.
  
\end{aligned}
$$

:span[The first case shows that the upper bound tends to $a\cdot1=a$. The squeeze theorem therefore gives $(a^n+n)^{1/n}\to a$.]{class="pending-review"}

Joining both cases together gives

$$
\lim_{n\to\infty}(a^n+n)^{1/n}
      =\begin{cases}
        1,&0\le a\le1,\\
        a,&a>1.
      \end{cases}
$$

 ◻

:::
