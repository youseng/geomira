@version 2
@writeup "## JOM 2026 P2\n\nSuppose acute $\\triangle ABC$ has circumcircle $\\Gamma$. Points $B'$ and $C'$ lie on minor arc $\\widehat{BC}$ of $\\Gamma$ such that $BB'\\parallel AC$ and $CC'\\parallel AB$. Let $E$ and $F$ be the feet of altitudes from $B$ to $AC$ and $C$ to $AB$. Suppose line $EF$ intersects $AC'$ at $X$ and $AB'$ at $Y$.\n\nProve that the line passing through the two intersections of the circumcircles of $\\triangle AEX$ and $\\triangle AFY$ also passes through the midpoint of $BC$.\n"
@title "JOM 2026 P2"
# Parallel chords and a line through two altitude feet
# Source: https://nghia71.github.io/contests/jom-2026#p2
# Day 1, January 8, 2026.

A = (-0.25, 5.625) [label_angle=115, label_dist=18]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ"]
B' = intersect(parallel(B, line(A, C)), Γ, on_arc(B, C, not A), other(B))
C' = intersect(parallel(C, line(A, B)), Γ, on_arc(B, C, not A), other(C))
bb = segment(B, B') [color=blue]
cc = segment(C, C') [color=teal]
E = foot(B, A, C)
F = foot(C, A, B)
be = segment(B, E) [color=gray, dash=dashed]
cf = segment(C, F) [color=gray, dash=dashed]
e = mark_right(B, E, C) [color=gray]
f = mark_right(C, F, B) [color=gray]
ef = segment(E, F)
ab = segment(A, B') [color=blue]
ac = segment(A, C') [color=teal]
X = intersect(line(E, F), ac) [label_angle=205, label_dist=9]
Y = intersect(line(E, F), ab) [label_angle=325, label_dist=8]
u = circumcircle(A, E, X) [color=teal]
v = circumcircle(A, F, Y) [color=blue]
T = intersect(u, v, other(A)) [label=""]
M = midpoint(B, C) [label=""]
at = line(A, T) [color=purple]

claim A, T, M collinear
