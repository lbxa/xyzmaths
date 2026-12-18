---
key: "ps13:equivalent-metrics"
source: "problems/ps13/03-equivalent-metrics/problem"
title: "Topologically equivalent metrics"
number: "2.2.5"
assignment: "ps13"
question: 3
statement-page: "analysis-i/metric-spaces-and-topology"
solution-page: "appendices/exercise-solutions"
---

Given two metrics $\rho_1$ and $\rho_2$ on $X$, we say that $\rho_1$ is stronger than $\rho_2$ if $x_n\to x_0$ with respect to $\rho_1$ implies $x_n\to x_0$ with respect to $\rho_2$. That is,

$$
\rho_1(x_n,x_0)\to0
      \quad\text{implies}\quad \rho_2(x_n,x_0)\to0
      \qquad\text{as }n\to\infty.
$$

1)  For $d$ in [Exercise 2.1.7](/notes/maths-analysis/analysis-i/metric-spaces-and-topology/#ex:ps13:bounded-metric), prove that $\rho$ is stronger than $d$.

2)  Prove that $d$ is also stronger than $\rho$.

3)  Prove that a set in $(X,\rho)$ is open if and only if it is open in $(X,d)$. Thus $\rho$ and $d$ are topologically equivalent.
