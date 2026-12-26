@version 2
@writeup "## Iran TST 2020 P10\n\nLet $\\triangle ABC$ be an isosceles triangle ($AB=AC$) with incenter $I$. Circle $\\omega$ passes through $C$ and $I$ and is tangent to $AI$. The circle $\\omega$ intersects $AC$ and circumcircle of $\\triangle ABC$ at $Q$ and $D$, respectively. Let $M$ be the midpoint of $AB$ and $N$ be the midpoint of $CQ$. Prove that $AD,MN$ and $BC$ are concurrent.\n"
@title "Iran TST 2020 P10"
# A circle tangent to an isosceles axis
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 2, problem 4.

# 2020 Team Selection Test, p. 15.

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 31/32)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
I = incenter(A, B, C)
ai = segment(A, I) [color=purple]
U = intersect(perp_bisector(C, I), perpendicular(I, line(A, I))) [hidden]
u = circle(U, I) [color=blue, label="ω"]
Q = intersect(line(A, C), u, other(C)) [label_angle=65, label_dist=11]
D = intersect(w, u, other(C))
M = midpoint(A, B)
N = midpoint(C, Q)
T = intersect(line(A, D), line(M, N)) [label="", color=teal]
at = segment(A, T) [color=teal]
mt = segment(M, T) [color=teal]
ct = segment(C, T) [color=teal]

claim BCT collinear
