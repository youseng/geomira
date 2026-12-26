@version 2
@writeup "## China TST 2024 P6\n\nLet $m,n>2$ be integers. A closed regular $n$-gon region $\\mathcal T$ in the plane contains a closed regular $m$-gon region with side length $1$. Prove that any closed regular $m$-gon region $\\mathcal S$ in the plane with side length $\\cos\\frac{\\pi}{\\operatorname{lcm}(m,n)}$ can be translated into $\\mathcal T$. In other words, there exists a vector $\\vec\\alpha$ such that every point of $\\mathcal S$, translated by $\\vec\\alpha$, lies in $\\mathcal T$.\n\n(Polygonal regions include both the interior and the boundary.)\n"
@title "China TST 2024 P6"
# Two regular polygonal regions, illustrated with m = 4 and n = 6
# Source: https://pythagoras.eisatopon.gr/p/cnt.2024.2.6
# Day 2, Problem 6. Problem by Bin Wang.

O = (-0.9, 0) [hidden]
A = on(circle(O, 0.9), 12) [label="", color=blue]
B = rotate(A, O, 60) [label="", color=blue]
C = rotate(A, O, 120) [label="", color=blue]
D = rotate(A, O, 180) [label="", color=blue]
E = rotate(A, O, 240) [label="", color=blue]
F = rotate(A, O, 300) [label="", color=blue]
T = polygon(A, B, C, D, E, F) [color=blue, width=2]
name = text(midpoint(B, C), "T") [color=blue, label_angle=102, label_dist=17]
P = on(circle(O, 1/sqrt(2)), 64) [label=""]
Q = rotate(P, O, 90) [label=""]
R = rotate(P, O, 180) [label=""]
U = rotate(P, O, 270) [label=""]
p = polygon(P, Q, R, U)
unit = text(midpoint(R, U), "1") [label_angle=109, label_dist=17]
V = (1, 0) [hidden]
k = cos(15)
X = on(circle(V, k/sqrt(2)), 32) [label="", color=teal]
Y = rotate(X, V, 90) [label="", color=teal]
Z = rotate(X, V, 180) [label="", color=teal]
W = rotate(X, V, 270) [label="", color=teal]
S = polygon(X, Y, Z, W) [color=teal, width=2]
name_2 = text(midpoint(X, Y), "S") [color=teal, label_angle=77, label_dist=17]
s = text(midpoint(Z, W), "cos(π/12)") [color=teal, label_angle=257, label_dist=25]
