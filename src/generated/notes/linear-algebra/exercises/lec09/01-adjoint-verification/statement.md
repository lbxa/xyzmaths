---
key: "lec09:adjoint-verification"
source: "problems/lec09/01-adjoint-verification/problem"
title: "Constructing the adjoint"
number: "10.1.2"
statement-page: "linear-algebra-i/adjoints-and-isometries"
solution-page: "appendices/exercise-solutions"
---

Let $E,F$ be orthonormal bases of finite-dimensional inner-product spaces $V,W$ over the same field, real or complex. Suppose $L:V\to W$ is linear and $L(E)=FM$. Define $K:W\to V$ by linearity and $K(F)=EM^*$. Verify that for every $v\in V$ and $w\in W$,

$$
(L(v),w)_W=(v,K(w))_V.
$$
