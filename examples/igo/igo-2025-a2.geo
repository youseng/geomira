@version 2
@writeup "## IGO 2025 Advanced P2\n\nQuadrilateral $ABCD$ is inscribed in a circle $\\omega$. Distinct points $X,Y$ lie on the rays $DB,CA$ such that $DA=DX, CB=CY$. Lines $AX,BY$ intersect the side $CD$ at points $P,Q$ respectively. Prove that the radical axis of the two circumcircles of triangles $APC,BQD$ and the perpendicular bisector of side $AB$ intersect at a point on $\\omega$.\n"
@title "IGO 2025 Advanced P2"
# A radical axis and a perpendicular bisector

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray, label="ω"]
A = on(ω, 2)
B = on(ω, 116)
C = on(ω, 156)
D = on(ω, 306)
q = polygon(A, B, C, D)
X = intersect(ray(D, B), circle(D, A), along(+)) [label_angle=340, label_dist=15]
Y = intersect(ray(C, A), circle(C, B), along(+)) [label_angle=50, label_dist=12]
db = segment(D, B) [color=gray]
ca = segment(C, A) [color=gray]
P = intersect(line(A, X), segment(C, D))
Q = intersect(line(B, Y), segment(C, D)) [label_angle=255]
ap = segment(A, P) [color=blue]
bq = segment(B, Q) [color=teal]
u = circumcircle(A, P, C) [color=blue]
v = circumcircle(B, Q, D) [color=teal]
h = radical_axis(u, v) [color=purple]
g = perp_bisector(A, B) [color=gray, dash=dashed]
T = intersect(h, g) [color=purple]

claim T on ω
