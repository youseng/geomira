@version 2
@writeup "## IMO 1991 P1\n\nGiven a triangle $ABC$, let $I$ be the center of its inscribed circle. The internal bisectors of the angles $A$, $B$, $C$ meet the opposite sides in $A'$, $B'$, $C'$ respectively. Prove that\n\n$$\\frac{1}{4}<\\frac{AI\\cdot BI\\cdot CI}{AA'\\cdot BB'\\cdot CC'}\\leq\\frac{8}{27}.$$\n"
@title "IMO 1991 P1"
# Three angle bisectors and the center of an inscribed circle

B = (-4, 0)
C = (4, 0)
A = (-1.6, 5.4)
abc = polygon(A, B, C)
w = incircle(A, B, C) [color=gray]
I = center(w) [label_angle=66, label_dist=15]
A' = intersect(line(A, I), segment(B, C))
B' = intersect(line(B, I), segment(C, A))
C' = intersect(line(C, I), segment(A, B))
a = segment(A, A') [color=teal]
b = segment(B, B') [color=blue]
c = segment(C, C') [color=purple]
