::::div{class="proof"}

*Solution.* The condition on $f''$ makes $f'$ nondecreasing. Indeed, if $u<v$ lie in $I$, the mean value theorem applied to $f'$ on $[u,v]$ gives some $c\in(u,v)$ for which

$$
f'(v)-f'(u)=f''(c)(v-u)\ge0.
$$

The theorem applies because $f'$ is differentiable on $I$ and hence continuous on $[u,v]$.

Set $m=\sum_{j=1}^{n}p_jx_j$. Since the weights are nonnegative and sum to $1$,

$$
\min_{1\le j\le n}x_j\le m\le\max_{1\le j\le n}x_j.
$$

Both endpoints belong to $I$, and $I$ is an interval, so $m\in I$. We will compare the value of $f$ at each $x_j$ with the tangent line at this common point $m$.

For any $x\in I$ with $x>m$, the mean value theorem gives $f(x)-f(m)=f'(c)(x-m)$ for some $c\in(m,x)$. As $f'$ is nondecreasing, $f'(c)\ge f'(m)$, and multiplication by $x-m>0$ gives $f(x)-f(m)\ge f'(m)(x-m)$. If $x<m$, the same theorem gives a point $c\in(x,m)$. Now $f'(c)\le f'(m)$, and multiplication by $x-m<0$ reverses this inequality, giving the same conclusion. Equality holds when $x=m$. Thus, for every $x\in I$,

:::div{id="eq:ps08:tangent-support" class="equation"}

$$
f(x)\ge f(m)+f'(m)(x-m).\tag{C.3}
$$

:::

Apply [Equation C.3](/notes/maths-analysis/appendices/exercise-solutions/#eq:ps08:tangent-support) with $x=x_j$, multiply by $p_j\ge0$, and sum over $j$. We obtain

$$
\begin{aligned}
      \sum_{j=1}^{n}p_jf(x_j)
        &\ge\sum_{j=1}^{n}p_jf(m)
          +f'(m)\sum_{j=1}^{n}p_j(x_j-m)\\
        &=f(m)+f'(m)\left(\sum_{j=1}^{n}p_jx_j
          -m\sum_{j=1}^{n}p_j\right)\\
        &=f(m).
    \end{aligned}
$$

Substituting the definition of $m$ proves the required inequality, including cases in which some weights are zero. ◻

::::
