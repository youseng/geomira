@version 2
@writeup "## IMO 2025 P2\n\nCircles $\\Omega$ and $\\Gamma$, centred at $M$ and $N$, intersect in two different points $A$ and $B$. The smaller circle is $\\Omega$. Take $C$ on $\\Omega$ and $D$ on $\\Gamma$ so that $C,M,N,D$ lie in this order on a straight line.\n\nLet $P$ be the circumcentre of $ACD$. Besides $A$, the line $AP$ cuts $\\Omega$ at $E$ and $\\Gamma$ at $F$. Let $H$ be the orthocentre of $PMN$, where its three altitudes meet.\n\nShow that the parallel to $AP$ through $H$ touches the circle through $B,E,F$.\n"
@title "IMO 2025 P2"

M = (-2, 0)
N = (2, 0)
Ω = circle(M, 3) [color=blue, label="Ω"]
Γ = circle(N, 24/5) [color=teal, label="Γ"]
A = intersect(Ω, Γ, orient(+))
B = intersect(Ω, Γ, other(A))
m = line(M, N) [color=gray]
C = intersect(m, Ω, far_from(N))
D = intersect(m, Γ, far_from(M))
P = circumcenter(A, C, D)
p = line(A, P) [color=gray]
E = intersect(p, Ω, other(A))
F = intersect(p, Γ, other(A))
H = orthocenter(P, M, N)
pm = segment(P, M) [color=gray, dash=dashed]
pn = segment(P, N) [color=gray, dash=dashed]
h = parallel(H, p) [color=purple]
w = circumcircle(B, E, F) [color=purple]

claim tangent(h, w)
