@version 2
@writeup "## IGO 2026 Advanced P2\n\nLet $ABC$ be a triangle with circumcircle $\\omega$, circumcenter $O$, and orthocenter $H$. Points $X$ and $Y$ lie on $\\omega$ such that $X, Y$, and $H$ are collinear and $XY \\parallel AO$. The lines $AX$ and $AY$ meet $BC$ at $P$ and $Q$, respectively. Prove that $A, O, P$, and $Q$ are concyclic.\n"
@title "IGO 2026 Advanced P2"
# A chord through the orthocenter parallel to AO

A = (-2.3, 6.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = circumcenter(A, B, C)
H = orthocenter(A, B, C)
o = segment(A, O) [color=teal]
l = parallel(H, line(A, O)) [hidden]
X = intersect(ω, l, along(-))
Y = intersect(ω, l, other(X))
h = segment(X, Y) [color=teal]
P = intersect(line(A, X), line(B, C)) [label_angle=180]
Q = intersect(line(A, Y), line(B, C)) [label_angle=315]
b = segment(P, B)
p = segment(A, P) [color=purple]
q = segment(A, Y) [color=purple]

claim AOPQ cyclic
