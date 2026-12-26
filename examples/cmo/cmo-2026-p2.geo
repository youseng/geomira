@version 2
@writeup "## CMO 2026 P2\n\nLet convex quadrilateral $ABCD$ be inscribed in a circle with center $O$ and radius $1$ and satisfy $\\angle ABC<\\angle BCD<90^\\circ$. Let $P$ be the intersection of lines $BA$ and $CD$, and $Q$ be the intersection of diagonals $AC$ and $BD$. Suppose there exists a point $K$ on segment $BC$ such that $P,A,K,D$ are concyclic, and $KB\\cdot KC=\\frac12 OP^2$. The line perpendicular to $BC$ and passing through $Q$ intersects line $OP$ at point $T$.\n\n(1) Find all possible values of $OP$.\n\n(2) Find all possible values of $TB+TC$.\n"
@title "CMO 2026 P2"
# A cyclic quadrilateral and a second circle through a point of its base
# Source: https://artofproblemsolving.com/community/c6h3723339
# 41st CMO, held in November 2025.

O = (0, 0)
ω = circle(O, 1) [color=blue]
U = on(ω, -30) [hidden]
V = rotate(U, O, 60) [hidden]
P = intersect(perp(U, line(U, O)), perp(V, line(V, O)))
K = midpoint(O, P) [color=teal, label_angle=225]
B = on(ω, 66)
C = intersect(ω, line(B, K), other(B))
A = intersect(ω, line(B, P), other(B))
D = intersect(ω, line(C, P), other(C)) [label_angle=345, label_dist=12]
abcd = polygon(A, B, C, D)
pa = segment(P, A) [dash=dashed]
pd = segment(P, D) [dash=dashed]
ac = segment(A, C)
bd = segment(B, D)
Q = intersect(ac, bd) [label_angle=155, label_dist=8]
u = circumcircle(P, A, D) [color=teal]
g = perp(Q, line(B, C)) [hidden]
T = intersect(g, line(O, P)) [color=purple]
ot = segment(O, T) [color=purple]
H = foot(Q, B, C) [hidden]
qt = segment(H, T) [color=purple]
r = mark_right(Q, H, C) [color=purple]
tb = segment(T, B) [dash=dashed, color=gray]
tc = segment(T, C) [dash=dashed, color=gray]
