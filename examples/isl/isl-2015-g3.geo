@version 2
@writeup "## ISL 2015 G3\n\nLet $ABC$ be a triangle with $\\angle C=90^\\circ$, and let $H$ be the foot of the altitude from $C$. A point $D$ is chosen inside the triangle $CBH$ so that $CH$ bisects $AD$. Let $P$ be the intersection point of the lines $BD$ and $CH$. Let $\\omega$ be the semicircle with diameter $BD$ that meets the segment $CB$ at an interior point. A line through $P$ is tangent to $\\omega$ at $Q$.\n\nProve that the lines $CQ$ and $AD$ meet on $\\omega$.\n"
@title "ISL 2015 G3"
# A semicircle and a tangent from an altitude

A = (-2, 0)
B = (6, 0)
C = on(diameter_circle(A, B), 120)
abc = polygon(A, B, C)
H = foot(C, A, B)
D = on(parallel(reflect(A, H), line(C, H)), -2/5)
P = intersect(line(B, D), line(C, H))
s_1 = segment(C, H) [color=gray]
s_2 = segment(A, D) [color=gray]
s_3 = segment(B, P) [color=gray]
U = foot(D, C, B) [hidden]
ω = arc(B, U, D) [color=blue, label="ω"]
Q = tangent_point(P, ω, same_side(C, line(B, D)))
s_4 = segment(P, Q) [color=teal]
s_5 = segment(C, Q) [color=teal]

claim on(intersect(CQ, AD), ω)
