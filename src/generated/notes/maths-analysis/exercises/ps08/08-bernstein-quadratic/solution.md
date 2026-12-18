:::div{class="proof"}

*Solution.* Fix $n\ge1$ and $x\in[0,1]$, and write

$$
b_{n,k}(x)=\binom{n}{k}x^k(1-x)^{n-k}.
$$

By [Equation C.6](/notes/maths-analysis/appendices/exercise-solutions/#eq:ps08:bernstein-definition), $P_n(x)=\sum_{k=0}^{n}(k/n)^2b_{n,k}(x)$. The binomial theorem gives

$$
\sum_{k=0}^{n}b_{n,k}(x)=(x+(1-x))^n=1.
$$

Expanding the square in the second supplied identity and using the first identity therefore gives

$$
\begin{aligned}
      \frac{x(1-x)}n
        &=\sum_{k=0}^{n}\left(\frac{k}{n}-x\right)^2b_{n,k}(x)\\
        &=P_n(x)-2x\sum_{k=0}^{n}\frac{k}{n}b_{n,k}(x)
          +x^2\sum_{k=0}^{n}b_{n,k}(x)\\
        &=P_n(x)-2x^2+x^2=P_n(x)-x^2.
    \end{aligned}
$$

Hence, for every $n\ge1$,

$$
P_n(x)=x^2+\frac{x(1-x)}{n}.
$$

Since $x(1-x)\ge0$ on $[0,1]$, the Bernstein polynomial lies above $f$ there, and the absolute error is exactly

$$
E_n(x)=\left|x^2-\left(x^2+\frac{x(1-x)}{n}\right)\right|
      =\frac{x(1-x)}{n}.
$$

Finally,

$$
x(1-x)=\frac14-\left(x-\frac12\right)^2\le\frac14,
    \qquad x\in[0,1].
$$

The upper bound is attained at $x=1/2$, so

$$
\sup_{x\in[0,1]}E_n(x)=\frac1{4n}\longrightarrow0.
$$

More explicitly, given $\varepsilon>0$, choose an integer $N>1/(4\varepsilon)$. For every $n\ge N$ and every $x\in[0,1]$, we then have $E_n(x)\le1/(4n)\le1/(4N)<\varepsilon$. This proves uniform convergence on $[0,1]$. ◻

:::
