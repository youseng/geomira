@version 2
@writeup "## ISL 2019 G1\n\nLet $ABC$ be a triangle. Circle $\\Gamma$ passes through $A$, meets segments $AB$ and $AC$ again at points $D$ and $E$ respectively, and intersects segment $BC$ at $F$ and $G$ such that $F$ lies between $B$ and $G$. The tangent to circle $BDF$ at $F$ and the tangent to circle $CEG$ at $G$ meet at point $T$. Suppose that points $A$ and $T$ are distinct.\n\nProve that line $AT$ is parallel to $BC$.\n"
@title "ISL 2019 G1"
# Tangents at two points on the base

A = (-1, 5)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
F = on(segment(B, C), 1/5)
G = on(segment(F, C), 11/16)
Γ = circumcircle(A, F, G) [color=gray, label="Γ"]
D = intersect(segment(A, B), Γ, other(A))
E = intersect(segment(A, C), Γ, other(A))
u = circumcircle(B, D, F) [color=blue]
v = circumcircle(C, E, G) [color=teal]
x = tangent(F, u) [color=blue]
y = tangent(G, v) [color=teal]
T = intersect(x, y)
s_1 = segment(A, T) [color=purple]

claim AT ∥ BC
