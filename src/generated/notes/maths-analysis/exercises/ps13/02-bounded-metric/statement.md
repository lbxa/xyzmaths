---
key: "ps13:bounded-metric"
source: "problems/ps13/02-bounded-metric/problem"
title: "Construction of a bounded metric"
number: "2.1.7"
assignment: "ps13"
question: 2
statement-page: "analysis-i/metric-spaces-and-topology"
solution-page: "appendices/exercise-solutions"
---

Let $(X,\rho)$ be a metric space. Define

$$
d(x,y)=\frac{\rho(x,y)}{1+\rho(x,y)},\qquad x,y\in X,
$$

to construct a bounded metric. Justify the construction. Symmetry and positive definiteness are clear. Establish the triangle inequality

$$
d(x,y)\le d(x,z)+d(z,y),\qquad x,y,z\in X.
$$

1)  Use the monotonicity of the function $f(t)=t/(1+t)$ and

    $$
    \rho(x,y)\le\rho(x,z)+\rho(z,y),\qquad x,y,z\in X
    $$

    to show that

    $$
    \begin{aligned}
            d(x,y)&=\frac{\rho(x,y)}{1+\rho(x,y)}\\
              &\le\frac{\rho(x,z)+\rho(z,y)}
                {1+\rho(x,z)+\rho(z,y)},\qquad x,y,z\in X.
          
    \end{aligned}
    $$

2)  Prove the inequality

    $$
    \frac{a+b}{1+a+b}\le\frac{a}{1+a}+\frac{b}{1+b},
            \qquad a,b\ge0,
    $$

    by showing that the function

    $$
    g(t)=\frac{a}{1+a}+\frac{t}{1+t}
              -\frac{a+t}{1+a+t},\qquad t\ge0,
    $$

    is nonnegative. Then this result combined with (i) establishes the triangle inequality for $d$.
