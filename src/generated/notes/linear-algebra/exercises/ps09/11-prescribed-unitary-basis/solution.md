::::div{class="proof"}

*Solution.* Choose $v,w\in V$ and write

$$
v=\sum_{j=1}^n a^j e_j,\qquad w=\sum_{k=1}^n b^k e_k.
$$

If an inner product made this basis orthonormal, then $(e_j,e_k)=\delta_{jk}$, so we would necessarily have

$$
\begin{aligned}
      (v,w)&=\sum_{j=1}^n\sum_{k=1}^n
        a^j\overline{b^k}(e_j,e_k)\\
           &=\sum_{j=1}^n a^j\overline{b^j}.
    \end{aligned}
$$

We therefore define $(v,w)$ by the last sum. Over $\mathbb{R}$ we simply have $\overline{b^j}=b^j$.

:::div{class="pending-review"}

The coordinates are unique, so the sum is well defined. To check positive definiteness, take $w=v$. Then

$$
(v,v)=\sum_{j=1}^n\lvert a^j\rvert^2\ge0,
$$

with equality exactly when every $a^j=0$, that is, when $v=0$. Interchanging the vectors gives conjugate symmetry, since

$$
(w,v)=\sum_{j=1}^n b^j\overline{a^j}
            =\overline{(v,w)}.
$$

For $u=\sum_{j=1}^n c^j e_j$ and scalars $s,t$, we have

$$
\begin{aligned}
        (sv+tu,w)
          &=\sum_{j=1}^n (s a^j+t c^j)\overline{b^j}\\
          &=s(v,w)+t(u,w).
      \end{aligned}
$$

Conjugate symmetry now gives conjugate linearity in the second argument. Over $\mathbb{R}$ these are symmetry and bilinearity. Thus the formula defines an inner product.

:::

Finally, the coordinates of $e_j$ are all zero except for a $1$ in position $j$. The two lists for $e_j$ and $e_k$ have their $1$ in the same position exactly when $j=k$. Hence $(e_j,e_k)=\delta_{jk}$, as required. ◻

::::
