@version 2
@writeup "## Iran TST 2016 P5\n\nLet $ABC$ be a triangle with $\\angle{C} = 90^{\\circ}$, and let $H$ be the foot of the altitude from $C$. A point $D$ is chosen inside the triangle $CBH$ so that $CH$ bisects $AD$. Let $P$ be the intersection point of the lines $BD$ and $CH$. Let $\\omega$ be the semicircle with diameter $BD$ that meets the segment $CB$ at an interior point. A line through $P$ is tangent to $\\omega$ at $Q$. Prove that the lines $CQ$ and $AD$ meet on $\\omega$.\n"
@title "Iran TST 2016 P5"
# A semicircle and a bisected segment
# Source: https://artofproblemsolving.com/community/c6h1268851p6622204

# Keep D inside triangle CBH and W between B and C.

# Test 1, day 2, problem 5.

A = (-4, 0)
B = (4, 0)
C = on(diameter_circle(A, B), 125)
abc = polygon(A, B, C)
H = foot(C, line(A, B)) [label_angle=225]
ch = segment(C, H) [color=gray]
V = reflect(A, H) [hidden]
L = intersect(parallel(V, line(C, H)), line(B, C)) [hidden]
D = on(segment(V, L), 1/2)
M = midpoint(A, D) [label=""]
P = intersect(line(B, D), line(C, H))
bp = segment(B, P) [color=gray]
ad = line(A, D) [color=teal]
W = foot(D, B, C) [hidden]
s = arc(B, W, D) [color=blue, label="ω", label_angle=225, label_dist=11]
Q = tangent_point(P, s, same_side(W, line(B, D)))
pq = segment(P, Q) [color=blue]
cq = line(C, Q) [color=purple]
X = intersect(cq, ad) [hidden]
w = diameter_circle(B, D) [hidden]

claim X on s
