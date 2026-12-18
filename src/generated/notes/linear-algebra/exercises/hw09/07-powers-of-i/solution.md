::::::div{class="proof"}

*Solution.* Write $n=j+4k$ with $j\in\{0,1,2,3\}$ and $k\ge0$. Since $i^4=1$, we have

$$
i^n=i^{j+4k}=i^j(i^4)^k=i^j.
$$

For $n\ge1$, applying the multiplicative property established in [Exercise 7.4.1](/notes/linear-algebra/linear-algebra-i/eigenvalues-and-diagonalization/#ex:hw09:complex-matrix-isomorphism) gives

$$
\begin{aligned}
      (f(i))^n
        &=\underbrace{f(i)\cdots f(i)}_{n\text{ factors}}\\
        &=f\bigl(\underbrace{i\cdots i}_{n\text{ factors}}\bigr)\\
        &=f(i^n)=f(i^j).
    \end{aligned}
$$

For $n=0$, we have $(f(i))^0=I=f(1)=f(i^0)$, so the identity holds for every nonnegative integer $n$.

The first column of $f(i^j)$ gives the coordinates of $i^j$ in [Figure C.2](/notes/linear-algebra/appendices/exercise-solutions/#fig:hw09:powers-of-i).

:::::div{class="margin-figure"}

::::figure{id="fig:hw09:powers-of-i"}

[![Multiplication by i sends x+iy to -y+ix. The matrix f(i) makes the same quarter-turn, sending (x,y)^T to (-y,x)^T.](/notes/linear-algebra/figures/powers-of-i.svg){.tikz-diagram}](/notes/linear-algebra/figures/powers-of-i.svg "Open original SVG"){.diagram-link data-astro-reload=""}

:::figcaption

Figure C.2. Multiplication by $i$ sends $x+iy$ to $-y+ix$. The matrix $f(i)$ makes the same quarter-turn, sending $(x,y)^T$ to $(-y,x)^T$.

:::

::::

:::::

The four possible remainders give

$$
\begin{aligned}
      i^{4k}&=1,  & (f(i))^{4k}&=f(1)=\begin{bmatrix}1&0\\0&1\end{bmatrix},\\[4pt]
      i^{4k+1}&=i,& (f(i))^{4k+1}&=f(i)=\begin{bmatrix}0&-1\\1&0\end{bmatrix},\\[4pt]
      i^{4k+2}&=-1,& (f(i))^{4k+2}&=-f(1)=\begin{bmatrix}-1&0\\0&-1\end{bmatrix},\\[4pt]
      i^{4k+3}&=-i,& (f(i))^{4k+3}&=-f(i)=\begin{bmatrix}0&1\\-1&0\end{bmatrix}.
    \end{aligned}
$$

Thus both $i^n$ and $(f(i))^n$ are periodic with period four. ◻

::::::
