::::div{class="proof"}

*Solution.* **(i)** The derivatives of sine and cosine repeat after four differentiations. In particular, for every integer $k\ge0$,

$$
\begin{aligned}
      \sin^{(2k)}(0)&=0,
      &\sin^{(2k+1)}(0)&=(-1)^k,\\
      \cos^{(2k)}(0)&=(-1)^k,
      &\cos^{(2k+1)}(0)&=0.
    \end{aligned}
$$

Here $\sin^{(j)}$ and $\cos^{(j)}$ denote derivatives of order $j$. These values give the Taylor series

:::div{id="eq:ps08:sine-series" class="equation"}

$$
\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots
      =\sum_{k=0}^{\infty}\frac{(-1)^k x^{2k+1}}{(2k+1)!},\tag{C.4}
$$

:::

and

:::div{id="eq:ps08:cosine-series" class="equation"}

$$
\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots
      =\sum_{k=0}^{\infty}\frac{(-1)^k x^{2k}}{(2k)!}.\tag{C.5}
$$

:::

Fix $x\in\mathbb{R}$. The series $\sum_{j=0}^{\infty}|x|^j/j!$ converges trivially when $x=0$. For $x\ne0$, its successive term ratio is $|x|/(j+1)\to0$, so it converges by the ratio test. Its terms therefore tend to zero.

For either $h=\sin$ or $h=\cos$, Taylor’s theorem gives

$$
h(x)=\sum_{j=0}^{N}\frac{h^{(j)}(0)}{j!}x^j+R_N(x),
    \qquad
    |R_N(x)|\le\frac{|x|^{N+1}}{(N+1)!}\longrightarrow0.
$$

The estimate holds because every derivative of $h$ has absolute value at most $1$ on the segment joining $0$ to $x$. Thus the Taylor polynomials converge to $h(x)$. Taking the odd-degree polynomials for sine and the even-degree polynomials for cosine proves [Equation C.4](/notes/maths-analysis/appendices/exercise-solutions/#eq:ps08:sine-series) and [Equation C.5](/notes/maths-analysis/appendices/exercise-solutions/#eq:ps08:cosine-series) for every real $x$.

**(ii)** The defining complex series is absolutely convergent because $|(ix)^n/n!|=|x|^n/n!$, whose sum was shown to converge in part (i). We may therefore separate the even and odd terms. Since $i^{2k}=(-1)^k$ and $i^{2k+1}=i(-1)^k$, we obtain

$$
\begin{aligned}
      e^{ix}
        &=\sum_{k=0}^{\infty}\frac{(-1)^k x^{2k}}{(2k)!}
          +i\sum_{k=0}^{\infty}\frac{(-1)^k x^{2k+1}}{(2k+1)!}\\
        &=\cos x+i\sin x.
    \end{aligned}
$$

This proves Euler’s formula for all $x\in\mathbb{R}$. ◻

::::
