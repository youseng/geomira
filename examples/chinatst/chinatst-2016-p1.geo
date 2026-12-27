@version 2
@writeup "## China TST 2016 P1\n\n$ABCDEF$ is a cyclic hexagon with $AB=BC=CD=DE$. $K$ is a point on segment $AE$ satisfying $\\angle BKC=\\angle KFE, \\angle CKD = \\angle KFA$. Prove that $KC=KF$.\n"
@title "China TST 2016 P1"
# A point on the diagonal of a cyclic hexagon
# Source: https://artofproblemsolving.com/community/c6h1212538p6016817
# Test 1, Day 1, Problem 1.

# Slide B along the arc from C through at most 45°, excluding C itself. The endpoint corresponds to a diameter AE.

O = (0, 0) [hidden]
ω = circle(O, 5) [color=blue]
C = on(ω, 90)
B = on(arc(C, rotate(C, O, 22.5), rotate(C, O, 45)), 129)
D = reflect(B, line(O, C))
A = reflect(C, line(O, B))
E = reflect(C, line(O, D))
ae = segment(A, E)
K = intersect(circumcircle(B, D, O), segment(A, E), near(E))
g = rotate(perp(E, line(K, E)), E, -angle(B, K, C)) [hidden]
H = intersect(g, perp_bisector(K, E)) [hidden]
F = intersect(ω, circle(H, E), other(E))
p = polygon(A, B, C, D, E, F)
bk = segment(B, K)
dk = segment(D, K)
kc = segment(K, C) [color=purple, width=2]
kf = segment(K, F) [color=purple, width=2]
ab = mark_segment(A, B, 2)
bc = mark_segment(B, C, 2)
cd = mark_segment(C, D, 2)
de = mark_segment(D, E, 2)
x = mark_angle(B, K, C) [color=teal]
y = mark_angle(K, F, E) [color=teal]
z = mark_angle(C, K, D) [color=blue]
w = mark_angle(K, F, A) [color=blue]

claim KC = KF
