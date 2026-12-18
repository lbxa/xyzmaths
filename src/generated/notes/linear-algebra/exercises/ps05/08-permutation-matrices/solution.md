:::div{class="proof"}

*Solution.* **(i)** :span[Suppose]{style="color: red"} a matrix $P_\sigma$ is a permutation matrix where $c_k=e_{\sigma(k)}$. Since $\sigma:\{1,\ldots,n\}\to\{1,\ldots,n\}$ is bijective, $\sigma(1),\ldots,\sigma(n)$ will be distinct and :span[exhaust]{style="color: red"} $\{1,\ldots,n\}$. :span[Each column is a standard basis vector, so it contains a single $1$ in row $\sigma(k)$ and zeros elsewhere. Thus every column contains exactly one $1$. Since each row index occurs exactly once among $\sigma(1),\ldots,\sigma(n)$, every row also contains exactly one $1$.]{style="color: red"}

Conversely, consider :span[an $n\times n$ matrix]{style="color: red"} $P$ where every entry is $1$ or $0$ and there is exactly one $1$ in each row and column. For each column $k$, there exists :span[a unique index]{style="color: red"} $\sigma(k)$ :span[giving the row containing its $1$. Hence]{style="color: red"}

$$
c_k=e_{\sigma(k)}.
$$

No two columns can have their $1$ in the same row, so $\sigma$ is injective. :span[An injective map from a finite set to itself is also surjective, so $\sigma$ is bijective.]{style="color: red"} Thus $\sigma\in S_n$ and

$$
P=\begin{bmatrix}e_{\sigma(1)}&\ldots&e_{\sigma(n)}\end{bmatrix}
    =P_\sigma.
$$

Therefore $P$ is a permutation matrix if and only if every entry is $0$ or $1$ with exactly one $1$ in each row and column.

**(ii)** We know that when we multiply a matrix $M$ by a basis vector it produces :span[the corresponding column]{style="color: red"}, $Me_i=c_i$. :span[Matrix multiplication acts separately on each column of the matrix on the right.]{style="color: red"} Multiplying $M$ by the matrix of basis vector columns therefore gives

$$
M\begin{bmatrix}e_1\mid\ldots\mid e_n\end{bmatrix}
    =\begin{bmatrix}c_1\mid\ldots\mid c_n\end{bmatrix}.
$$

:span[Applying the same rule to the permuted basis columns gives]{style="color: red"}

$$
\begin{aligned}
  M\begin{bmatrix}e_{\sigma(1)}\mid\ldots\mid e_{\sigma(n)}\end{bmatrix}
    &=\textcolor{red}{\begin{bmatrix}Me_{\sigma(1)}\mid\ldots\mid
      Me_{\sigma(n)}\end{bmatrix}}\\
    &=\begin{bmatrix}c_{\sigma(1)}\mid\ldots\mid c_{\sigma(n)}\end{bmatrix}.
\end{aligned}
$$

Since $P_\sigma=\begin{bmatrix}e_{\sigma(1)}\mid\ldots\mid
e_{\sigma(n)}\end{bmatrix}$,

$$
MP_\sigma=\begin{bmatrix}c_{\sigma(1)}\mid\ldots\mid
    c_{\sigma(n)}\end{bmatrix}.
$$

**(iii)** In terms of :span[the standard basis vectors]{style="color: red"}, we can write any $v\in\mathbb{R}^n$ as

$$
v=v^1e_1+\ldots+v^ne_n.
$$

Now applying $P_\sigma$ to both sides and using linearity,

$$
\begin{aligned}
  P_\sigma v&=P_\sigma(v^1e_1+\ldots+v^ne_n)\\
    &=v^1P_\sigma e_1+\ldots+v^nP_\sigma e_n.
\end{aligned}
$$

Focusing on each $k$-th term $P_\sigma e_k$, we know that right-multiplying by the $k$-th basis vector produces the $k$-th column. :span[By the definition of $P_\sigma$, this gives]{style="color: red"}

