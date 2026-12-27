@version 2
@writeup "## China TST 2015 P1\n\nAs shown in the figure, a circle $\\Gamma$ through vertex $A$ of $\\triangle ABC$ meets sides $AC,AB$ at $E,F$, respectively, and meets the circumcircle of $\\triangle ABC$ again at $P$. Prove that the reflection of $P$ in line $EF$ lies on line $BC$ if and only if $\\Gamma$ passes through the circumcenter $O$ of $\\triangle ABC$.\n"
@title "China TST 2015 P1"
# Reflection in a chord joining two sides of a triangle
# Source: https://www.zyymat.com/2015-china-imo-team-selection-test-1.html
# Test 1, Day 1, Problem 1. English translation from Chinese.

# Slide E and F independently in the open sides. Compare O on Γ with the reflected point Q on BC.

A = (-1.3, 5.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
E = on(segment(A, C), 43/100)
F = on(segment(A, B), 1721/2700)
Γ = circumcircle(A, E, F) [color=teal, width=2, label="Γ"]
P = intersect(Γ, ω, other(A))
ef = segment(E, F) [color=purple, width=2]
Q = reflect(P, line(E, F)) [color=purple, label="P'"]
pq = segment(P, Q) [dash=dashed, color=purple]
