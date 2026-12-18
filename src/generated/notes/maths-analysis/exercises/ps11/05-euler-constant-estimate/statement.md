---
key: "ps11:euler-constant-estimate"
source: "problems/ps11/05-euler-constant-estimate/problem"
title: "An estimate for Euler's constant"
number: "7.5.29"
assignment: "ps11"
question: 5
statement-page: "analysis-i/riemann-integration"
solution-page: "appendices/exercise-solutions"
---

Define

$$
\gamma_n(\alpha)=\sum_{k=1}^n\frac1k-\ln(n+\alpha),
    \qquad \alpha\ge0.
$$

1)  Prove that

    $$
    \lim_{n\to\infty}\gamma_n(\alpha)=\gamma,
    $$

    for any $\alpha$, where $\gamma$ is Euler’s constant.

2)  More precisely, establish the Euler-type estimate

    $$
    \begin{aligned}
            \gamma_n(\alpha)&=H_n-\ln(n+\alpha)\\
              &=H_n-\ln n-\frac{\alpha}{n}
                +\frac{\alpha^2}{2n^2}-\frac{\alpha^3}{3n^3}+\cdots,
          
    \end{aligned}
    $$

    where $H_n=\sum_{k=1}^n 1/k$ is the $n$-term harmonic sum and $n>\alpha$.

    *Hint.* Use the Taylor expansion for $\ln(1+x)$ when $|x|<1$.
