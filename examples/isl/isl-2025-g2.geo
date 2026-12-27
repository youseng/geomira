@version 2
@writeup "## ISL 2025 G2\n\nLet $ABC$ be an acute-angled triangle. Let $I_B$ and $I_C$ be the excentres of triangle $ABC$ opposite $B$ and $C$, respectively. Let $E$ be a point on line $BA$ such that $\\angle EI_BB=90^\\circ$. Let $F$ be a point on line $CA$ such that $\\angle CI_CF=90^\\circ$. Let the circle with centre $I_B$ and radius $I_BE$ intersect the segment $I_BB$ at $X$. Let the circle with centre $I_C$ and radius $I_CF$ intersect the segment $I_CC$ at $Y$.\n\nProve that $BY$ is perpendicular to $CX$. The excentre of a triangle $ABC$ opposite vertex $B$ is the centre of the circle that is tangent to line segment $AC$, to ray $BA$ beyond $A$, and to ray $BC$ beyond $C$. The excentre opposite $C$ is similarly defined.\n"
@title "ISL 2025 G2"
# Two excentres and perpendiculars

A = (1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I_B = excenter(B, A, C) [color=blue]
I_C = excenter(C, A, B) [color=teal]
E = intersect(line(B, A), perp(I_B, line(I_B, B)))
F = intersect(line(C, A), perp(I_C, line(I_C, C)))
u = circle(I_B, E) [color=blue]
v = circle(I_C, F) [color=teal]
X = intersect(segment(I_B, B), u, near(B))
Y = intersect(segment(I_C, C), v, near(C))
s_1 = segment(A, E) [color=gray, dash=dashed]
s_2 = segment(A, F) [color=gray, dash=dashed]
s_3 = segment(I_B, E) [color=blue]
s_4 = segment(I_B, B) [color=blue]
s_5 = segment(I_C, F) [color=teal]
s_6 = segment(I_C, C) [color=teal]
s_7 = segment(B, Y) [color=purple]
s_8 = segment(C, X) [color=purple]

claim BY ⟂ CX
