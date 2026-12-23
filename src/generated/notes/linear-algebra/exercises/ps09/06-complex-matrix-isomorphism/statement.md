---
key: "ps09:complex-matrix-isomorphism"
source: "problems/ps09/06-complex-matrix-isomorphism/problem"
title: "Representing complex numbers by real matrices"
number: "7.4.1"
assignment: "ps09"
question: 6
statement-page: "linear-algebra-i/eigenvalues-and-diagonalization"
solution-page: "appendices/exercise-solutions"
---

Recall that $\mathbb{C}$ is a real vector space. Also, observe that

$$
\operatorname{so}(2)=
    \left\{\begin{bmatrix}a&-b\\b&a\end{bmatrix}
      : a,b\in\mathbb{R}\right\}
$$

is a real vector space.

Let $f:\mathbb{C}\to\operatorname{so}(2)$ be the map given by

$$
f(x+iy)=\begin{bmatrix}x&-y\\y&x\end{bmatrix}.
$$

:::list

1.  **(i)** (10 points) Show that $f$ is a linear isomorphism and also satisfies, for any $z_1=x_1+iy_1,z_2=x_2+iy_2\in\mathbb{C}$,

    $$
    f(z_1z_2)=f(z_1)f(z_2).
    $$

:::
