@version 2
@writeup "## IMO 1988 P5\n\n$ABC$ is a triangle right-angled at $A$, and $D$ is the foot of the altitude from $A$. The straight line joining the incenters of the triangles $ABD$, $ACD$ intersects the sides $AB$, $AC$ at the points $K$, $L$ respectively. $S$ and $T$ denote the areas of the triangles $ABC$ and $AKL$ respectively. Show that $S\\geq 2T$.\n"
@title "IMO 1988 P5"
# The line through the incenters of two right triangles

B = (-4, 0)
C = (4, 0)
A = on(diameter_circle(B, C), 107)
abc = polygon(A, B, C)
a = mark_right(B, A, C)
D = foot(A, line(B, C))
ad = segment(A, D)
d = mark_right(A, D, C)
u = incircle(A, B, D) [color=teal]
v = incircle(A, C, D) [color=teal]
I = center(u)
J = center(v)
l = line(I, J) [color=blue]
K = intersect(l, segment(A, B))
L = intersect(l, segment(A, C))
akl = polygon(A, K, L) [color=blue]
S = area(abc)
T = area(akl)
