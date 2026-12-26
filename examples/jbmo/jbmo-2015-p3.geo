@version 2
@writeup "## JBMO 2015 P3\n\nLet $\\triangle ABC$ be an acute triangle. The lines $l_{1}, l_{2}$ are perpendicular to $AB$ at the points $A, B$ respectively. The perpendicular lines from the midpoint $M$ of $AB$ to the sides of the triangle $AC, BC$ intersect the lines $l_{1}, l_{2}$ at the points $E, F$, respectively. If $D$ is the intersection point of $EF$ and $MC$, prove that\n\n$$\\angle ADB=\\angle EMF$$\n"
@title "JBMO 2015 P3"
# Perpendiculars through the midpoint and the endpoints

A = (-4, 0)
B = (4, 0)
C = (-1.2, 5.1)
abc = polygon(A, B, C)
l_1 = perp(A, line(A, B)) [color=gray, label="l_1"]
l_2 = perp(B, line(A, B)) [color=gray, label="l_2"]
M = midpoint(A, B)
E = intersect(l_1, perp(M, line(A, C)))
F = intersect(l_2, perp(M, line(B, C)))
a = segment(M, E) [color=blue]
b = segment(M, F) [color=blue]
e = segment(E, F) [color=teal]
m = segment(M, C) [color=teal]
D = intersect(e, m)
h = segment(A, D) [color=purple]
g = segment(B, D) [color=purple]

claim ∠ADB = ∠EMF
