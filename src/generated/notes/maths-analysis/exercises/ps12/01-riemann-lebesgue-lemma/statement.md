---
key: "ps12:riemann-lebesgue-lemma"
source: "problems/ps12/01-riemann-lebesgue-lemma/problem"
title: "The Riemann--Lebesgue lemma"
number: "9.2.9"
assignment: "ps12"
question: 1
statement-page: "analysis-i/fourier-analysis"
solution-page: "appendices/exercise-solutions"
---

Let $f(t)$ be a $2\pi$-periodic function which is Riemann integrable. Prove that

$$
\lim_{n\to\infty}\int_{-\pi}^{\pi} f(t)\cos(nt)\,dt=0,\qquad
    \lim_{n\to\infty}\int_{-\pi}^{\pi} f(t)\sin(nt)\,dt=0.
$$

This statement is the Riemann–Lebesgue lemma. It is a fundamental result in Fourier analysis and is often used as a building block for proving pointwise convergence theorems for Fourier series. The intuition is that as $n$ becomes very large, the cosine and sine waves oscillate very rapidly, causing the positive and negative parts of the products $f(t)\cos(nt)$ and $f(t)\sin(nt)$ to cancel each other out almost completely in the integral.
