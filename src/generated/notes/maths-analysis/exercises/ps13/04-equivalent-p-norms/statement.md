---
key: "ps13:equivalent-p-norms"
source: "problems/ps13/04-equivalent-p-norms/problem"
title: "Equivalence of finite-dimensional norms"
number: "8.3.14"
assignment: "ps13"
question: 4
statement-page: "analysis-i/sequences-and-series-of-functions"
solution-page: "appendices/exercise-solutions"
---

Let $U$ be a vector space equipped with a norm $\|\cdot\|$ and let $\{u_1,\ldots,u_n\}$ be a basis of $U$. For

$$
u=a_1u_1+\cdots+a_nu_n\in U,\qquad a_1,\ldots,a_n\in\mathbb{R},
$$

and $p\ge1$, define the $p$-norm of $u$ by

$$
\|u\|_p=\left(\sum_{i=1}^n|a_i|^p\right)^{1/p}.
$$

1)  Assume the validity of the Minkowski inequality. Prove that $\|\cdot\|_p$ defines a norm for $U$.

2)  Establish the limit

    $$
    \lim_{p\to\infty}\|u\|_p
              =\max\{|a_i|\mid i=1,\ldots,n\}\equiv\|u\|_\infty.
    $$

3)  Establish the inequality

    $$
    \|u\|_\infty\le\|u\|_p\le n\|u\|_\infty,\qquad u\in U,
    $$

    and draw the conclusion that all $\|\cdot\|_p$-norms are equivalent for $1\le p\le\infty$.
