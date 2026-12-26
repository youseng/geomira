@version 2
@writeup "## IGO 2016 Advanced P2\n\nIn acute-angled triangle $ABC$, altitude of $A$ meets $BC$ at $D$, and $M$ is midpoint of $AC$. Suppose that $X$ is a point such that $\\angle AXB = \\angle DXM =90^\\circ$ (assume that $X$ and $C$ lie on opposite sides of the line $BM$). Show that $\\angle XMB = 2\\angle MBC$.\n"
@title "IGO 2016 Advanced P2"
# Two right angles and a midpoint

A = (-2.1, 4.4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = foot(A, B, C)
M = midpoint(A, C)
s_1 = segment(A, D) [color=gray]
s_2 = segment(B, M) [color=purple]
X = intersect(diameter_circle(A, B), diameter_circle(D, M), other(D)) [label_angle=310, label_dist=13]
s_3 = segment(A, X) [color=teal]
s_4 = segment(B, X) [color=teal]
s_5 = segment(D, X) [color=blue]
s_6 = segment(M, X) [color=blue]
r_1 = mark_right(A, X, B) [color=teal]
r_2 = mark_right(D, X, M) [color=blue]

claim ∠(X, M, incenter(X, M, B)) = ∠MBC
