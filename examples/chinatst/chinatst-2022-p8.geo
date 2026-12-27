@version 2
@writeup "## China TST 2022 P8\n\nLet $ABC$ be a non-right triangle with $BC>AC>AB$. Two distinct points $P_1,P_2$ in the plane satisfy the following condition. For $i=1,2$, let the second intersections of lines $AP_i,BP_i,CP_i$ with the circumcircle of $\\triangle ABC$ be $D_i,E_i,F_i$, respectively. Then $D_iE_i\\perp D_iF_i$ and $D_iE_i=D_iF_i\\ne 0$.\n\nIt is known that line $P_1P_2$ intersects the circumcircle of $\\triangle ABC$ at two points $Q_1,Q_2$. For $i=1,2$, let $X_i,Y_i$ be the projections of $Q_i$ onto lines $AB,AC$, respectively. Let $W$ be the intersection of lines $X_1Y_1$ and $X_2Y_2$. Prove that $W$ lies on the nine-point circle of $\\triangle ABC$.\n"
@title "China TST 2022 P8"
# Two right isosceles triangles and two pairs of projections
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=83
# Test 2, Day 1, Problem 2. English translation from Chinese.

# Require both right isosceles triples and distinct intersection points before projecting Q₁,Q₂.

@layer first
@layer second
@layer projections
O = (0, 0) [hidden]
ω = circle(O, 4) [color=gray]
A = on(ω, 169) [label_angle=195]
B = on(ω, 265.5)
C = on(ω, 39.5)
abc = polygon(A, B, C)
K = spiral(C, B, A, O, A) [hidden]
U = midpoint(rotate(K, O, 90), reflect(K, O)) [hidden]
P_1 = spiral(A, O, translate(A, O, U), A, C) [color=blue, label_angle=189, label_dist=19]
P_2 = apply(inversion(ω), P_1) [color=teal]
D_1 = intersect(ω, line(A, P_1), other(A)) [color=blue, layers=first]
E_1 = intersect(ω, line(B, P_1), other(B)) [color=blue, layers=first]
F_1 = intersect(ω, line(C, P_1), other(C)) [color=blue, layers=first]
ad = segment(A, D_1) [color=blue, dash=dashed, opacity=0.66, layers=first]
be = segment(B, E_1) [color=blue, dash=dashed, opacity=0.66, layers=first]
cf = segment(C, F_1) [color=blue, dash=dashed, opacity=0.66, layers=first]
de_1 = segment(D_1, E_1) [color=blue, layers=first]
df_1 = segment(D_1, F_1) [color=blue, layers=first]
D_2 = intersect(ω, line(A, P_2), other(A)) [color=teal, label_angle=90, label_dist=15, layers=second]
E_2 = intersect(ω, line(B, P_2), other(B)) [color=teal, layers=second]
F_2 = intersect(ω, line(C, P_2), other(C)) [color=teal, layers=second]
ap = segment(A, P_2) [color=teal, dash=dashed, opacity=0.66, layers=second]
ep = segment(E_2, P_2) [color=teal, dash=dashed, opacity=0.66, layers=second]
cp = segment(C, P_2) [color=teal, dash=dashed, opacity=0.66, layers=second]
de_2 = segment(D_2, E_2) [color=teal, layers=second]
df_2 = segment(D_2, F_2) [color=teal, layers=second]
Q_1 = intersect(ω, line(P_1, P_2), near(P_2))
Q_2 = intersect(ω, line(P_1, P_2), other(Q_1))
qp = segment(Q_2, P_2)
X_1 = foot(Q_1, A, B) [label_angle=259]
X_2 = foot(Q_2, A, B)
Y_1 = foot(Q_1, A, C)
Y_2 = foot(Q_2, A, C) [label_angle=315, label_dist=6]
bx = segment(B, X_1)
ax = segment(A, X_2)
qx_1 = segment(Q_1, X_1) [color=gray, dash=dashed, layers=projections]
qy_1 = segment(Q_1, Y_1) [color=gray, dash=dashed, layers=projections]
qx_2 = segment(Q_2, X_2) [color=gray, dash=dashed, layers=projections]
qy_2 = segment(Q_2, Y_2) [color=gray, dash=dashed, layers=projections]
W = intersect(line(X_1, Y_1), line(X_2, Y_2)) [color=purple, label_angle=200, label_dist=13]
xy = segment(X_1, Y_1) [color=purple, width=2]
xw = segment(X_2, W) [color=purple, width=2]
ν = ninepoint_circle(A, B, C) [color=purple]

claim W on ν
