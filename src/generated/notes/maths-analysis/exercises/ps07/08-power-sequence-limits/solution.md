::::div{class="proof"}

*Solution.* :span[In both parts we use $b^n=e^{n\ln b}$ for $b>0$. By continuity of the exponential, it suffices to find the finite limit of the exponent.]{class="pending-review"}

:::div{class="pending-review"}

In part (i), for fixed $x\in\mathbb{R}$ the base $1+x/n$ is positive once $n>|x|$. We can then write

$$
\left(1+\frac xn\right)^n=e^{n\ln(1+x/n)}.
$$

:::

Strictly, L’Hôpital’s rule is applied to the corresponding real-variable function, whose limit also determines the limit along integer $n$. Write $t$ for this real variable. The quotients below are of $0/0$ form as $t\to+\infty$. To use the finite-endpoint rule, set $s=1/t\to0^+$. The derivative ratio with respect to $s$ equals the displayed ratio with respect to $t$, because the common chain-rule factor $-1/s^2$ cancels.

Solving for the limit of the exponent gives

$$
\begin{aligned}
      \lim_{t\to+\infty}t\ln\left(1+\frac xt\right)
        &=\lim_{t\to+\infty}
          \frac{\ln(1+\frac xt)}{1/t}\\
        &\overset{\mathrm{L'H}}{=}\lim_{t\to+\infty}
          \frac{\frac{-x/t^2}{1+x/t}}{-1/t^2}\\
        &=\lim_{t\to+\infty}\frac{x}{1+x/t}\\
        &=x.
    \end{aligned}
$$

The denominator derivative $-1/t^2$ is nonzero, and the derivative ratio has the finite limit $x$. Restricting to $t=n$ therefore gives the required exponent limit. Hence

$$
e^{\lim_{n\to\infty}n\ln(1+\frac xn)}
      =\lim_{n\to\infty}\left(1+\frac xn\right)^n=e^x.
$$

:::div{class="pending-review"}

In part (ii), $\sin(\pi/n)\ge0$ for every positive integer $n$, so

$$
\left(1+\sin\frac\pi n\right)^n=e^{n\ln(1+\sin(\pi/n))}.
$$

:::

:span[For the resulting $0/0$ quotient, L’Hôpital’s rule gives]{class="pending-review"}

$$
\begin{aligned}
      \lim_{t\to+\infty}t\ln\left(1+\sin\frac\pi t\right)
        &=\lim_{t\to+\infty}
          \frac{\ln(1+\sin\frac\pi t)}{1/t}\\
        &\overset{\mathrm{L'H}}{=}\lim_{t\to+\infty}
          \frac{\frac1{1+\sin(\pi/t)}
            \cos(\frac\pi t)(-\frac\pi{t^2})}{-1/t^2}\\
        &=\lim_{t\to+\infty}
          \frac{\pi\cos(\pi/t)}{1+\sin(\pi/t)}\\
        &=\frac{\pi\cos(0)}{1+\sin(0)}\\
        &=\pi.
    \end{aligned}
$$

The denominator derivative is again nonzero, and the derivative ratio tends to $\pi$. Taking $t=n$ gives the same exponent limit for the sequence. Therefore, substituting this result into the original expression,

$$
\begin{aligned}
      \lim_{n\to\infty}\left(1+\sin\frac\pi n\right)^n
        &=e^{\lim_{n\to\infty}n\ln(1+\sin\frac\pi n)}\\
        &=e^\pi.
    \end{aligned}
$$

 ◻

::::
