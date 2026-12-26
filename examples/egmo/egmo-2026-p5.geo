@version 2
@writeup "## EGMO 2026 P5\n\nLet $ABC$ be an acute triangle with $AC > AB$. Denote by $\\omega$ its circumcircle and by $O$ its circumcentre. Let $K$ be the intersection of the tangents to $\\omega$ at $B$ and $C$. Circle $ABK$ intersects line $BC$ again at $Z \\neq B$. Let $L$ be the midpoint of $KZ$. Let $X$ be the intersection of lines $KZ$ and $AB$. Let $V$ be the point on circle $ABL$ on the same side of $BC$ as $A$ such that $OV$ is perpendicular to $KZ$. Prove that $LV$ is perpendicular to $CX$.\n"
@title "EGMO 2026 P5"
# Paired tangents and a midpoint on a secant

A = (-3.3, 6.7)
B = (-4, 0)
C = (4, 0) [label_angle=270]
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = circumcenter(A, B, C)
K = intersect(perp(B, line(O, B)), perp(C, line(O, C)))
u = circumcircle(A, B, K) [color=teal]
Z = intersect(u, line(B, C), other(B))
L = midpoint(K, Z) [label_angle=90]
X = intersect(line(K, Z), line(A, B))
v = circumcircle(A, B, L) [color=purple]
V = intersect(v, perp(O, line(K, Z)), same_side(A, line(B, C))) [label_angle=15, label_dist=15]
s = segment(B, K)
t = segment(C, K)
a = segment(X, Z) [color=gray]
b = segment(B, Z) [color=gray]
c = segment(X, A) [color=gray]
h = segment(O, V) [color=gray, dash=dashed]
p = segment(L, V) [color=orange]
q = segment(C, X) [color=orange]

claim LV perp CX
