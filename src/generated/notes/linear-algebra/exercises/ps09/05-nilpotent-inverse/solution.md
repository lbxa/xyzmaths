::::::div{class="proof"}

*Solution.* **(i)** Recall that a geometric sum with first term $a_1$ and ratio $r\ne1$ is

$$
a_1+\cdots+a_n=a_1\frac{1-r^n}{1-r}.
$$

Taking $a_1=1$, $r=x$ and $n=k+1$, then multiplying by $1-x$, gives the polynomial identity

$$
(1-x)(1+x+\cdots+x^k)=1-x^{k+1}.
$$

We can now replace $x$ by $N$ and $1$ by $I$ without assuming that $I-N$ has an inverse. Since $N^{k+1}=0$,

$$
(I-N)(I+N+\cdots+N^k)=I-N^{k+1}=I.
$$

Reversing the order of multiplication, we obtain

$$
\begin{aligned}
      &(I+N+\cdots+N^k)(I-N)\\
      &\quad=(I+N+\cdots+N^k)\\
      &\qquad{}-(N+\cdots+N^k+N^{k+1})\\
      &\quad=I-N^{k+1}=I.
    \end{aligned}
$$

Each power from $N$ through $N^k$ occurs once with each sign. Thus $I-N$ is invertible, with

$$
(I-N)^{-1}=I+N+\cdots+N^k.
$$

Its inverse is itself invertible, with inverse $I-N$.

**(ii)** We want to write $M=I-N$, so we take

$$
N=I-M=\begin{bmatrix}0&-a&0\\0&0&-b\\0&0&0\end{bmatrix}.
$$

Each row of [Figure C.1](/notes/linear-algebra/appendices/exercise-solutions/#fig:ps09:nilpotent-column-chains) follows one basis vector as we apply $N$ repeatedly.

:::::div{class="margin-figure"}

::::figure{id="fig:ps09:nilpotent-column-chains"}

[![Each arrow applies N. Adding the first three terms in the bottom row gives e\_3-b e\_2+ab e\_1, the last column of M^\{-1\}.](/notes/linear-algebra/figures/nilpotent-column-chains.svg){.tikz-diagram}](/notes/linear-algebra/figures/nilpotent-column-chains.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.1. Each arrow applies $N$. Adding the first three terms in the bottom row gives $e_3-b e_2+ab e_1$, the last column of $M^{-1}$.

:::

::::

:::::

Taking successive powers, we obtain

$$
\begin{aligned}
      N^2&=\begin{bmatrix}0&-a&0\\0&0&-b\\0&0&0\end{bmatrix}
            \begin{bmatrix}0&-a&0\\0&0&-b\\0&0&0\end{bmatrix}\\
         &=\begin{bmatrix}0&0&ab\\0&0&0\\0&0&0\end{bmatrix},\\
      N^3&=\begin{bmatrix}0&0&ab\\0&0&0\\0&0&0\end{bmatrix}
            \begin{bmatrix}0&-a&0\\0&0&-b\\0&0&0\end{bmatrix}=0.
    \end{aligned}
$$

We may therefore take $k=2$ in (i), giving

$$
\begin{aligned}
      M^{-1}&=I+N+N^2\\
        &=I+\begin{bmatrix}0&-a&0\\0&0&-b\\0&0&0\end{bmatrix}
          +\begin{bmatrix}0&0&ab\\0&0&0\\0&0&0\end{bmatrix}\\
        &=\begin{bmatrix}1&-a&ab\\0&1&-b\\0&0&1\end{bmatrix}.
    \end{aligned}
$$

:::div{class="pending-review"}

To check the answer, call the last matrix $P$. Multiplying in both orders gives

$$
\begin{aligned}
        MP&=\begin{bmatrix}1&-a+a&ab-ab\\0&1&-b+b\\0&0&1\end{bmatrix}=I,\\
        PM&=\begin{bmatrix}1&a-a&-ab+ab\\0&1&b-b\\0&0&1\end{bmatrix}=I.
      \end{aligned}
$$

:::

This verifies that $P=M^{-1}$. ◻

::::::
