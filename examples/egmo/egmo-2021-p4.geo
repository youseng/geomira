@version 2
@writeup "## EGMO 2021 P4\n\nLet $ABC$ be a triangle with incentre $I$ and let $D$ be an arbitrary point on the side $BC$. Let the line through $D$ perpendicular to $BI$ intersect $CI$ at $E$. Let the line through $D$ perpendicular to $CI$ intersect $BI$ at $F$. Prove that the reflection of $A$ in the line $EF$ lies on the line $BC$.\n"
@title "EGMO 2021 P4"
# Perpendiculars to the bisectors through a variable point

A = (1.4, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
D = on(segment(B, C), 7/25)
b = line(B, I) [color=gray]
c = line(C, I) [color=gray]
E = intersect(perp(D, b), c)
F = intersect(perp(D, c), b)
u = segment(D, E) [color=teal]
v = segment(D, F) [color=teal]
a = line(E, F) [color=blue]
A' = reflect(A, a) [color=purple]
s = segment(A, A') [color=purple, dash=dashed]
l = line(B, C) [color=gray, dash=dashed]

claim A' on l
