@version 2
@writeup "## ISL 2025 G5\n\nLet $ABCD$ be a convex quadrilateral with $\\angle ADC>90^\\circ$. Suppose that points $X$ and $Y$ lie on diagonal $AC$ such that $\\angle ADX=\\angle YDC=90^\\circ,\\angle CAD=\\angle CBX$, and $\\angle DCA=\\angle YBA$. Let $O$ be the circumcentre of triangle $BXY$. Suppose point $R\\ne O$ lies on the perpendicular bisector of $AC$ such that lines $OR$ and $AC$ are parallel.\n\nProve that line $RO$ bisects angle $\\angle DRB$.\n"
@title "ISL 2025 G5"
# Other circle intersection
# Choose the other position of B. Keep the quadrilateral convex, X and Y inside AC, and R distinct from O. Check both ordinary angles.

A = (-5, 0)
C = (5, 0)
D = (1.6, 2.3)
X = intersect(line(A, C), perp(D, line(A, D)))
Y = intersect(line(A, C), perp(D, line(C, D))) [label_angle=180, label_dist=10]
u = intersect(perp_bisector(C, X), perp(C, line(C, rotate(X, C, -angle(C, A, D))))) [hidden]
v = intersect(perp_bisector(A, Y), perp(A, line(A, rotate(Y, A, angle(D, C, A))))) [hidden]
B = intersect(circle(u, C), circle(v, A), near(D))
q = polygon(A, B, C, D)
s_1 = segment(A, C) [color=gray]
s_2 = segment(D, X) [color=blue]
s_3 = segment(D, Y) [color=blue]
s_4 = segment(B, X) [color=teal]
s_5 = segment(B, Y) [color=teal]
O = circumcenter(B, X, Y)
R = intersect(perp_bisector(A, C), parallel(O, line(A, C)))
s_6 = segment(R, O) [color=purple]
s_7 = segment(R, D) [color=purple]
s_8 = segment(R, B) [color=purple]

claim ∠DRO = ∠ORB
