:::div{class="proof"}

*Solution.* The two right angles in [Figure 10.5](/notes/linear-algebra/linear-algebra-i/adjoints-and-isometries/#fig:linear-algebra-i:adjoint-subspaces) represent (i) in $W$ and (ii) in $V$.

**(i)** We use the inner product to express perpendicularity and the adjoint to move $L$ from one argument to the other. Take $w\in\ker L^*$. Since $L^*(w)=0$, for every $v\in V$ we have

$$
(L(v),w)_W=(v,L^*(w))_V=(v,0)_V=0.
$$

Thus $w$ is perpendicular to every vector in the image of $L$, giving $\ker L^*\subseteq(\operatorname{im}L)^\perp$.

Conversely, take $w\in(\operatorname{im}L)^\perp$. For every $v\in V$ we have

$$
0=(L(v),w)_W=(v,L^*(w))_V.
$$

:span[In particular, we may choose $v=L^*(w)$. Then $\lVert L^*(w)\rVert_V^2=0$, so $L^*(w)=0$.]{class="pending-review"} Hence $w\in\ker L^*$. This proves the reverse inclusion and therefore $\ker L^*=(\operatorname{im}L)^\perp$.

**(ii)** Apply (i) to $L^*:W\to V$. We obtain

$$
\ker (L^*)^*=(\operatorname{im}L^*)^\perp.
$$

Since $(L^*)^*=L$, taking orthogonal complements in $V$ gives

$$
(\ker L)^\perp
      =\bigl((\operatorname{im}L^*)^\perp\bigr)^\perp
      =\operatorname{im}L^*.
$$

The last equality holds because $\operatorname{im}L^*$ is a subspace of the finite-dimensional inner-product space $V$. ◻

:::
