@version 2
@writeup "## USA TST 2017 P5\n\nLet $ABC$ be a triangle with altitude $\\overline{AE}$. The $A$-excircle touches $\\overline{BC}$ at $D$, and intersects the circumcircle at two points $F$ and $G$. Prove that one can select points $V$ and $N$ on lines $DG$ and $DF$ such that quadrilateral $EVAN$ is a rhombus.\n"
@title "USA TST 2017 P5"
# Candidate quadrilateral
# Explore the given lines first. Here V and N come from the perpendicular bisector of AE. Check the four sides and the diagonal midpoints.
# Source: https://web.evanchen.cc/exams/IMO-2017-TST.pdf

A = (-12.5, -1)
B = (0, -4)
C = (0, 4)
abc = polygon(A, B, C)
E = foot(A, B, C) [label_angle=200, label_dist=19]
ae = segment(A, E) [color=teal]
a = mark_right(A, E, B) [color=teal]
J = excenter(A, B, C) [hidden]
D = foot(J, B, C)
w = circle(J, D) [color=blue]
u = circumcircle(A, B, C) [color=gray]
F = intersect(w, u, near(B))
G = intersect(w, u, other(F)) [label_angle=15, label_dist=10]
dg = line(D, G) [color=purple]
df = line(D, F) [color=purple]
k = perp_bisector(A, E) [color=gray, dash=dashed]
V = intersect(dg, k)
N = intersect(df, k)
q = polygon(E, V, A, N) [color=orange]

claim midpoint(A, E) = midpoint(V, N)
claim EV = VA
claim VA = AN
claim AN = NE
