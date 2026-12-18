---
key: "ps10:integrated-step-function"
source: "problems/ps10/02-integrated-step-function/problem"
title: "Accumulated integral of a step function"
number: "7.5.5"
assignment: "ps10"
question: 2
statement-page: "analysis-i/riemann-integration"
solution-page: "appendices/exercise-solutions"
---

Define

$$
f(x)=
    \begin{cases}
      -1,&x\le0,\\
      1,&x>0.
    \end{cases}
$$

Then this function is integrable over any interval $[a,b]$ (why?). Define

$$
F(x)=\int_0^x f(t)\,dt.
$$

1)  Find $F'(x)$ when $x\ne0$.

2)  Does $F'(0)$ exist? Why?

3)  Is it true that

    $$
    F(b)-F(a)=\int_a^b f(x)\,dx?
    $$

    Explain what you see.
