@version 2
@writeup "## USA TSTST 2022 P6\n\nLet $O$ and $H$ be the circumcenter and orthocenter, respectively, of an acute scalene triangle $ABC$. The perpendicular bisector of $\\overline{AH}$ intersects $\\overline{AB}$ and $\\overline{AC}$ at $X_A$ and $Y_A$ respectively. Let $K_A$ denote the intersection of the circumcircles of triangles $OX_AY_A$ and $BOC$ other than $O$. Define $K_B$ and $K_C$ analogously by repeating this construction two more times. Prove that $K_A, K_B, K_C$, and $O$ are concyclic.\n"
@title "USA TSTST 2022 P6"
# Three pairs of circles from the orthocenter and circumcenter
# Source: https://web.evanchen.cc/exams/TSTST-2022.pdf

@layer fromB [visible=false]
@layer fromC [visible=false]
A = (-2.5, 8.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [label_angle=115, label_dist=8]
H = orthocenter(A, B, C)
p_A = perp_bisector(A, H) [color=gray, dash=dashed]
X_A = intersect(p_A, segment(A, B))
Y_A = intersect(p_A, segment(A, C))
u_A = circumcircle(O, X_A, Y_A) [color=teal]
v_A = circumcircle(B, O, C) [color=blue]
K_A = intersect(u_A, v_A, other(O)) [label_angle=295]
p_B = perp_bisector(B, H) [color=gray, dash=dashed, layers=fromB]
X_B = intersect(p_B, segment(B, C)) [layers=fromB]
Y_B = intersect(p_B, segment(B, A)) [layers=fromB]
u_B = circumcircle(O, X_B, Y_B) [color=teal, layers=fromB]
v_B = circumcircle(C, O, A) [color=blue, layers=fromB]
K_B = intersect(u_B, v_B, other(O))
p_C = perp_bisector(C, H) [color=gray, dash=dashed, layers=fromC]
X_C = intersect(p_C, segment(C, A)) [layers=fromC]
Y_C = intersect(p_C, segment(C, B)) [layers=fromC]
u_C = circumcircle(O, X_C, Y_C) [color=teal, layers=fromC]
v_C = circumcircle(A, O, B) [color=blue, layers=fromC]
K_C = intersect(u_C, v_C, other(O))
w = circumcircle(K_A, K_B, K_C) [color=purple]

claim K_A, K_B, K_C, O cyclic
