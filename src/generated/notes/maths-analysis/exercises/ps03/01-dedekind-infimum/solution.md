:::div{class="proof"}

*Solution.* Let $S\subseteq\mathbb{R}$ be nonempty and bounded below, and let $A$ be the set of all lower bounds of $S$,

$$
A=\{a\in\mathbb{R}\mid\forall s\in S,\quad a\leq s\}.
$$

Since $S$ is bounded below, $A$ is nonempty. Take $B=\mathbb{R}\setminus A$, so that $A\cup B=\mathbb{R}$ and $A\cap B=\varnothing$. More formally,

$$
B=\{b\in\mathbb{R}\mid\exists s\in S,\quad s<b\}.
$$

Choose $s_0\in S$. Then $s_0+1\in B$, so $B$ is also nonempty.

:span[Given $a\in A$ and $b\in B$, choose $s\in S$ with $s<b$. Since $a$ is a lower bound of $S$, we have $a\leq s<b$. The Dedekind cut property therefore supplies a boundary $c\in\mathbb{R}$ satisfying]{class="pending-review"}

$$
\forall a\in A,\ \forall b\in B,\quad a\leq c\leq b.
$$

:span[By the first inequality, every lower bound of $S$ is at most $c$. It remains to show that $c$ is itself a lower bound. Fix $s\in S$.]{class="pending-review"} For every $\varepsilon>0$, we have $s+\varepsilon\in B$, since $s<s+\varepsilon$. The cut inequality therefore gives

$$
c\leq s+\varepsilon.
$$

Suppose for a contradiction that $c>s$, and take $\varepsilon=(c-s)/2>0$. :span[Then $c\leq s+\varepsilon=(s+c)/2<c$, a contradiction.]{class="pending-review"} Hence $c\leq s$ for every $s\in S$, so $c$ is a lower bound of $S$ and therefore

$$
c=\inf S.
$$

If $d$ is another greatest lower bound, then $c\leq d$ and $d\leq c$, so $c=d$. Thus the greatest lower bound is unique. ◻

:::
