---
key: "ps12:rectified-sine"
source: "problems/ps12/03-rectified-sine/problem"
title: "Fourier series of a half-wave rectified sine"
number: "9.2.11"
assignment: "ps12"
question: 3
statement-page: "analysis-i/fourier-analysis"
solution-page: "appendices/exercise-solutions"
---

The half-wave rectified sine wave is defined over $[-\pi,\pi]$ by

$$
f(t)=
    \begin{cases}
      \sin t,&0\le t\le\pi,\\
      0,&-\pi<t<0.
    \end{cases}
$$

Extend it $2\pi$-periodically.

1)  Obtain the Fourier series expansion for $f(t)$.

2)  Plot $f(t)$ and the truncated (finite) Fourier series with $N$ oscillating modes for $N=4$ and $N=10$ in the same coordinate system for $-3\pi\le t\le3\pi$.

3)  Find the Parseval identity.

4)  Use the fact that the Fourier series of $f(t)$ converges everywhere to $f(t)$ to establish the approximation formula for $\pi$,

    $$
    \pi=2+\sum_{n=1}^\infty\frac{4(-1)^{n+1}}{4n^2-1}.
    $$

    *Hint.* Compare the values of $f(t)$ and its Fourier series at $t=\pi/2$.
