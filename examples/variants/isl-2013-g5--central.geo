@version 2
@writeup "## ISL 2013 G5\n\nLet $ABCDEF$ be a convex hexagon with $AB=DE$, $BC=EF$, $CD=FA$, and $\\angle A-\\angle D=\\angle C-\\angle F=\\angle E-\\angle B$.\n\nProve that the diagonals $AD,BE$, and $CF$ are concurrent.\n"
@title "ISL 2013 G5"
# Centrally symmetric hexagon
# Vary A, B, C and F independently in convex order for the zero-difference case.

A = (-4, -2)
B = (1, -2)
F = (-5, 2)
C = (3, 1)
D = translate(C, A, F)
E = translate(D, B, A)
q = polygon(A, B, C, D, E, F)
s_1 = segment(A, D) [color=blue]
s_2 = segment(B, E) [color=teal]
s_3 = segment(C, F) [color=purple]

claim AD, BE, CF concurrent
