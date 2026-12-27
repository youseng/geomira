@version 2
@writeup "## China TST 2017 P14\n\nLet $ABCD$ be a non-cyclic convex quadrilateral. The feet of perpendiculars from $A$ to $BC,BD,CD$ are $P,Q,R$ respectively, where $P,Q$ lie on segments $BC,BD$ and $R$ lies on $CD$ extended. The feet of perpendiculars from $D$ to $AC,BC,AB$ are $X,Y,Z$ respectively, where $X,Y$ lie on segments $AC,BC$ and $Z$ lies on $BA$ extended. Let the orthocenter of $\\triangle ABD$ be $H$. Prove that the common chord of circumcircles of $\\triangle PQR$ and $\\triangle XYZ$ bisects $BH$.\n"
@title "China TST 2017 P14"
# A common chord of the circumcircles of two pedal triangles
# Source: https://artofproblemsolving.com/community/c6h1406290p7878186
# Test 3, Day 1, Problem 2.

# Keep the six projection orders. Compare the chord with its full line and use the sign of the common power to locate M.

@layer projections
A = (-3.68, 3.78) [label_angle=20, label_dist=8]
B = (-5, 0)
C = (5, 0)
D = (1.38, 3.12)
abcd = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
P = foot(A, B, C) [color=blue, label_angle=270]
Q = foot(A, B, D) [color=blue]
R = foot(A, C, D) [color=blue]
X = foot(D, A, C) [color=teal]
Y = foot(D, B, C) [color=teal]
Z = foot(D, B, A) [color=teal, label_angle=91]
dr = segment(D, R) [dash=dashed]
az = segment(A, Z) [dash=dashed]
ap = segment(A, P) [color=blue, layers=projections]
aq = segment(A, Q) [color=blue, layers=projections]
ar = segment(A, R) [color=blue, layers=projections]
dx = segment(D, X) [color=teal, layers=projections]
dy = segment(D, Y) [color=teal, layers=projections]
dz = segment(D, Z) [color=teal, layers=projections]
H = orthocenter(A, B, D) [label_angle=125]
bh = segment(B, H) [color=purple, width=2]
M = midpoint(B, H) [color=purple, label=""]
u = circumcircle(P, Q, R) [color=blue]
v = circumcircle(X, Y, Z) [color=teal]
U = intersect(u, v, orient(+)) [label=""]
V = intersect(u, v, other(U)) [label=""]
axis = radical_axis(u, v) [color=purple, dash=dashed]
p = power(M, u)
q = power(M, v)
uv = segment(U, V) [color=purple, width=2]

claim collinear(U, M, V)
