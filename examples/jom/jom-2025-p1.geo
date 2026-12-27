@version 2
@writeup "## JOM 2025 P1\n\nLet $ABC$ be a triangle with $AB<AC$ and with its incircle touching the sides $AB$ and $BC$ at $M$ and $J$ respectively. A point $D$ lies on the extension of $AB$ beyond $B$ such that $AD=AC$. Let $O$ be the midpoint of $CD$. Prove that the points $J$, $O$, $M$ are collinear.\n"
@title "JOM 2025 P1"
# Two incircle contacts and a midpoint
# Keep AB shorter than AC so D lies beyond B.
# Source: https://artofproblemsolving.com/community/c6h3487818p33838038

A = (-3, 5)
B = (-4, 0)
C = (4, 0)
bc = segment(B, C)
w = incircle(A, B, C) [color=teal]
I = center(w) [hidden]
M = foot(I, A, B) [label_angle=195, label_dist=9]
J = foot(I, B, C)
assume AB < AC
D = intersect(ray(A, B), circle(A, C), along(+))
ad = segment(A, D) [color=blue]
ac = segment(A, C) [color=blue]
u = mark_segment(A, D) [color=blue]
v = mark_segment(A, C) [color=blue]
cd = segment(C, D)
O = midpoint(C, D) [label_angle=250, label_dist=8]
c = mark_segment(C, O, 2) [color=gray]
d = mark_segment(D, O, 2) [color=gray]
mo = segment(M, O) [color=purple]

claim J, O, M collinear
