---
key: "ps11:gaussian-tail"
source: "problems/ps11/03-gaussian-tail/problem"
title: "A bound on the Gaussian tail"
number: "7.6.15"
assignment: "ps11"
question: 3
statement-page: "analysis-i/riemann-integration"
solution-page: "appendices/exercise-solutions"
---

Show that for $x>0$ there holds

$$
\int_x^\infty e^{-t^2}\,dt<\frac1{2x}e^{-x^2}.
$$

*Hint.* Consider the functions

$$
f(x)=\int_x^\infty e^{-t^2}\,dt,\qquad
    g(x)=\frac1{2x}e^{-x^2},\qquad
    h(x)=f(x)-g(x).
$$

Show that $h(x)$ increases and $h(x)\to0$ as $x\to\infty$.
