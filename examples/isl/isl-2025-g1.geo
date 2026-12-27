@version 2
@writeup "## ISL 2025 G1\n\nLet $ABC$ be a triangle such that $\\angle A$ is obtuse. Let $D$ and $E$ be points on sides $AB$ and $AC$, respectively, such that $BDEC$ is cyclic. Suppose the circumcircle of triangle $ADE$ intersects side $BC$ at two points $X$ and $Y$, where $B$, $X$, $Y$ and $C$ lie in that order. Let the circumcircles of triangles $BDX$ and $CEY$ be $\\Omega$ and $\\Gamma$, respectively. Let $P$ be a point such that $PD$ is tangent to $\\Omega$ and $PE$ is tangent to $\\Gamma$. Let $Q$ be a point such that $QB$ is tangent to $\\Omega$ and $QC$ is tangent to $\\Gamma$.\n\nProve that points $A$, $P$ and $Q$ are collinear.\n"
@title "ISL 2025 G1"
# Tangents to two circumcircles

A = (-1, 3)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
D = on(segment(A, B), 3/5)
@layer ring [visible=false]
aux = circumcircle(B, C, D) [color=orange, dash=dashed, layers=ring]
E = intersect(segment(A, C), aux, other(C))
w = circumcircle(A, D, E) [color=gray]
X = intersect(segment(B, C), w, near(B))
Y = intersect(segment(B, C), w, other(X))
Ω = circumcircle(B, D, X) [color=blue, label="Ω"]
Γ = circumcircle(C, E, Y) [color=teal, label="Γ"]
P = intersect(tangent(D, Ω), tangent(E, Γ))
Q = intersect(tangent(B, Ω), tangent(C, Γ))
s_1 = segment(D, P) [color=blue]
s_2 = segment(B, Q) [color=blue]
s_3 = segment(E, P) [color=teal]
s_4 = segment(C, Q) [color=teal]

claim A, P, Q collinear
