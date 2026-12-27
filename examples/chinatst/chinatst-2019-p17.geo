@version 2
@writeup "## China TST 2019 P17\n\nIn $\\Delta ABC$, $AD \\perp BC$ at $D$. $E,F$ lie on line $AB$, such that $BD=BE=BF$. Let $I,J$ be the incenter and $A$-excenter. Prove that there exist two points $P,Q$ on the circumcircle of $\\Delta ABC$ , such that $PB=QC$, and $\\Delta PEI \\sim \\Delta QFJ$ .\n"
@title "China TST 2019 P17"
# An altitude and two points at equal distances on a sideline
# Source: https://artofproblemsolving.com/community/c6h1812084p12076519
# Test 3, Day 2, Problem 5.

# The signed position of E along BA follows the projection of A onto BC. Keep E and F distinct.

@layer centers
A = (-1.25, 5.8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
D = foot(A, B, C)
ad = segment(A, D)
r = mark_right(A, D, translate(D, B, C))
E = divide(B, A, cos(angle(A, B, C)))
F = reflect(E, B)
bf = segment(B, F) [dash=dashed]
m = mark_segment(B, D)
n = mark_segment(B, E)
p = mark_segment(B, F)
I = incenter(A, B, C) [color=teal]
J = excenter(A, B, C) [color=teal]
u = circle(I, foot(I, B, C)) [color=teal, dash=dashed, layers=centers]
v = circle(J, foot(J, B, C)) [color=teal, dash=dashed, layers=centers]
