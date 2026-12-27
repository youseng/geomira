@version 2
@writeup "## USAMO 2017 P3\n\nLet $ABC$ be a scalene triangle with circumcircle $\\Omega$ and incenter $I$. Ray $AI$ meets $\\overline{BC}$ at $D$ and meets $\\Omega$ again at $M$; the circle with diameter $\\overline{DM}$ cuts $\\Omega$ again at $K$. Lines $MK$ and $BC$ meet at $S$, and $N$ is the midpoint of $\\overline{IS}$. The circumcircles of $\\triangle KID$ and $\\triangle MAN$ intersect at points $L_1$ and $L_2$. Prove that $\\Omega$ passes through the midpoint of either $\\overline{IL_1}$ or $\\overline{IL_2}$.\n"
@title "USAMO 2017 P3"
# Two intersections of circles through an angle bisector
# Source: https://artofproblemsolving.com/community/c5h1433973p8108375

A = (-3, 3.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
I = incenter(A, B, C)
h_0 = ray(A, I) [hidden]
D = intersect(h_0, segment(B, C))
M = intersect(h_0, Ω, other(A))
am = segment(A, M) [color=gray]
w = diameter_circle(D, M) [color=gray]
K = intersect(w, Ω, other(M))
S = intersect(line(M, K), line(B, C))
sm = segment(S, M) [color=gray]
sb = segment(S, B) [color=gray]
si = segment(S, I) [color=gray]
N = midpoint(I, S)
u = circumcircle(K, I, D) [color=teal]
v = circumcircle(M, A, N) [color=purple]
L_1 = intersect(u, v, orient(+))
L_2 = intersect(u, v, other(L_1))
