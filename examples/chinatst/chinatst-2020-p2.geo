@version 2
@writeup "## China TST 2020 P2\n\nGiven an isosceles triangle $\\triangle ABC$, $AB=AC$. A line passes through $M$, the midpoint of $BC$, and intersects segment $AB$ and ray $CA$ at $D$ and $E$, respectively. Let $F$ be a point of $ME$ such that $EF=DM$, and $K$ be a point on $MD$. Let $\\Gamma_1$ be the circle passes through $B,D,K$ and $\\Gamma_2$ be the circle passes through $C,E,K$. $\\Gamma_1$ and $\\Gamma_2$ intersect again at $L \\neq K$. Let $\\omega_1$ and $\\omega_2$ be the circumcircle of $\\triangle LDE$ and $\\triangle LKM$. Prove that, if $\\omega_1$ and $\\omega_2$ are symmetric wrt $L$, then $BF$ is perpendicular to $BC$.\n"
@title "China TST 2020 P2"
# Two pairs of circles on a transversal of an isosceles triangle
# Source: https://artofproblemsolving.com/community/c6h2344005p18924700
# Additional team selection test, Problem 2.

@layer circumcircles
B = (-4, 0)
C = (4, 0)
M = midpoint(B, C)
A = on(ray(M, rotate(C, M, 90)), 29/20)
abc = polygon(A, B, C)
t = (3-sqrt(3))/2
D = divide(B, A, t) [label_angle=20]
E = intersect(line(C, A), line(M, D))
ae = segment(A, E) [dash=dashed]
me = segment(M, E)
F = translate(E, D, M) [color=purple]
d = dist(M, D)*dist(M, D)/(dist(M, B)*dist(M, B))
K = divide(M, D, 1/(sqrt(t*t+d)+t))
Γ_1 = circumcircle(B, D, K) [color=blue]
Γ_2 = circumcircle(C, E, K) [color=teal]
L = intersect(Γ_1, Γ_2, other(K)) [label_angle=97]
ω_1 = circumcircle(L, D, E) [color=purple, dash=dashed, layers=circumcircles]
ω_2 = circumcircle(L, K, M) [color=purple, dash=dashed, layers=circumcircles]
g_1 = text(rotate(B, center(Γ_1), -36), "Γ_1") [color=blue, label_angle=175, label_dist=16]
g_2 = text(rotate(C, center(Γ_2), 144), "Γ_2") [color=teal, label_angle=44, label_dist=17]
w_1 = text(rotate(D, center(ω_1), 158), "ω_1") [color=purple, label_angle=55, label_dist=15, layers=circumcircles]
w_2 = text(rotate(L, center(ω_2), -192), "ω_2") [color=purple, label_angle=229, label_dist=15, layers=circumcircles]
bf = segment(B, F) [color=purple, width=2]

claim BF ⟂ BC
