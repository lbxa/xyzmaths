---
key: "ps11:trigonometric-completeness"
source: "problems/ps11/06-trigonometric-completeness/problem"
title: "Completeness of the trigonometric system"
number: "9.1.9"
assignment: "ps11"
question: 6
statement-page: "analysis-i/fourier-analysis"
solution-page: "appendices/exercise-solutions"
---

Let $f(t)$ be a $2\pi$-periodic continuous function. Show that if

$$
\begin{aligned}
    \int_0^{2\pi} f(t)\sin(nt)\,dt&=0,\\
    \int_0^{2\pi} f(t)\cos(nt)\,dt&=0,
      \qquad n=0,1,2,\ldots,
  
\end{aligned}
$$

then $f(t)=0$ for all $t$.

*Hint.* Use the Stone–Weierstrass theorem, so that any $2\pi$-periodic continuous function can be approximated uniformly by a sequence of trigonometric polynomials of the form

$$
p_n(t)=\sum_{m=0}^n(a_m\cos(mt)+b_m\sin(mt)).
$$
