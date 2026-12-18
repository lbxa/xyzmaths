:::div{class="proof"}

*Solution.* When $n=1$, the two sides are both $a_1$. Suppose $n\ge2$. If at least one $a_j$ is zero, the product on the left is zero, whereas the average on the right is nonnegative, so the inequality holds.

It remains to consider $a_j>0$ for every $j$. Set

$$
x_j=a_j^{1/n},\qquad p_j=n,\qquad 1\le j\le n.
$$

Then $x_j>0$, $p_j>1$, and $\sum_{j=1}^{n}1/p_j=n/n=1$. All hypotheses of [Exercise 6.4.6](/notes/maths-analysis/analysis-i/differentiation-and-applications/#ex:ps08:young) are satisfied. Applying it gives

$$
(a_1\cdots a_n)^{1/n}
      =\prod_{j=1}^{n}a_j^{1/n}
      \le\sum_{j=1}^{n}\frac{(a_j^{1/n})^n}{n}
      =\frac{a_1+\cdots+a_n}{n}.
$$

Together with the zero and $n=1$ cases, this proves the inequality for all the stated inputs. ◻

:::
