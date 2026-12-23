:::div{class="proof"}

*Solution.* We use Euclid’s lemma, which states that if a prime divides a product of integers, it divides at least one factor. Applying this repeatedly shows that $p\mid a^k$ implies $p\mid a$ for every positive integer $k$.

Let $k\ge2$ and suppose that $p^{1/k}=a/b$ in lowest terms, with $a,b\in\mathbb{Z}$ and $b>0$. Raising both sides to the $k$th power gives $a^k=pb^k$. Thus $p\mid a^k$, and Euclid’s lemma gives $p\mid a$. Writing $a=pm$, we obtain

$$
p^km^k=pb^k
  \quad\Longrightarrow\quad
  p^{k-1}m^k=b^k.
$$

Since $k-1\ge1$, this shows that $p\mid b^k$, so $p\mid b$. :span[This contradicts $\gcd(a,b)=1$.]{class="pending-review"} Therefore $p^{1/k}$ is irrational for every integer $k\ge2$. :span[In particular, taking $k=2$ proves that $\sqrt p$ is irrational.]{class="pending-review"} ◻

:::
