---
key: "ps09:integrating-power-series"
source: "problems/ps09/08-integrating-power-series/problem"
title: "Integrating a power series term by term"
number: "8.4.11"
assignment: "ps09"
question: 8
statement-page: "analysis-i/sequences-and-series-of-functions"
solution-page: "appendices/exercise-solutions"
---

Consider the power series

$$
\sum_{n=1}^{\infty}a_nx^n,
$$

with $R>0$ its radius of convergence. Use [Exercise 8.3.21](/notes/maths-analysis/analysis-i/sequences-and-series-of-functions/#ex:ps09:uniform-limit-integral) to show that for any interval $[a,b]$ satisfying $-R<a<b<R$, we have

$$
\int_a^b\left(\sum_{n=1}^{\infty}a_nx^n\right)dx
      =\sum_{n=1}^{\infty}\int_a^b a_nx^n\,dx.
$$

*Hint.* Over $[a,b]$ the power series is uniformly convergent and the limit is continuous such that it is integrable. This property establishes the interchange of integration and infinite summation.
