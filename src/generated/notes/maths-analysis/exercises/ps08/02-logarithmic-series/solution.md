::::div{class="proof"}

*Solution.* **(i)** Differentiating successively gives

$$
f'(x)=\frac{1}{1+x},\qquad
    f''(x)=-\frac{1}{(1+x)^2},\qquad
    f'''(x)=\frac{2}{(1+x)^3}.
$$

More generally, induction on $k$ gives

$$
f^{(k)}(x)=\frac{(-1)^{k-1}(k-1)!}{(1+x)^k},
    \qquad k\ge1.
$$

To verify the induction step, differentiating the expression for $f^{(k)}$ multiplies it by $-k/(1+x)$, which gives the expression with $k$ replaced by $k+1$. Since $f(0)=0$, the Taylor polynomial is

:::div{id="eq:ps08:log-polynomial" class="equation"}

$$
\begin{aligned}
      P_n(x)
        &=x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots
          +\frac{(-1)^{n-1}x^n}{n}\\
        &=\sum_{k=1}^{n}\frac{(-1)^{k-1}x^k}{k}.
    \end{aligned}\tag{C.1}
$$

:::

For $n=1$ or $n=2$, the expanded expression stops at its indicated degree. The function is smooth throughout $(-1,\infty)$, so Taylor’s theorem applies on the segment joining $0$ to any $x>-1$. If $x\ne0$, there is a point $\xi_{n,x}$ strictly between $0$ and $x$ such that

:::div{id="eq:ps08:log-lagrange-remainder" class="equation"}

$$
\begin{aligned}
      R_n(x)
        &:=f(x)-P_n(x)\\
        &=\frac{f^{(n+1)}(\xi_{n,x})}{(n+1)!}x^{n+1}\\
        &=\frac{(-1)^n x^{n+1}}
          {(n+1)(1+\xi_{n,x})^{n+1}}.
    \end{aligned}\tag{C.2}
$$

:::

At $x=0$, the remainder is zero.

**(ii)** First suppose $0<x\le1$. Since $\xi_{n,x}>0$, [Equation C.2](/notes/maths-analysis/appendices/exercise-solutions/#eq:ps08:log-lagrange-remainder) gives

$$
|R_n(x)|\le\frac{x^{n+1}}{n+1}\le\frac{1}{n+1}\longrightarrow0.
$$

This proves convergence on $[0,1]$, including the endpoint $x=1$.

Now fix $-1<x<0$ and put $r=-x\in(0,1)$. Differentiating $R_n(t)=\ln(1+t)-P_n(t)$ and using the finite geometric sum gives

$$
R_n'(t)=\frac1{1+t}-\sum_{k=0}^{n-1}(-t)^k
      =\frac{(-t)^n}{1+t},\qquad t>-1.
$$

For $t\in[x,0]$, we have $|t|\le r$ and $1+t\ge1-r>0$, so

$$
|R_n'(t)|\le\frac{r^n}{1-r}.
$$

Since $R_n(0)=0$, the mean value theorem on $[x,0]$ now gives

$$
|R_n(x)|\le |x|\frac{r^n}{1-r}
      =\frac{r^{n+1}}{1-r}\longrightarrow0.
$$

The limit follows because $r$ is fixed and less than $1$. Thus the Taylor polynomials converge to $f(x)$ for every $x\in(-1,0)$ as well.

To determine the full interval, consider the series terms outside it. If $x>1$, let $c_n=x^n/n$. Then

$$
\frac{c_{n+1}}{c_n}=x\frac{n}{n+1}\longrightarrow x>1.
$$

Choose a number $q$ with $1<q<x$. For all sufficiently large $n$, $c_{n+1}\ge q c_n$, so $c_n$ does not tend to zero. The Taylor series cannot converge there. At $x=-1$, its partial sums are $P_n(-1)=-\sum_{k=1}^{n}1/k$, which diverge to $-\infty$. For $x<-1$, the term magnitudes also fail to tend to zero, by the same ratio argument with $|x|$ in place of $x$. Thus the exact interval is

$$
\ln(1+x)=\sum_{k=1}^{\infty}\frac{(-1)^{k-1}x^k}{k},
    \qquad -1<x\le1.
$$

**(iii)** Substitute $x-1$ for the argument in the preceding identity. Since $-1<x-1\le1$ is equivalent to $0<x\le2$, we obtain

$$
\begin{aligned}
      \ln x
        &=(x-1)-\frac{(x-1)^2}{2}+\frac{(x-1)^3}{3}-\cdots\\
        &=\sum_{k=1}^{\infty}\frac{(-1)^{k-1}(x-1)^k}{k},
        \qquad 0<x\le2.
    \end{aligned}
$$

This is the Taylor series about $1$, with radius of convergence $1$ and interval of convergence $(0,2]$. ◻

::::
