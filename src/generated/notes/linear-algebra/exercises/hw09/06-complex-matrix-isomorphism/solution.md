::::div{class="proof"}

*Solution.* **(i)** We first show that $f$ is linear over $\mathbb{R}$. Write $z_1=x_1+iy_1$ and $z_2=x_2+iy_2$.

:::div{class="pending-review"}

For any $s,t\in\mathbb{R}$, we have

$$
\begin{aligned}
        f(sz_1+tz_2)
          &=\begin{bmatrix}
              sx_1+tx_2&-(sy_1+ty_2)\\
              sy_1+ty_2&sx_1+tx_2
            \end{bmatrix}\\
          &=s f(z_1)+t f(z_2).
      \end{aligned}
$$

If $f(x+iy)=0$, the first column gives $x=y=0$. Hence $\ker f=\{0\}$, so $f$ is injective. Every matrix in the space denoted here by $\operatorname{so}(2)$ has the form

$$
\begin{bmatrix}a&-b\\b&a\end{bmatrix}=f(a+ib)
$$

for some $a,b\in\mathbb{R}$. Thus $f$ is also surjective.

:::

Being linear and bijective, $f$ is a real linear isomorphism.

To check multiplication, compute

$$
\begin{aligned}
      f(z_1)f(z_2)
        &=\begin{bmatrix}x_1&-y_1\\y_1&x_1\end{bmatrix}
          \begin{bmatrix}x_2&-y_2\\y_2&x_2\end{bmatrix}\\
        &=\begin{bmatrix}
            x_1x_2-y_1y_2&-x_1y_2-y_1x_2\\
            y_1x_2+x_1y_2&-y_1y_2+x_1x_2
          \end{bmatrix}.
    \end{aligned}
$$

The real and imaginary parts of $z_1z_2$ are $x_1x_2-y_1y_2$ and $x_1y_2+y_1x_2$, respectively. Thus the last matrix is $f(z_1z_2)$. ◻

::::
