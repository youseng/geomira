@version 2
@writeup "## ISL 2016 G2\n\nLet $ABC$ be a triangle with circumcircle $\\Gamma$ and incentre $I$. Let $M$ be the midpoint of side $BC$. Denote by $D$ the foot of perpendicular from $I$ to side $BC$. The line through $I$ perpendicular to $AI$ meets sides $AB$ and $AC$ at $F$ and $E$ respectively. Suppose the circumcircle of triangle $AEF$ intersects $\\Gamma$ at a point $X$ other than $A$.\n\nProve that lines $XD$ and $AM$ meet on $\\Gamma$.\n"
@title "ISL 2016 G2"
# A chord through the incentre

A = (-2.5, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
I = incenter(A, B, C)
M = midpoint(B, C)
D = foot(I, B, C)
u = perp(I, line(A, I)) [color=gray]
F = intersect(u, segment(A, B))
E = intersect(u, segment(A, C))
s_1 = segment(A, I) [color=gray]
s_2 = segment(I, D) [color=gray]
w = circumcircle(A, E, F) [color=teal]
X = intersect(Γ, w, other(A))
x = line(X, D) [color=purple]
y = line(A, M) [color=purple]

claim on(intersect(XD, AM), Γ)
