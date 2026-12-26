@version 2
@writeup "## IGO 2026 Advanced P1\n\nLet $ABC$ be a triangle. Point $K$ lies on $AC$ such that $BK = BC$ ($K \\ne C$). Let $A'$ be the reflection of $A$ about $B$. Prove that the distance from $A'$ to the line through $C$ perpendicular to $AC$ is equal to $AK$.\n"
@title "IGO 2026 Advanced P1"
# Reflection in B and a perpendicular through C

A = (-4, 0)
B = (1.3, 4.6)
C = (4, 0)
abc = polygon(A, B, C)
K = intersect(line(A, C), circle(B, C), other(C))
k = segment(B, K) [color=teal]
A' = homothety(A, B, -1)
a = segment(B, A') [color=gray]
l = perp(C, line(A, C)) [color=blue]
J = foot(A', l) [label=""]
h = segment(A', J) [color=purple]
r = mark_right(A', J, C)

claim A'J = AK
