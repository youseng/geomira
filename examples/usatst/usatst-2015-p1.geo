@version 2
@writeup "## USA TST 2015 P1\n\nLet $ABC$ be a scalene triangle with incenter $I$ whose incircle is tangent to $\\overline{BC}$, $\\overline{CA}$, $\\overline{AB}$ at $D, E, F$, respectively. Denote by $M$ the midpoint of $\\overline{BC}$ and let $P$ be a point in the interior of $\\triangle ABC$ so that $MD=MP$ and $\\angle PAB=\\angle PAC$. Let $Q$ be a point on the incircle such that $\\angle AQD=90^\\circ$. Prove that either $\\angle PQE=90^\\circ$ or $\\angle PQF=90^\\circ$.\n"
@title "USA TST 2015 P1"
# A point on an angle bisector and an incircle chord
# Source: https://web.evanchen.cc/exams/IMO-2015-TST.pdf

A = (-2.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B)
w = circle(I, D) [color=blue]
M = midpoint(B, C)
P = intersect(ray(A, I), circle(M, D), same_side(A, line(B, C)))
ap = segment(A, P) [color=teal]
mp = segment(M, P) [color=gray]
Q = intersect(w, diameter_circle(A, D), other(D))
aq = segment(A, Q)
dq = segment(D, Q)
a = mark_right(A, Q, D)
pq = segment(P, Q) [color=purple]
qe = segment(Q, E) [color=purple]
qf = segment(Q, F) [color=purple]
