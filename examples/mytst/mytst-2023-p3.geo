@version 2
@writeup "## Malaysian IMO TST 2023 P3\n\nLet $ABC$ be an acute triangle with $AB\\neq AC$. Let $D, E, F$ be the midpoints of the sides $BC$, $CA$, and $AB$ respectively, and $M, N$ be the midpoints of minor arc $BC$ not containing $A$ and major arc $BAC$ respectively. Suppose $W, X, Y, Z$ are the incenter, $D$-excenter, $E$-excenter, and $F$-excenter of triangle $DEF$ respectively.\n\nProve that the circumcircles of the triangles $ABC$, $WNX$, $YMZ$ meet at a common point.\n"
@title "Malaysian IMO TST 2023 P3"
# The arc midpoints and the centers of the medial triangle
# Source: https://artofproblemsolving.com/community/c6h3062608p27620755
# Day 1, April 29, 2023. Proposed by Ivan Chan Kai Chin.

A = (2.27, 4.45)
B = (-4, 0)
C = (4, 0) [label_angle=212, label_dist=10]
abc = polygon(A, B, C)
D = midpoint(B, C)
E = midpoint(C, A) [label_angle=142, label_dist=6]
F = midpoint(A, B)
def = polygon(D, E, F) [color=gray]
ω = circle(A, B, C) [color=blue]
M = intersect(ω, perp_bisector(B, C), opposite_side(A, line(B, C))) [color=blue, label_angle=255, label_dist=9]
N = intersect(ω, perp_bisector(B, C), other(M)) [color=blue]
W = incenter(D, E, F) [color=teal, label_angle=40, label_dist=8]
X = excenter(D, E, F) [color=teal]
Y = excenter(E, F, D) [color=purple, label_angle=180, label_dist=7]
Z = excenter(F, D, E) [color=purple, label_angle=335, label_dist=9]
μ = circle(W, N, X) [color=teal]
ν = circle(Y, M, Z) [color=purple]
T = intersect(ω, μ, other(N)) [color=purple, label=""]

claim T on ν
