@version 2
@writeup "## IMO 1989 P2\n\nIn an acute-angled triangle $ABC$ the internal bisector of angle $A$ meets the circumcircle of the triangle again at $A_1$. Points $B_1$ and $C_1$ are defined similarly. Let $A_0$ be the point of intersection of the line $AA_1$ with the external bisectors of angles $B$ and $C$. Points $B_0$ and $C_0$ are defined similarly. Prove that:\n\n(i) The area of the triangle $A_0B_0C_0$ is twice the area of the hexagon $AC_1BA_1CB_1$.\n\n(ii) The area of the triangle $A_0B_0C_0$ is at least four times the area of the triangle $ABC$.\n"
@title "IMO 1989 P2"
# An inscribed hexagon and the triangle of external bisectors

O = (0, 0) [hidden]
w = circle(O, 4) [color=gray]
A = on(w, 106)
B = on(w, 210)
C = on(w, 289)
abc = polygon(A, B, C)
A_1 = intersect(w, bisector(B, A, C), other(A))
B_1 = intersect(w, bisector(C, B, A), other(B)) [label_angle=345, label_dist=14]
C_1 = intersect(w, bisector(A, C, B), other(C))
hexagon = polygon(A, C_1, B, A_1, C, B_1) [color=teal, width=2]
A_0 = excenter(A, B, C)
B_0 = excenter(B, C, A)
C_0 = excenter(C, A, B)
outer = polygon(A_0, B_0, C_0) [color=blue]
a = segment(A, A_0) [color=gray, dash=dashed]
b = segment(B, B_0) [color=gray, dash=dashed]
c = segment(C, C_0) [color=gray, dash=dashed]
