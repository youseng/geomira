@version 2
@writeup "## IMO 2025 P2\n\nLet $\\Omega$ and $\\Gamma$ be circles with centres $M$ and $N$, respectively, such that the radius of $\\Omega$ is less than the radius of $\\Gamma$. Suppose circles $\\Omega$ and $\\Gamma$ intersect at two distinct points $A$ and $B$. Line $MN$ intersects $\\Omega$ at $C$ and $\\Gamma$ at $D$, such that points $C$, $M$, $N$ and $D$ lie on the line in that order. Let $P$ be the circumcentre of triangle $ACD$. Line $AP$ intersects $\\Omega$ again at $E \\ne A$. Line $AP$ intersects $\\Gamma$ again at $F \\ne A$. Let $H$ be the orthocentre of triangle $PMN$.\n\nProve that the line through $H$ parallel to $AP$ is tangent to the circumcircle of triangle $BEF$.\n\n(The orthocentre of a triangle is the point of intersection of its altitudes.)\n"
@title "IMO 2025 P2"
# Two intersecting circles and an orthocentre

M = (-2, 0)
N = (2, 0)
# Choose A off MN with 0 < MA < NA. Both circles then share A.
A = (-1.755, 2.9899790969169)
Ω = circle(M, A) [color=blue, label="Ω"]
Γ = circle(N, A) [color=teal, label="Γ"]
B = reflect(A, line(M, N))
m = line(M, N) [color=gray]
C = intersect(m, Ω, far_from(N))
D = intersect(m, Γ, far_from(M))
P = circumcenter(A, C, D)
p = line(A, P) [color=gray]
E = intersect(p, Ω, other(A)) [label_angle=150, label_dist=14]
F = intersect(p, Γ, other(A))
H = orthocenter(P, M, N) [label_angle=45, label_dist=8]
pm = segment(P, M) [color=gray, dash=dashed]
pn = segment(P, N) [color=gray, dash=dashed]
h = parallel(H, p) [color=purple]
w = circumcircle(B, E, F) [color=purple]

claim tangent(h, w)
