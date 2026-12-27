@version 2
@writeup "## USA TST 2024 P2\n\nLet $ABC$ be a triangle with incenter $I$. Let segment $AI$ intersect the incircle of triangle $ABC$ at point $D$. Suppose that line $BD$ is perpendicular to line $AC$. Let $P$ be a point such that $\\angle BPA = \\angle PAI = 90^\\circ$. Point $Q$ lies on segment $BD$ such that the circumcircle of triangle $ABQ$ is tangent to line $BI$. Point $X$ lies on line $PQ$ such that $\\angle IAX = \\angle XAC$. Prove that $\\angle AXP = 45^\\circ$.\n"
@title "USA TST 2024 P2"
# An incircle point and a circle tangent to an angle bisector
# The angle control shows part of the open interval from arcsin((√5 − 1)/2) to 45°. Choose Full angle range to explore near either end.
# Source: https://web.evanchen.cc/exams/IMO-2024-TST.pdf

A = (0, 0)
I = (0, 4)
α = param(38.25, 43, 41.5)
w = circle(I, dist(A, I)*sin(α)) [color=teal]
D = intersect(segment(A, I), w, near(A)) [label_angle=345, label_dist=25]
c = rotate(ray(A, I), A, -α) [hidden]
B = intersect(rotate(ray(A, I), A, α), perp(D, c))
C = intersect(c, reflect(line(A, B), line(B, I)))
abc = polygon(A, B, C)
ai = segment(A, I) [color=teal]
bd = segment(B, D)
P = intersect(perp(A, line(A, I)), diameter_circle(B, A), other(A))
pa = segment(P, A) [color=gray]
pb = segment(P, B) [color=gray]
bi = line(B, I) [color=gray, dash=dashed]
J = intersect(perp(B, bi), perp_bisector(A, B)) [hidden]
u = circle(J, B) [color=blue]
Q = intersect(u, segment(B, D), other(B)) [label_angle=90, label_dist=5]
X = intersect(line(P, Q), bisector(I, A, C)) [label_angle=65, label_dist=14]
px = segment(P, X) [color=purple]
ax = segment(A, X) [color=purple]

claim ∠AXP = 45
