@version 2
@writeup "## JBMO 2025 P3\n\nLet $ABC$ be a right-angled triangle with $\\angle A = 90^\\circ$, let $D$ be the foot of the altitude from $A$ to $BC$, and let $E$ be the midpoint of $DC$. The circumcircle of $ABD$ intersects $AE$ again at point $F$. Let $X$ be the intersection of the lines $AB$ and $DF$. Prove that $XD = XC$.\n"
@title "JBMO 2025 P3"
# A midpoint on the hypotenuse and a second intersection

A = (0, 0)
B = (-4, 0)
C = on(perp(A, line(A, B)), -37/40)
abc = polygon(A, B, C)
D = foot(A, B, C)
h = segment(A, D) [color=gray]
E = midpoint(D, C)
ω = circumcircle(A, B, D) [color=blue]
F = intersect(ω, line(A, E), other(A))
e = segment(A, E) [color=teal]
X = intersect(line(A, B), line(D, F))
b = segment(A, X)
x = segment(D, X) [color=purple]
c = segment(C, X) [color=purple]

claim XD = XC
