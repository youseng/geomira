@version 2
@writeup "## BMO 2023 P2\n\nIn triangle $ABC$, the incircle touches sides $BC,CA,AB$ at $D,E,F$ respectively. Assume there exists a point $X$ on the line $EF$ such that\n\n$$\\angle{XBC} = \\angle{XCB} = 45^{\\circ}.$$\n\nLet $M$ be the midpoint of the arc $BC$ on the circumcircle of $ABC$ not containing $A$. Prove that the line $MD$ passes through $E$ or $F$.\n"
@title "BMO 2023 P2"
# The contact chord and an arc midpoint

B = (-4, 0)
C = (4, 0)
A = (-4, 6)
abc = polygon(A, B, C)
I = incenter(A, B, C) [hidden]
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B)
ω = circle(I, D) [color=teal]
X = intersect(line(E, F), perp_bisector(B, C))
# Move A such that angle(X, B, C) = 45 and angle(X, C, B) = 45
s = line(E, F) [color=gray]
x = segment(B, X) [color=gray]
y = segment(C, X) [color=gray]
Γ = circumcircle(A, B, C) [color=blue]
M = intersect(Γ, perp_bisector(B, C), opposite_side(A, line(B, C)))
l = line(M, D) [color=purple]
