:::::div{class="proof"}

*Solution.* Put $I=(0,1)$. For each number in $I$, we choose the unique decimal expansion that is not eventually all $9$s. For example, we write one half as $0.5000\ldots$ instead of $0.4999\ldots$. Each digit may be any of $0,1,\ldots,9$.

For $x=0.x_1x_2\ldots$ and $y=0.y_1y_2\ldots$, define

$$
F(x,y)=0.x_1y_1x_2y_2\ldots.
$$

[Figure C.18](/notes/maths-analysis/appendices/exercise-solutions/#fig:ps01:decimal-interleaving) shows how the odd positions record $x$ and the even positions record $y$.

::::figure{id="fig:ps01:decimal-interleaving"}

[![Interleaving keeps both digit sequences. Read the odd positions to recover x, and the even positions to recover y.](/notes/maths-analysis/figures/decimal-interleaving.svg){.tikz-diagram}](/notes/maths-analysis/figures/decimal-interleaving.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.18. Interleaving keeps both digit sequences. Read the odd positions to recover $x$, and the even positions to recover $y$.

:::

::::

We first check that this construction gives a number in $I$. The output digits cannot be eventually all $9$s. Otherwise, both input expansions would also be eventually all $9$s, contradicting our choice of decimal expansions.

Since $x>0$, at least one of its digits is nonzero. This digit occurs in an odd position of the output, so $F(x,y)>0$. The output is less than $1$ because its digits are not all $9$s. Therefore $F(x,y)\in I$, and its displayed decimal expansion follows our convention.

If $F(x,y)=F(u,v)$, uniqueness of the digits gives $x_j=u_j$ and $y_j=v_j$ for every $j$. Hence $x=u$ and $y=v$, so $F$ is one-to-one.

However, $F$ is not onto, despite the claim in the original hint. To see this, consider $z=0.101010\ldots\in I$. If $F(x,y)=z$, the even digits would force $y=0.000\ldots=0$. This is impossible because $0\notin I$, so $z$ has no preimage.

We therefore use an injection in the reverse direction as well. Define a map $G$ from $I$ to $I\times I$ by

$$
G(t)=\left(t,\frac12\right).
$$

Both coordinates lie in $I$, so the map is well-defined. If $G(t)=G(s)$, equality of the first coordinates gives $t=s$. Hence $G$ is one-to-one.

The Cantor–Schröder–Bernstein theorem says that injections in both directions imply the existence of a bijection. Applying it to $F$ and $G$ gives $|I\times I|=|I|$. By [Exercise 1.11.7](/notes/maths-analysis/analysis-i/sets-and-foundations/#ex:ps01:interval-to-reals), $|I|=|\mathbb{R}|=\aleph$. Therefore

$$
|(0,1)\times(0,1)|=|(0,1)|=\aleph.
$$

 ◻

:::::
