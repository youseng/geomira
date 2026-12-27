@version 2
@writeup "## Vietnam TST 2023 P3\n\nLet $ABC$ be an acute, non-isosceles triangle with circumcircle $(O)$. $BE, CF$ are the heights of $\\triangle ABC$, and $BE, CF$ intersect at $H$. Let $M$ be the midpoint of $AH$, and $K$ be the point on $EF$ such that $HK \\perp EF$. A line not going through $A$ and parallel to $BC$ intersects the minor arc $AB$ and $AC$ of $(O)$ at $P$, $Q$, respectively.\n\nShow that the tangent line of $(CQE)$ at $E$, the tangent line of $(BPF)$ at $F$, and $MK$ concur.\n"
@title "Vietnam TST 2023 P3"
# Chord height trial
# Compare both tangents to MK as L moves, checking whether all three lines share a finite point.
# Source: https://artofproblemsolving.com/community/c6h3051855p27497504

B = (-4, 0)
C = (4, 0)
A = (-1.5, 6)
abc = polygon(A, B, C)

O = circumcenter(A, B, C)
w = circle(O, A) [color=gray]
E = foot(B, line(C, A))
F = foot(C, line(A, B)) [label_angle=205, label_dist=13]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
H = intersect(be, cf) [label_angle=250, label_dist=18]
M = midpoint(A, H) [label_angle=0, label_dist=8]
ah = segment(A, H) [color=gray]
K = foot(H, line(E, F))
ef = segment(E, F)
hk = segment(H, K)
# Slide L strictly inside the median. A finite intersection T requires nonparallel tangents.
L = on(segment(midpoint(B, C), A), 1/2) [label="", color=gray]
l = parallel(L, line(B, C)) [color=gray, dash=dashed]
P = intersect(l, w, opposite_side(C, line(A, B)))
Q = intersect(l, w, opposite_side(B, line(A, C)))
u = circumcircle(C, Q, E) [color=blue]
v = circumcircle(B, P, F) [color=teal]
e = tangent(E, u) [color=blue]
f = tangent(F, v) [color=teal]
mk = line(M, K) [color=purple]
θ_1 = angle(M, K, translate(K, center(u), E))
θ_2 = angle(M, K, translate(K, center(v), F))
d_1 = dist(M, e)
d_2 = dist(M, f)
