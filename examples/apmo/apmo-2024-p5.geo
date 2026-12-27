@version 2
@writeup "## APMO 2024 P5\n\nLine $\\ell$ intersects sides $BC$ and $AD$ of cyclic quadrilateral $ABCD$ in its interior points $R$ and $S$ respectively, and intersects ray $DC$ beyond point $C$ at $Q$, and ray $BA$ beyond point $A$ at $P$. Circumcircles of the triangles $QCR$ and $QDS$ intersect at $N \\neq Q$, while circumcircles of the triangles $PAS$ and $PBR$ intersect at $M \\neq P$. Let lines $MP$ and $NQ$ meet at point $X$, lines $AB$ and $CD$ meet at point $K$ and lines $BC$ and $AD$ meet at point $L$. Prove that point $X$ lies on line $KL$.\n"
@title "APMO 2024 P5"
# A transversal and four circumcircles

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray, dash=dashed]
A = on(ω, 355)
B = on(ω, 65)
C = on(ω, 238)
D = on(ω, 265)
q = polygon(A, B, C, D)
R = on(segment(B, C), 39/50) [label_angle=155, label_dist=12]
S = on(segment(A, D), 43/100)
l = line(R, S) [color=purple, label="ℓ"]
Q = intersect(l, ray(C, reflect(D, C)))
P = intersect(l, ray(A, reflect(B, A))) [label_angle=335, label_dist=15]
u = circumcircle(Q, C, R) [color=blue]
v = circumcircle(Q, D, S) [color=blue]
N = intersect(u, v, other(Q))
g = circumcircle(P, A, S) [color=teal]
h = circumcircle(P, B, R) [color=teal]
M = intersect(g, h, other(P))
m = line(M, P) [color=gray]
n = line(N, Q) [color=gray]
X = intersect(m, n)
K = intersect(line(A, B), line(C, D))
L = intersect(line(B, C), line(A, D))
k = line(K, L) [color=purple]
s_1 = segment(K, B) [color=gray, dash=dashed]
s_2 = segment(K, Q) [color=gray, dash=dashed]
s_3 = segment(L, B) [color=gray, dash=dashed]
s_4 = segment(L, A) [color=gray, dash=dashed]

claim X on k
