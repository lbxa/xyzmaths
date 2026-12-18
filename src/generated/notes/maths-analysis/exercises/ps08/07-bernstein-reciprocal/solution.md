::::div{class="proof"}

*Solution.* The Bernstein polynomial of order $n\ge1$ of a function $f$ on $[0,1]$ is

:::div{id="eq:ps08:bernstein-definition" class="equation"}

$$
P_n(x)=\sum_{k=0}^{n}f\left(\frac{k}{n}\right)
      \binom{n}{k}x^k(1-x)^{n-k}.\tag{C.6}
$$

:::

Here the coefficients use values of $f$ at the equally spaced points $k/n$. For the present function and $n=4$, these values are

$$
\begin{aligned}
      f(0)&=1,& f\left(\frac14\right)&=\frac45,
      &f\left(\frac12\right)&=\frac23,\\
      f\left(\frac34\right)&=\frac47,&f(1)&=\frac12.
    \end{aligned}
$$

The binomial coefficients for $n=4$ are $1$, $4$, $6$, $4$, and $1$. Substitution in [Equation C.6](/notes/maths-analysis/appendices/exercise-solutions/#eq:ps08:bernstein-definition) gives

$$
\begin{aligned}
      P_4(x)
        &=(1-x)^4+\frac{16}{5}x(1-x)^3+4x^2(1-x)^2\\
        &\qquad+\frac{16}{7}x^3(1-x)+\frac12x^4.
    \end{aligned}
$$

Expanding and collecting powers of $x$ gives

$$
P_4(x)=1-\frac45x+\frac25x^2-\frac4{35}x^3+\frac1{70}x^4.
$$

 ◻

::::
