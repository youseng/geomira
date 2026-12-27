@version 2
@writeup "## EGMO 2015 P1\n\nLet $\\triangle ABC$ be an acute-angled triangle, and let $D$ be the foot of the altitude from $C$. The angle bisector of $\\angle ABC$ intersects $CD$ at $E$ and meets the circumcircle $\\omega$ of triangle $\\triangle ADE$ again at $F$. If $\\angle ADF=45^{\\circ}$, show that $CF$ is tangent to $\\omega$.\n"
@title "EGMO 2015 P1"
# An altitude, a bisector and a 45° angle

D = (0, 0)
B = (4, 0)
C = on(perp(D, line(B, D)), -5/4)
E = intersect(segment(C, D), bisector(D, B, C))
F = intersect(line(B, E), bisector(C, D, reflect(B, D)))
ω = circumcircle(D, E, F) [color=blue, label="ω"]
A = intersect(ω, line(B, D), other(D))
abc = polygon(A, B, C)
h = segment(C, D) [color=gray]
g = segment(B, F) [color=purple]
f = segment(D, F) [color=gray]
s = segment(C, F) [color=teal]

claim tangent(CF, ω)
