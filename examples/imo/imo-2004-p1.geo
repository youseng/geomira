@version 2
@writeup "## IMO 2004 P1\n\nLet $ABC$ be an acute-angled triangle with $AB \\ne AC$. The circle with diameter $BC$ intersects the sides $AB$ and $AC$ at $M$ and $N$ respectively. Denote by $O$ the midpoint of the side $BC$. The bisectors of the angles $\\angle BAC$ and $\\angle MON$ intersect at $R$. Prove that the circumcircles of the triangles $BMR$ and $CNR$ have a common point lying on the side $BC$.\n"
@title "IMO 2004 P1"
# Two angle bisectors and a pair of circumcircles

A = (-3, 4.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = midpoint(B, C)
ω = circle(O, B) [color=gray]
# Keep ABC acute, with AB different from AC.
M = foot(C, A, B)
N = foot(B, A, C) [label_angle=115, label_dist=11]
om = segment(O, M) [color=gray]
on_1 = segment(O, N) [color=gray]
R = intersect(bisector(B, A, C), bisector(M, O, N))
ar = segment(A, R) [color=purple]
or_1 = segment(O, R) [color=purple]
u = circumcircle(B, M, R) [color=blue]
v = circumcircle(C, N, R) [color=teal]
T = intersect(u, v, other(R)) [label_angle=270, label_dist=10]

claim on(M, segment(A, B))
claim on(N, segment(A, C))
claim on(T, segment(B, C))
