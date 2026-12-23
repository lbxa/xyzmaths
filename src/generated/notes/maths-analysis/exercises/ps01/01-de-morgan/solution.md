::::::div{class="proof"}

*Solution.* [^109] Fix a set $S$ such that $A_\gamma\subseteq S$ for every $\gamma\in\Gamma$. All complements in this proof are taken relative to $S$, so

$$
A_\gamma^c=S\setminus A_\gamma.
$$

Suppose first that $\Gamma$ is nonempty. We prove each identity by showing both inclusions.

:::::div{class="margin-figure"}

::::figure{id="fig:ps01:de-morgan"}

[![The upper shaded region lies outside both sets. In the lower panel, only the overlap is excluded. All complements are taken within the rectangle S.](/notes/maths-analysis/figures/de-morgan.svg){.tikz-diagram}](/notes/maths-analysis/figures/de-morgan.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.1. The upper shaded region lies outside both sets. In the lower panel, only the overlap is excluded. All complements are taken within the rectangle $S$.

:::

::::

:::::

*The complement of the union.* Suppose that

$$
x\in\left(\bigcup_{\gamma\in\Gamma}A_\gamma\right)^c.
$$

:span[Then $x\in S$ and none of the sets $A_\gamma$ contains $x$. Thus $x$ belongs to every $A_\gamma^c$, so]{class="pending-review"}

$$
x\in\bigcap_{\gamma\in\Gamma}A_\gamma^c.
$$

:span[Conversely, if $x$ belongs to every $A_\gamma^c$, then $x\in S$ and $x\notin A_\gamma$ for every $\gamma$. Hence $x$ lies in the complement of the union.]{class="pending-review"}

*The complement of the intersection.* Suppose that

$$
x\in\left(\bigcap_{\gamma\in\Gamma}A_\gamma\right)^c.
$$

Then $x\in S$ and $x$ does not belong to the intersection. There must be an index $\gamma_0\in\Gamma$ for which $x\notin A_{\gamma_0}$. Otherwise, $x$ would belong to every $A_\gamma$ and therefore to their intersection. Thus $x\in A_{\gamma_0}^c$, which gives

$$
x\in\bigcup_{\gamma\in\Gamma}A_\gamma^c.
$$

:span[Conversely, if $x$ belongs to the union of the complements, then $x\in A_{\gamma_0}^c$ for some $\gamma_0$. Thus $x\in S$ and $x\notin A_{\gamma_0}$, so $x$ lies outside the intersection.]{class="pending-review"}

If $\Gamma$ is empty, we use the relative conventions

$$
\begin{aligned}
    \bigcup_{\gamma\in\varnothing}A_\gamma&=\varnothing,\\
    \bigcap_{\gamma\in\varnothing}A_\gamma&=S.
  \end{aligned}
$$

Both identities then follow from $\varnothing^c=S$ and $S^c=\varnothing$.

[Figure C.1](/notes/maths-analysis/appendices/exercise-solutions/#fig:ps01:de-morgan) illustrates the difference for two sets. An element outside their intersection may still belong to one of the sets. It simply cannot belong to both. ◻

::::::

:::notes{id="footnotes-108"}

[^109]: To prove $A=B$, prove both inclusions. Start with an arbitrary $x\in A$ and show $x\in B$. Then start with an arbitrary $x\in B$ and show $x\in A$. No separate choice of a universe is needed unless complements are involved.

:::
