---
key: "ps12:discrete-metric"
source: "problems/ps12/04-discrete-metric/problem"
title: "The discrete metric"
number: "2.1.3"
assignment: "ps12"
question: 4
statement-page: "analysis-i/metric-spaces-and-topology"
solution-page: "appendices/exercise-solutions"
---

Recall that a metric (or distance) on a nonempty set $X$ is a function

$$
\rho:X\times X\to\mathbb{R},
$$

satisfying $\rho(x,y)\ge0$, $\rho(x,y)=0$ if and only if $x=y$, $\rho(x,y)=\rho(y,x)$, and

$$
\rho(x,y)\le\rho(x,z)+\rho(z,y)
    \qquad\text{for all }x,y,z\in X.
$$

Now define $\rho(x,y)=1$ if $x\ne y$ and $\rho(x,y)=0$ if $x=y$, for all $x,y\in X$. Show that this defines a metric (called the discrete metric).
