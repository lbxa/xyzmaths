::::::div{class="proof"}

*Solution.* Take $z=(i,0)$ from [Exercise 8.3.4](/notes/linear-algebra/linear-algebra-i/inner-products-and-norms/#ex:review:complex-bilinear-pairing). Conjugating the second factor reverses the quarter-turn in [Figure C.3](/notes/linear-algebra/appendices/exercise-solutions/#fig:review:conjugate-product-turns).

:::::div{class="margin-figure"}

::::figure{id="fig:review:conjugate-product-turns"}

[![Starting at i, a quarter-turn to the left gives Q(z,z)=i^2=-1. A quarter-turn to the right gives H(z,z)=i\\overline\{i\}=1.](/notes/linear-algebra/figures/conjugate-product-turns.svg){.tikz-diagram}](/notes/linear-algebra/figures/conjugate-product-turns.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.3. Starting at $i$, a quarter-turn to the left gives $Q(z,z)=i^2=-1$. A quarter-turn to the right gives $H(z,z)=i\overline{i}=1$.

:::

::::

:::::

Now let $z\in\mathbb{C}^2$ be arbitrary. We wish to show that $H(z,z)\ge0$, with equality if and only if $z=0$. Write $z^1=a+bi$ and $z^2=c+di$, where $a,b,c,d\in\mathbb{R}$. Multiplying each coordinate by its conjugate gives

$$
\begin{aligned}
      z^1\overline{z^1}&=(a+bi)(a-bi)=a^2+b^2,\\
      z^2\overline{z^2}&=(c+di)(c-di)=c^2+d^2.
    \end{aligned}
$$

Combining both terms, we obtain

$$
H(z,z)=a^2+b^2+c^2+d^2.
$$

This sum is nonnegative and vanishes exactly when $a=b=c=d=0$, or equivalently when $z=0$. Therefore $H$ is positive definite. ◻

::::::
