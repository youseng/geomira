@version 2
@writeup "## ISL 2010 G3\n\nLet $A_1A_2\\ldots A_n$ be a convex polygon. Point $P$ inside this polygon is chosen so that its projections $P_1,\\ldots,P_n$ onto lines $A_1A_2,\\ldots,A_nA_1$ respectively lie on the sides of the polygon.\n\nProve that for arbitrary points $X_1,\\ldots,X_n$ on sides $A_1A_2,\\ldots,A_nA_1$ respectively, $\\max\\left\\{\\frac{X_1X_2}{P_1P_2},\\ldots,\\frac{X_nX_1}{P_nP_1}\\right\\}\\ge1$.\n"
@title "ISL 2010 G3"
# Four projections
# Keep P inside the convex quadrilateral with all four feet on the sides. Compare the four ratios in Objects.

A_1 = (-5, -3)
A_2 = (4, -4)
A_3 = (5, 3)
A_4 = (-4, 5)
q = polygon(A_1, A_2, A_3, A_4)
P = (0, 1)
P_1 = foot(P, A_1, A_2)
P_2 = foot(P, A_2, A_3)
P_3 = foot(P, A_3, A_4)
P_4 = foot(P, A_4, A_1)
s_1 = segment(P, P_1) [color=gray, dash=dashed]
s_2 = segment(P, P_2) [color=gray, dash=dashed]
s_3 = segment(P, P_3) [color=gray, dash=dashed]
s_4 = segment(P, P_4) [color=gray, dash=dashed]
u = polygon(P_1, P_2, P_3, P_4) [color=blue]
X_1 = on(segment(A_1, A_2), 0.65)
X_2 = on(segment(A_2, A_3), 0.14) [label_angle=0, label_dist=9]
X_3 = on(segment(A_3, A_4), 0.32)
X_4 = on(segment(A_4, A_1), 0.8)
v = polygon(X_1, X_2, X_3, X_4) [color=teal]

command greater(x: number, y: number)
  result m = (x + y + sqrt((x-y)*(x-y)))/2
end
r_1 = dist(X_1, X_2)/dist(P_1, P_2)
r_2 = dist(X_2, X_3)/dist(P_2, P_3)
r_3 = dist(X_3, X_4)/dist(P_3, P_4)
r_4 = dist(X_4, X_1)/dist(P_4, P_1)
maximum = greater(greater(r_1, r_2), greater(r_3, r_4))
