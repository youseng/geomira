@version 2
@writeup "## EGMO 2024 P2\n\nLet $ABC$ be a triangle with $AC > AB$, and denote its circumcircle by $\\Omega$ and incentre by $I$. Let its incircle meet sides $BC, CA, AB$ at $D, E, F$ respectively. Let $X$ and $Y$ be two points on minor arcs $\\widehat{DF}$ and $\\widehat{DE}$ of the incircle, respectively, such that $\\angle BXD = \\angle DYC$. Let line $XY$ meet line $BC$ at $K$. Let $T$ be the point on $\\Omega$ such that $KT$ is tangent to $\\Omega$ and $T$ is on the same side of line $BC$ as $A$. Prove that lines $TD$ and $AI$ meet on $\\Omega$.\n"
@title "EGMO 2024 P2"
# Two minor arcs of the incircle

A = (-1.8, 6.7)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
O = circumcenter(A, B, C) [hidden]
I = incenter(A, B, C)
ω = incircle(A, B, C) [color=teal]
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B)
X = on(ω, 206)
# Transfer the equal angle using the two half-angle parameters at I.
J = foot(X, B, C) [hidden]
r = radius(ω)
k = dist(D, J) / dist(X, J) + 2 * r / dist(D, C) - 2 * r / dist(D, B)
U = translate(homothety(C, D, r * k / dist(D, C)), D, I) [hidden]
Y = intersect(line(D, U), ω, other(D))
u = segment(B, X) [color=teal]
v = segment(D, X) [color=teal]
s = segment(D, Y) [color=teal]
t = segment(C, Y) [color=teal]
a = line(X, Y) [color=gray]
b = line(B, C) [color=gray, dash=dashed]
K = intersect(a, b)
T = intersect(Ω, circle(midpoint(K, O), K), same_side(A, b))
f = segment(K, T) [color=purple]
g = line(T, D) [color=orange]
h = line(A, I) [color=orange]
P = intersect(g, h) [hidden]

claim P on Ω
