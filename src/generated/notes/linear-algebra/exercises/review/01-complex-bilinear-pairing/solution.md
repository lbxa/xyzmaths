:::div{class="proof"}

*Solution.* **(i)** Fix $z=(z^1,z^2)\in\mathbb{C}^2$ and suppose that

$$
z^1w^1+z^2w^2=0\qquad\text{for every }w\in\mathbb{C}^2.
$$

Taking $w=(1,0)$ gives $z^1=0$, and taking $w=(0,1)$ gives $z^2=0$. Both conclusions hold for the same $z$, so $z=(0,0)$.

Conversely, if $z=(0,0)$, then for every $w\in\mathbb{C}^2$,

$$
Q(z,w)=0\cdot w^1+0\cdot w^2=0.
$$

**(ii)** Positive definiteness would require $Q(z,z)$ to be real and nonnegative, with equality only for $z=0$. Write $z^1=a+bi$ and $z^2=c+di$, where $a,b,c,d\in\mathbb{R}$. Substituting into the formula for $Q$ gives

$$
\begin{aligned}
      Q(z,z)&=(z^1)^2+(z^2)^2\\
            &=a^2+2abi-b^2+c^2+2cdi-d^2\\
            &=a^2+c^2-(b^2+d^2)+2(ab+cd)i.
    \end{aligned}
$$

We may choose $a=c=d=0$ and $b=1$. Then $Q(z,z)=-1$, so $Q$ is not positive definite. ◻

:::
