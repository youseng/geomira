@version 2
@writeup "## ISL 2019 G2\n\nLet $ABC$ be an acute-angled triangle and let $D$, $E$, and $F$ be the feet of altitudes from $A$, $B$, and $C$ to sides $BC$, $CA$, and $AB$, respectively. Denote by $\\omega_B$ and $\\omega_C$ the incircles of triangles $BDF$ and $CDE$, and let these circles be tangent to segments $DF$ and $DE$ at $M$ and $N$, respectively. Let line $MN$ meet circles $\\omega_B$ and $\\omega_C$ again at $P\\ne M$ and $Q\\ne N$, respectively.\n\nProve that $MP=NQ$.\n"
@title "ISL 2019 G2"
# Incircles between altitude feet

A = (1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = foot(A, B, C)
E = foot(B, C, A)
F = foot(C, A, B)
s_1 = segment(A, D) [color=gray, dash=dashed]
s_2 = segment(B, E) [color=gray, dash=dashed]
s_3 = segment(C, F) [color=gray, dash=dashed]
s_4 = segment(D, F) [color=gray]
s_5 = segment(D, E) [color=gray]
ω_B = incircle(B, D, F) [color=blue]
ω_C = incircle(C, D, E) [color=teal]
M = foot(center(ω_B), line(D, F))
N = foot(center(ω_C), line(D, E))
m = line(M, N) [color=purple]
P = intersect(m, ω_B, other(M))
Q = intersect(m, ω_C, other(N))

claim MP = NQ
