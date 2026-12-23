::::::div{class="proof"}

*Solution.* Suppose $f$ is uniformly continuous on $I$. :span[Taking $\varepsilon=1$, choose $\delta>0$ such that for all $x,y\in I$,]{class="pending-review"}

$$
|x-y|<\delta \implies |f(x)-f(y)|<1.
$$

If $I$ is empty, :span[boundedness is immediate.]{class="pending-review"} Otherwise, fix $x_0\in I$ once and for all. :span[We can reach any $x\in I$ from $x_0$ in a fixed number of steps, each shorter than $\delta$.]{class="pending-review"}

[Figure C.26](/notes/maths-analysis/appendices/exercise-solutions/#fig:ps05:uniform-continuity-chain) illustrates the finite chain of small steps.

:::::div{class="margin-figure"}

::::figure{id="fig:ps05:uniform-continuity-chain"}

[![ The chain stays inside I, even when I is open as shown. Every successive gap is less than \\delta, so each corresponding output change is less than 1. The dots omit intermediate steps in the finite chain.](/notes/maths-analysis/figures/uniform-continuity-chain.svg){.tikz-diagram}](/notes/maths-analysis/figures/uniform-continuity-chain.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.26. The chain stays inside $I$, even when $I$ is open as shown. Every successive gap is less than $\delta$, so each corresponding output change is less than $1$. The dots omit intermediate steps in the finite chain.

:::

::::

:::::

:span[Since $I\subseteq[a,b]$, the distance to cover is at most $b-a$. By the Archimedean property choose an integer $N\ge2$ with $N>(b-a)/\delta$. For any $x\in I$, set]{class="pending-review"}

$$
x_k=x_0+\frac{k}{N}(x-x_0),\qquad k=0,\ldots,N.
$$

Each $x_k$ lies between $x_0$ and $x$, so it belongs to $I$ because $I$ is an interval. For $k=1,\ldots,N$,

$$
|x_k-x_{k-1}|=\frac{|x-x_0|}{N}
  \le\frac{b-a}{N}<\delta.
$$

Uniform continuity therefore gives $|f(x_k)-f(x_{k-1})|<1$ at every step. This construction also works when $x\le x_0$.

The output changes telescope along the chain,

$$
f(x)-f(x_0)=f(x_N)-f(x_0)
    =\sum_{k=1}^N\bigl(f(x_k)-f(x_{k-1})\bigr).
$$

The triangle inequality and the bound of $1$ at every step give

$$
|f(x)-f(x_0)|
    \le\sum_{k=1}^N|f(x_k)-f(x_{k-1})|<N.
$$

Taking one more triangle inequality yields

$$
|f(x)|\le |f(x)-f(x_0)|+|f(x_0)|<N+|f(x_0)|.
$$

Set $M=N+|f(x_0)|>0$.

Both $N$ and $x_0$ are fixed, so $M$ does not depend on $x$. :span[Hence $f$ is bounded on $I$.]{class="pending-review"}

:span[Now consider $f(x)=1/(1+x)$ on $(-1,1)$. This quotient of continuous functions is continuous there because $1+x>0$.]{class="pending-review"}

[Figure C.27](/notes/maths-analysis/appendices/exercise-solutions/#fig:ps05:unbounded-reciprocal) shows the graph near the excluded endpoint $-1$.

:::::div{class="margin-figure"}

::::figure{id="fig:ps05:unbounded-reciprocal"}

[![ The graph of f(x)=1/(1+x) on (-1,1) rises without bound as x approaches -1 from the right. The dashed line is the vertical asymptote. The open point at (1,1/2) is also excluded from the graph.](/notes/maths-analysis/figures/unbounded-reciprocal.svg){.tikz-diagram}](/notes/maths-analysis/figures/unbounded-reciprocal.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.27. The graph of $f(x)=1/(1+x)$ on $(-1,1)$ rises without bound as $x$ approaches $-1$ from the right. The dashed line is the vertical asymptote. The open point at $(1,1/2)$ is also excluded from the graph.

:::

::::

:::::

:span[To see that $f$ is unbounded,]{class="pending-review"} for any $B>0$, choose an integer $n>\max\{B,1\}$. Then

$$
x_n=-1+\frac1n\in(-1,1),\qquad
  f(x_n)=\frac{1}{1+x_n}=n>B.
$$

Thus $f$ is unbounded on $(-1,1)$. :span[Since this interval is bounded, the contrapositive of the result just proved rules out uniform continuity.]{class="pending-review"} ◻

::::::
