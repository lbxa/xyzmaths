---
key: "ps12:square-wave"
source: "problems/ps12/02-square-wave/problem"
title: "Fourier series of a square wave"
number: "9.2.10"
assignment: "ps12"
question: 2
statement-page: "analysis-i/fourier-analysis"
solution-page: "appendices/exercise-solutions"
---

Consider the $2\pi$-periodic basic square wave defined over the cell interval $[-\pi,\pi]$ by

$$
f(t)=
    \begin{cases}
      -1,&-\pi<t<0,\\
      1,&0<t<\pi,\\
      0,&t=-\pi,0,\pi.
    \end{cases}
$$

1)  Obtain the Fourier series expansion for $f(t)$.

2)  Plot $f(t)$ and the truncated (finite) Fourier series with $N$ oscillating modes for $N=4$ and $N=10$ in the same coordinate system for $-3\pi\le t\le3\pi$. Use a computer for this part.

3)  Use Parseval’s identity to establish the formula

    $$
    \sum_{\substack{n\ge1\\n\ \mathrm{odd}}}\frac1{n^2}
              =\frac{\pi^2}{8}.
    $$

Note that the series over odd integers converges faster than the full series in the Basel problem.