$$
P_\sigma e_k=\textcolor{red}{e_{\sigma(k)}}.
$$

:span[Substituting this identity into the linear combination gives]{style="color: red"}

$$
\begin{aligned}
  \textcolor{red}{P_\sigma v}
    &=v^1e_{\sigma(1)}+\ldots+v^n\textcolor{red}{e_{\sigma(n)}}\\
    &=\sum_{k=1}^n v^ke_{\sigma(k)}.
\end{aligned}
$$

Thus, $P_\sigma$ defines the linear map that permutes the coordinates of $v$ according to $\sigma$, :span[moving]{style="color: red"} the coefficient $v^k$ from the $k$-th coordinate to the $\sigma(k)$-th coordinate. :span[Equivalently, the $i$-th output coordinate comes from the input index $k$ satisfying $\sigma(k)=i$, so]{style="color: red"}

$$
\textcolor{red}{(P_\sigma v)^i=v^{\sigma^{-1}(i)}.}
$$

**(iv)** :span[Fix any $k\in\{1,\ldots,n\}$.]{style="color: red"} It was proven in part (iii) that

$$
P_\tau e_k=e_{\tau(k)}.
$$

:span[Applying $P_\sigma$ and using its action on standard basis vectors gives]{style="color: red"}

$$
\begin{aligned}
  P_\sigma P_\tau e_k&=P_\sigma e_{\tau(k)}\\
    &=e_{\sigma(\tau(k))}.
\end{aligned}
$$

:span[On the other hand, the composition satisfies $(\sigma\circ\tau)(k)=\sigma(\tau(k))$, so]{style="color: red"}

$$
\begin{aligned}
  P_{\sigma\circ\tau}e_k
    &=\textcolor{red}{e_{(\sigma\circ\tau)(k)}}\\
    &=e_{\sigma(\tau(k))}.
\end{aligned}
$$

:span[Thus $P_{\sigma\circ\tau}e_k=P_\sigma P_\tau e_k$ for every $k$. Every vector is a linear combination of the standard basis vectors, so linearity implies that the two matrices act identically on every vector. Therefore,]{style="color: red"}

$$
P_{\sigma\circ\tau}=P_\sigma P_\tau.
$$

**(v)** The determinant of :span[$P_\sigma$]{style="color: red"} is :span[the value of the normalized antisymmetric multilinear function $D$ on its columns. Here $c_k=e_{\sigma(k)}$, so]{style="color: red"}

$$
\begin{aligned}
  \textcolor{red}{\det(P_\sigma)}&=D(c_1,\ldots,c_n)\\
    &=D(e_{\sigma(1)},\ldots,e_{\sigma(n)}).
\end{aligned}
$$

:span[Each column is already a standard basis vector, so there is just one basis-vector value to evaluate. Since $\sigma$ is bijective, these inputs are distinct.]{style="color: red"}

:span[Choose a decomposition $\sigma=\tau_1\circ\cdots\circ\tau_r$ into $r$ transpositions.]{style="color: red"} Whenever two :span[inputs are interchanged in an antisymmetric multilinear function]{style="color: red"}, a factor of $-1$ is produced. :span[Applying the transpositions in this decomposition rearranges $(e_1,\ldots,e_n)$ into $(e_{\sigma(1)},\ldots,e_{\sigma(n)})$, contributing a factor of $(-1)^r$. Normalization gives $D(e_1,\ldots,e_n)=1$, and the definition of the sign gives $\varepsilon(\sigma)=(-1)^r$. Hence,]{style="color: red"}

$$
\begin{aligned}
  D(e_{\sigma(1)},\ldots,e_{\sigma(n)})
    &=\textcolor{red}{(-1)^r}D(e_1,\ldots,e_n)\\
    &=\textcolor{red}{(-1)^r\cdot1}\\
    &=\varepsilon(\sigma).
\end{aligned}
$$

:span[Therefore, $\det(P_\sigma)=\varepsilon(\sigma)$.]{style="color: red"} ◻

:::
