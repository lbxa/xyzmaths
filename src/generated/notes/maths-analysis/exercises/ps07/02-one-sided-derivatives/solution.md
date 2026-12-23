::::::div{class="proof"}

*Solution.*

:::div{class="pending-review"}

For part (i), the denominator $1+e^{1/x}$ exceeds $1$ for every $x\ne0$. Dividing $x$ by it gives

$$
0\le f(x)\le x\quad (x>0),\qquad
      x\le f(x)\le0\quad (x<0).
$$

The squeeze theorem gives $f(x)\to0$ from each side.

:::

:span[Since $f(0)=0$,]{class="pending-review"} $f$ is continuous at $x=0$.

:::div{class="pending-review"}

In part (ii), both one-sided derivatives use the same difference quotient. For $h\ne0$ we have

$$
\frac{f(h)-f(0)}{h}
        =\frac{h}{h(1+e^{1/h})}=\frac1{1+e^{1/h}}.
$$

:::

[Figure C.29](/notes/maths-analysis/appendices/exercise-solutions/#fig:ps07:one-sided-slopes) shows why continuity can hold even though these two slopes differ.

:::::div{class="margin-figure"}

::::figure{id="fig:ps07:one-sided-slopes"}

[![ The graph meets the origin continuously. Its left tangent is y=x, while its right tangent is y=0. The two limiting slopes are 1 and 0.](/notes/maths-analysis/figures/one-sided-slopes.svg){.tikz-diagram}](/notes/maths-analysis/figures/one-sided-slopes.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.29. The graph meets the origin continuously. Its left tangent is $y=x$, while its right tangent is $y=0$. The two limiting slopes are $1$ and $0$.

:::

::::

:::::

:::div{class="pending-review"}

As $h\to0^-$, we have $1/h\to-\infty$ and $e^{1/h}\to0$. As $h\to0^+$, we have $1/h\to+\infty$ and $e^{1/h}\to+\infty$. Thus

$$
f_-'(0)=\lim_{h\to0^-}\frac1{1+e^{1/h}}=1,
      \qquad
      f_+'(0)=\lim_{h\to0^+}\frac1{1+e^{1/h}}=0.
$$

:::

Therefore, since $f_-'(0)\ne f_+'(0)$, $f'(0)$ is undefined. ◻

::::::
