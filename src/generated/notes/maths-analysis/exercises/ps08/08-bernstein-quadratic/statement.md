---
key: "ps08:bernstein-quadratic"
source: "problems/ps08/08-bernstein-quadratic/problem"
title: "Bernstein approximation of a quadratic"
number: "8.6.26"
assignment: "ps08"
question: 8
statement-page: "analysis-i/sequences-and-series-of-functions"
solution-page: "appendices/exercise-solutions"
---

For $f(x)=x^2$ over $[0,1]$, obtain its Bernstein polynomial $P_n(x)$ explicitly and use it to find the absolute error

$$
E_n(x)=|f(x)-P_n(x)|.
$$

Show that $E_n(x)\to0$ as $n\to\infty$ uniformly.

*Hint.* The probability identities

$$
\begin{aligned}
    \sum_{k=0}^n\frac{k}{n}\binom nk x^k(1-x)^{n-k}&=x,\\
    \sum_{k=0}^n\left(\frac{k}{n}-x\right)^2
      \binom nk x^k(1-x)^{n-k}&=\frac{x(1-x)}n,
  
\end{aligned}
$$

for $x\in[0,1]$, will be useful.
