@version 2
@writeup "## Malaysian APMO Camp Selection Test 2023 P3\n\nLet triangle $ABC$ with $AB<AC$ has orthocenter $H$, and let the midpoint of $BC$ be $M$. The internal angle bisector of $\\angle BAC$ meet $CH$ at $X$, and the external angle bisector of $\\angle BAC$ meet $BH$ at $Y$. The circles $(BHX)$ and $(CHY)$ meet again at $Z$.\n\nProve that $\\angle HZM=90^{\\circ}$.\n"
@title "Malaysian APMO Camp Selection Test 2023 P3"
# Two angle bisectors meeting the altitudes
# Source: https://artofproblemsolving.com/community/c6h3018272p27123990

A = (-3, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
M = midpoint(B, C)
X = intersect(bisector(B, A, C), line(C, H))
Y = intersect(ext_bisector(B, A, C), line(B, H))
ch = segment(C, H) [color=gray]
by = segment(B, Y) [color=gray]
ax = segment(A, X) [color=blue]
ay = segment(A, Y) [color=teal]
u = circumcircle(B, H, X) [color=blue]
v = circumcircle(C, H, Y) [color=teal]
Z = intersect(u, v, other(H))
hz = segment(H, Z) [color=purple]
zm = segment(Z, M) [color=purple]

claim ∠HZM = 90
