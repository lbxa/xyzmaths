::::div{class="pending-review"}

:::div{class="proof"}

*Solution.* Let $m=\dim V$ and $n=\dim W$. Write $v=Ea$ and $w=Fb$. Then $L(v)=FMa$ and $K(w)=EM^*b$. In the orthonormal basis $F$, pairing with $w$ conjugates its coordinates. Hence

$$
(L(v),w)_W
    =\sum_{j=1}^n\left(\sum_{k=1}^m M^j_k a^k\right)\overline{b^j}.
$$

In the basis $E$, the $k$th coordinate of $K(w)$ is $\sum_{j=1}^n\overline{M^j_k}b^j$. The pairing with $K(w)$ in the second argument conjugates this coordinate, giving

$$
\begin{aligned}
      (v,K(w))_V
        &=\sum_{k=1}^m a^k
          \overline{\left(\sum_{j=1}^n\overline{M^j_k}b^j\right)}\\
        &=\sum_{k=1}^m\sum_{j=1}^n a^k M^j_k\overline{b^j}.
    \end{aligned}
$$

Interchanging the two finite sums gives the first pairing. Thus $K$ satisfies the defining identity of $L^*$. ◻

:::

::::
