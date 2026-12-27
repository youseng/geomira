@version 2
@writeup "## ISL 2010 G6\n\nThe vertices $X$, $Y$, $Z$ of an equilateral triangle $XYZ$ lie respectively on the sides $BC$, $CA$, $AB$ of an acute-angled triangle $ABC$.\n\nProve that the incenter of triangle $ABC$ lies inside triangle $XYZ$.\n"
@title "ISL 2010 G6"
# An inscribed equilateral triangle and the incentre

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
X = on(segment(B, C), 0.61)
# Keep ABC acute. The quotient is +1 for counterclockwise ABC and -1 for its reflection.
θ = 60*(90-dangle(B, A, C))/(90-angle(B, A, C))
Y = intersect(segment(C, A), rotate(segment(A, B), X, -θ))
Z = rotate(Y, X, θ)
q = polygon(X, Y, Z) [color=teal]
I = incenter(A, B, C)
