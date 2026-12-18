:::div{class="proof"}

*Solution.* Each derivative of order less than $n$ is differentiable, hence continuous, and $f^{(n)}=0$ is continuous as well. Thus $f$ has $n$ continuous derivatives on $I$.

Fix $x\in I$ with $x\ne a$. The segment joining $a$ to $x$ lies in $I$, so Taylor’s theorem of order $n-1$ about $a$ gives a point $\xi$ strictly between $a$ and $x$ such that

$$
f(x)=\sum_{k=0}^{n-1}\frac{f^{(k)}(a)}{k!}(x-a)^k
      +\frac{f^{(n)}(\xi)}{n!}(x-a)^n=0.
$$

Every term is zero by the hypotheses. Since $f(a)=0$ as well, $f$ vanishes throughout $I$. ◻

:::
