---
title: "Introduction"
group: "Front matter"
order: 5
page: "15"
---

# Introduction {id="ch:introduction-to-analysis" class="unnumbered"}

Analysis studies how infinite processes interact with arithmetic and geometry. A sequence may approach a value without reaching it, and a series may have a finite sum despite having infinitely many terms. Completeness explains why the limiting values required by these processes exist in the real numbers.

The distinction between existence and computation runs throughout this book. A proposed formula for a limit does not show that the sequence converges. A drawing may suggest that a curve reaches a value, while continuity and completeness provide the justification. We will repeatedly turn such suggestions into arguments by choosing a tolerance, bounding an error, and showing that the bound works wherever the conclusion requires it.

:::div{class="pending-review"}

The object we approximate changes as we go. At first we measure the distance between two numbers. A metric lets us ask the same questions about points in other spaces. For a series we estimate how much the sum can change when we add more terms.

Consider the exponential series. At a fixed input its sum is a number. Vary the input and we have a function. We will prove that this function is continuous, find its derivative and integrate it. Can we get those same answers by doing the calculus on finite sums and then taking a limit? That question leads to uniform convergence. Fourier series will give us a reason to measure errors by their mean square as well.

:::
