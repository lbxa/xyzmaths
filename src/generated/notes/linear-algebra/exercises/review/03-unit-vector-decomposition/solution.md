::::::div{class="proof"}

*Solution.* Suppose $w=cv+w_2$ with $(v,w_2)=0$. In [Figure C.4](/notes/linear-algebra/appendices/exercise-solutions/#fig:review:unit-vector-decomposition), $w_2$ points from the tip of $cv$ to the tip of $w$.

:::::div{class="margin-figure"}

::::figure{id="fig:review:unit-vector-decomposition"}

[![In this schematic drawing, the tick at v marks one unit. The perpendicular from w meets the line through 0 and v at cv.](/notes/linear-algebra/figures/unit-vector-decomposition.svg){.tikz-diagram}](/notes/linear-algebra/figures/unit-vector-decomposition.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.4. In this schematic drawing, the tick at $v$ marks one unit. The perpendicular from $w$ meets the line through $0$ and $v$ at $cv$.

:::

::::

:::::

Taking the inner product with $v$ gives

$$
\begin{aligned}
      (v,w)&=(v,cv+w_2)\\
           &=c(v,v)+(v,w_2).
    \end{aligned}
$$

Since $(v,v)=\lVert v\rVert^2=1$ and $(v,w_2)=0$, we must have $c=(v,w)$. Substituting this scalar into the decomposition determines the remaining vector uniquely as

$$
w_2=w-(v,w)v.
$$

To verify that $v$ and $w_2$ are perpendicular, compute

$$
\begin{aligned}
      (v,w_2)&=(v,w-(v,w)v)\\
             &=(v,w)-(v,w)(v,v)\\
             &=(v,w)(1-(v,v))\\
             &=0.
    \end{aligned}
$$

Thus $c=(v,w)$ and $w_2=w-(v,w)v$ satisfy both conditions, so the decomposition exists and is unique. ◻

::::::
