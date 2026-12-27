@version 2
@writeup "## Iran TST 2020 P2\n\nLet $O$ be the circumcenter of the triangle $\\triangle ABC$. Let $D,E$ on $AC,AB$ and $P,Q,R,S$ be points such that $P,C$ and $R,C$ lie on the different sides of $AB$, $Q,B$ and $S,B$ lie on the different sides of $AC$ and $R,S$ lie on circumcircle of $\\triangle DAP$, $\\triangle EAQ$. We have $\\triangle BCE\\sim\\triangle ADQ$, $\\triangle CBD\\sim\\triangle AEP$ (In that order) and $\\angle ARE=\\angle ASD=\\angle BAC$. If $RS\\parallel PQ$, prove that $RE,DS$ intersect on $AO$.\n"
@title "Iran TST 2020 P2"
# Similar triangles on opposite sides
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Keep D,E interior and all four side conditions. T requires a finite intersection.

# Test 1, day 1, problem 2.

# 2020 Team Selection Test, p. 14.

B = (-4, 0)
C = (4, 0)
A = (-0.5, 4.75) [label_angle=60, label_dist=10]
abc = polygon(A, B, C)

O = circumcenter(A, B, C)
E = on(segment(A, B), 1/2)
b = dist(A, B)
c = dist(A, C)
a = dist(B, C)
k = b / dist(A, E) + (c*c - b*b) / (a*a)
D = homothety(C, A, 1 / k)
P = spiral(D, C, B, A, E)
Q = spiral(E, B, C, A, D)
ep = segment(E, P) [color=gray]
dq = segment(D, Q) [color=gray]
ce = segment(C, E) [color=gray, dash=dashed]
bd = segment(B, D) [color=gray, dash=dashed]
u = circumcircle(D, A, P) [color=blue]
v = circumcircle(E, A, Q) [color=teal]
U = intersect(perp_bisector(A, E), perpendicular(A, line(A, C))) [hidden]
V = intersect(perp_bisector(A, D), perpendicular(A, line(A, B))) [hidden]
R = intersect(u, circle(U, A), other(A))
S = intersect(v, circle(V, A), other(A))
ar = segment(A, R) [color=blue]
as = segment(A, S) [color=teal]
rs = segment(R, S) [color=purple]
pq = segment(P, Q) [color=purple]
T = intersect(line(R, E), line(D, S)) [label="", color=purple]
rt = segment(R, T) [color=blue]
st = segment(S, T) [color=teal]
at = segment(A, T) [color=purple]

claim AOT collinear
