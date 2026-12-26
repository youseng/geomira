@version 2
@writeup "## JBMO 2022 P2\n\nLet $ABC$ be an acute triangle such that $AH=HD$, where $H$ is the orthocenter of $ABC$ and $D \\in BC$ is the foot of the altitude from the vertex $A$. Let $\\ell$ denote the line through $H$ which is tangent to the circumcircle of the triangle $BHC$. Let $S$ and $T$ be the intersection points of $\\ell$ with $AB$ and $AC$, respectively. Denote the midpoints of $BH$ and $CH$ by $M$ and $N$, respectively. Prove that the lines $SM$ and $TN$ are parallel.\n"
@title "JBMO 2022 P2"
# A tangent through the midpoint of an altitude

B = (-4, 0)
C = (4, 0)
D = on(segment(B, C), 2/5)
r = sqrt(2 * dist(B, D) / dist(C, D))
A = rotate(homothety(C, D, r), D, 90)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
a = segment(A, D)
ω = circumcircle(B, H, C) [color=blue]
O = circumcenter(B, H, C) [hidden]
l = perp(H, line(O, H)) [color=purple, label="ℓ"]
S = intersect(l, line(A, B))
T = intersect(l, line(A, C))
b = segment(B, H) [color=gray]
c = segment(C, H) [color=gray]
M = midpoint(B, H)
N = midpoint(C, H)
s = line(S, M) [color=teal]
t = line(T, N) [color=teal]

claim SM ∥ TN
