---
key: "ps07:symmetric-differences"
source: "problems/ps07/04-symmetric-differences/problem"
title: "Symmetric difference formulas for derivatives"
number: "6.6.5"
assignment: "ps07"
question: 4
statement-page: "analysis-i/differentiation-and-applications"
solution-page: "appendices/exercise-solutions"
---

Let $f(x)$ be differentiable twice such that $f''(x)$ is also continuous.

:::list

1.  **(i)** Prove that

    $$
    f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x-h)}{2h}.
    $$

2.  **(ii)** Prove that

    $$
    f''(x)=\lim_{h\to0}
              \frac{f(x+h)+f(x-h)-2f(x)}{h^2}.
    $$

:::

(These formulas are very useful in numerical analysis. Hint: Are the limits of $0/0$ type?)
