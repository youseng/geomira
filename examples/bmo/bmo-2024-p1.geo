@version 2
@writeup "## BMO 2024 P1\n\nLet $ABC$ be an acute-angled triangle with $AC>AB$ and let $D$ be the foot of the $A$-angle bisector on $BC$. The reflections of lines $AB$ and $AC$ in line $BC$ meet $AC$ and $AB$ at points $E$ and $F$ respectively. A line through $D$ meets $AC$ and $AB$ at $G$ and $H$ respectively such that $G$ lies strictly between $A$ and $C$ while $H$ lies strictly between $B$ and $F$. Prove that the circumcircles of $\\triangle EDG$ and $\\triangle FDH$ are tangent to each other.\n"
@title "BMO 2024 P1"
# Two reflected lines and a transversal through D

A = (-3.1, 3.4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = intersect(bisector(B, A, C), segment(B, C))
d = segment(A, D) [color=gray]
P = reflect(A, line(B, C)) [hidden]
E = intersect(line(B, P), line(A, C))
F = intersect(line(C, P), line(A, B))
a = segment(A, E)
b = segment(B, F)
e = segment(B, E) [color=gray, dash=dashed]
f = segment(C, F) [color=gray, dash=dashed]
G = on(segment(A, C), 53/100) [label_angle=270, label_dist=10]
H = intersect(segment(B, F), line(D, G))
l = segment(G, H) [color=purple]
u = circumcircle(E, D, G) [color=blue]
v = circumcircle(F, D, H) [color=teal]

claim tangent(u, v)
