@version 2
@writeup "## Malaysian IMO TST 2024 P1\n\nLet $ABC$ be an acute triangle with orthocenter $H$, and let $BE$ and $CF$ be the altitudes of the triangle. Choose two points $P$ and $Q$ on rays $BH$ and $CH$ respectively, such that:\n\n- $PQ$ is parallel to $BC$;\n\n- The quadrilateral $APHQ$ is cyclic.\n\nSuppose the circumcircles of triangles $APF$ and $AQE$ meet again at $X\\neq A$. Prove that $AX$ is parallel to $BC$.\n"
@title "Malaysian IMO TST 2024 P1"
# An altitude configuration with three circumcircles
# Source: https://artofproblemsolving.com/community/c6h3305259p30506316
# Day 1, April 13, 2024. Proposed by Ivan Chan Kai Chin.

A = (2.15, 7.72)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
E = foot(B, A, C) [label_angle=44, label_dist=7]
F = foot(C, A, B)
be = segment(B, E)
cf = segment(C, F)
rightE = mark_right(B, E, C)
rightF = mark_right(C, F, B)
R = foot(A, B, C) [hidden]
U = harmonic_conjugate(A, H, R) [hidden]
g = parallel(U, line(B, C)) [hidden]
P = intersect(ray(B, H), g) [color=blue]
Q = intersect(ray(C, H), g) [color=blue]
ep = segment(E, P)
pq = segment(P, Q) [color=blue]
ω = circle(A, P, H) [color=blue, dash=dashed]
μ = circle(A, P, F) [color=teal]
ν = circle(A, Q, E) [color=purple]
X = intersect(μ, ν, other(A)) [color=purple]
ax = segment(A, X) [color=purple, width=2]

claim AX ∥ BC
