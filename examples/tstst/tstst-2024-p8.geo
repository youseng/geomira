@version 2
@writeup "## USA TSTST 2024 P8\n\nLet $ABC$ be a scalene triangle, and let $D$ be a point on side $BC$ satisfying $\\angle BAD = \\angle DAC$. Suppose that $X$ and $Y$ are points inside $ABC$ such that triangles $ABX$ and $ACY$ are similar and quadrilaterals $ACDX$ and $ABDY$ are cyclic. Let lines $BX$ and $CY$ meet at $S$ and lines $BY$ and $CX$ meet at $T$. Prove that lines $DS$ and $AT$ are parallel.\n"
@title "USA TSTST 2024 P8"
# Similar triangles and the circles through an angle bisector
# Source: https://web.evanchen.cc/exams/TSTST-2024.pdf

A = (-2.25, 7.25) [label_angle=137, label_dist=17]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = intersect(segment(B, C), bisector(B, A, C)) [label_angle=245, label_dist=16]
ad = segment(A, D) [color=gray, dash=dashed]
u = circumcircle(A, B, D) [color=teal]
v = circumcircle(A, C, D) [color=blue]
w = reflect(homothety(u, A, dist(A, B)/dist(A, C)), line(A, D)) [hidden]
X = intersect(v, w, other(A))
Y = homothety(reflect(X, line(A, D)), A, dist(A, C)/dist(A, B))
ax = segment(A, X) [color=blue]
ay = segment(A, Y) [color=teal]
S = intersect(line(B, X), line(C, Y)) [label_angle=172, label_dist=9]
T = intersect(line(B, Y), line(C, X))
bs = segment(B, S) [color=blue]
cs = segment(C, S) [color=teal]
by = segment(B, Y)
cx = segment(C, X)
ds = line(D, S) [color=purple]
at = line(A, T) [color=purple]

claim DS ∥ AT
