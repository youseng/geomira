@version 2
@writeup "## USA TSTST 2020 P2\n\nLet $ABC$ be a scalene triangle with incenter $I$. The incircle of $ABC$ touches $\\overline{BC}$, $\\overline{CA}, \\overline{AB}$ at points $D, E, F$, respectively. Let $P$ be the foot of the altitude from $D$ to $\\overline{EF}$, and let $M$ be the midpoint of $\\overline{BC}$. The rays $AP$ and $IP$ intersect the circumcircle of triangle $ABC$ again at points $G$ and $Q$, respectively. Show that the incenter of triangle $GQM$ coincides with $D$.\n"
@title "USA TSTST 2020 P2"
# An altitude to a contact chord and two points on the circumcircle
# Source: https://web.evanchen.cc/exams/TSTST-2020.pdf

A = (-2.25, 5.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B)
w = circle(I, D) [color=teal]
P = foot(D, E, F)
ef = segment(E, F)
dp = segment(D, P)
k = mark_right(D, P, E)
M = midpoint(B, C)
u = circumcircle(A, B, C) [color=gray]
G = intersect(ray(A, P), u, other(A))
Q = intersect(ray(I, P), u, near(P))
ag = segment(A, G) [color=gray]
iq = segment(I, Q) [color=gray]
gqm = polygon(G, Q, M) [color=blue]

claim D = incenter(G, Q, M)
