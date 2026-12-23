::::div{class="proof"}

*Solution.* **(i)** A quadratic $f(t)=at^2+bt+c$ with $a>0$ is an upward-opening parabola and has a unique minimum. By bilinearity and symmetry of the real inner product,

$$
\begin{aligned}
      f(t)&=|v-tw|^2=(v-tw,v-tw)\\
        &=(v,v)-t(v,w)-t(w,v)+t^2(w,w)\\
        &=(w,w)t^2-2(v,w)t+(v,v).
    \end{aligned}
$$

Since $w\ne0$, positive definiteness gives $a=(w,w)>0$. Thus $f$ has a unique minimum.

**(ii)** :span[To complete the square, factor $a$ out of the first two terms. Half the coefficient of $t$ inside the parentheses is $b/(2a)$, so we add and subtract its square to obtain]{class="pending-review"}

$$
\begin{aligned}
      f(t)&=a\left(t^2+\frac{b}{a}t
        +\left(\frac{b}{2a}\right)^2
        -\left(\frac{b}{2a}\right)^2\right)+c\\
        &=a\left(\left(t+\frac{b}{2a}\right)^2
          -\left(\frac{b}{2a}\right)^2\right)+c\\
        &=a\left(t+\frac{b}{2a}\right)^2
          +\left(c-\frac{b^2}{4a}\right).
    \end{aligned}
$$

:span[Since $a>0$, $f$ is smallest exactly when $t+b/(2a)=0$. This gives]{class="pending-review"}

$$
t_{\min}=-\frac{b}{2a},\qquad
    f_{\min}=c-\frac{b^2}{4a}.
$$

Substituting $a=(w,w)$, $b=-2(v,w)$, and $c=(v,v)$ yields

$$
t_{\min}=\frac{(v,w)}{(w,w)},\qquad
    f_{\min}=(v,v)-\frac{(v,w)^2}{(w,w)}.
$$

**(iii)** First suppose $w\ne0$. The preceding calculation also applies when $v=0$. Positive definiteness gives

$$
f(t)=|v-tw|^2\ge0\qquad\text{for every }t\in\mathbb{R}.
$$

Thus its global minimum satisfies

$$
f_{\min}=(v,v)-\frac{(v,w)^2}{(w,w)}\ge0.
$$

Since $(w,w)>0$, multiplying by $(w,w)$ gives

$$
(v,w)^2\le(v,v)(w,w).
$$

:::div{class="pending-review"}

Equality holds exactly when $f_{\min}=0$. In that case $|v-t_{\min}w|^2=0$, so positive definiteness gives $v=t_{\min}w$. Conversely, if $v=sw$, then $f(s)=0$. Since $f$ is nonnegative, its minimum is zero.

:::

If instead $w=sv$, our assumption $w\ne0$ forces $s\ne0$. Then $v=s^{-1}w$, so the same argument applies.

Finally, if $w=0$, bilinearity gives $(v,0)=0$ and $(0,0)=0$, so

$$
(v,w)^2=0=(v,v)(w,w).
$$

Equality holds, and the required alternative $w=sv$ is satisfied by $s=0$. This completes the inequality and its equality characterization for all $v,w\in V$. ◻

::::
