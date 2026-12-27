@version 2
@writeup "## USAMO 2025 P4\n\nLet $H$ be the orthocenter of acute triangle $ABC$, let $F$ be the foot of the altitude from $C$ to $AB$, and let $P$ be the reflection of $H$ across $BC$. Suppose that the circumcircle of triangle $AFP$ intersects line $BC$ at two distinct points $X$ and $Y$. Prove that $C$ is the midpoint of $XY$.\n"
@title "USAMO 2025 P4"
# A circle through an altitude foot and a reflected orthocenter
# Source: https://artofproblemsolving.com/community/p34335844

A = (-0.5, 7.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
F = foot(C, A, B)
cf = segment(C, F) [color=teal]
m = mark_right(C, F, A) [color=teal]
h_0 = line(B, C) [hidden]
P = reflect(H, h_0)
hp = segment(H, P) [color=gray, dash=dashed]
w = circumcircle(A, F, P) [color=blue]
X = intersect(w, h_0, near(B))
Y = intersect(w, h_0, other(X))
xy = segment(X, Y) [color=purple]

claim C = midpoint(X, Y)
