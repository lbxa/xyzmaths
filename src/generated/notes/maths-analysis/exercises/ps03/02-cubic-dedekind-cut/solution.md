::::::div{class="proof"}

*Solution.* Since $\sqrt{2}<2$, we have $5-\sqrt{2}>0$. The existence and uniqueness of nonnegative cube roots therefore :span[give]{class="pending-review"} a number

$$
c=(5-\sqrt{2})^{1/3}>0,\qquad c^3=5-\sqrt{2}.
$$

If $a\leq0$, then $a^3\leq0<c^3$, so $a\notin A$. On the nonnegative real numbers, $x \mapsto x^3$ is strictly increasing. Hence $a^3>c^3$ holds exactly when $a>c$, and therefore

$$
A=(c,\infty).
$$

For part (i), take

$$
B=\mathbb{R}\setminus A=(-\infty,c].
$$

Then $A\cup B=\mathbb{R}$ and $A\cap B=\varnothing$. Both sets are nonempty, since $c+1\in A$ and $c\in B$. For every $b\in B$ and $a\in A$, we have

$$
b\leq c<a.
$$

Thus $B$ is the lower part and $A$ is the upper part of a Dedekind partition, as shown in [Figure C.6](/notes/maths-analysis/appendices/exercise-solutions/#fig:ps03:cubic-partition).

:::::div{class="margin-figure"}

::::figure{id="fig:ps03:cubic-partition"}

[![The boundary c belongs to B alone. The two intervals together cover the real line.](/notes/maths-analysis/figures/cubic-partition.svg){.tikz-diagram}](/notes/maths-analysis/figures/cubic-partition.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.6. The boundary $c$ belongs to $B$ alone. The two intervals together cover the real line.

:::

::::

:::::

For part (ii), the displayed inequality shows that $c$ is a boundary for this partition. To see that it is unique, suppose $d$ is another boundary. Since $c\in B$, we must have $c\leq d$. If $d>c$, then

$$
a=\frac{c+d}{2}\in A,\qquad a<d,
$$

contradicting the boundary inequality $d\leq a$. Thus $d=c$, so the Dedekind cut is $(5-\sqrt{2})^{1/3}$.

:span[The gap between two proposed boundaries would leave the midpoint uncovered, as illustrated in]{class="pending-review"} [Figure C.7](/notes/maths-analysis/appendices/exercise-solutions/#fig:ps03:dedekind-cut-uniqueness).

:::::div{class="margin-figure"}

::::figure{id="fig:ps03:dedekind-cut-uniqueness"}

[![Two distinct boundaries c\<d would force B\\subseteq(-\\infty,c\] and A\\subseteq\[d,\\infty). The gap would contain (c+d)/2, contradicting A\\cup B=\\mathbb\{R\}.](/notes/maths-analysis/figures/dedekind-cut-uniqueness.svg){.tikz-diagram}](/notes/maths-analysis/figures/dedekind-cut-uniqueness.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.7. Two distinct boundaries $c<d$ would force $B\subseteq(-\infty,c]$ and $A\subseteq[d,\infty)$. The gap would contain $(c+d)/2$, contradicting $A\cup B=\mathbb{R}$.

:::

::::

:::::

For part (iii), $c$ is a lower bound of $A$. :span[The midpoint in part (ii) rules out every larger lower bound. Also, $c$ is the maximum of $B$, so it is its least upper bound.]{class="pending-review"} Consequently,

$$
\inf A=\sup B=(5-\sqrt{2})^{1/3}.
$$

 ◻

::::::
