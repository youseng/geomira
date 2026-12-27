@version 2
@writeup "## ISL 2013 G5\n\nLet $ABCDEF$ be a convex hexagon with $AB=DE$, $BC=EF$, $CD=FA$, and $\\angle A-\\angle D=\\angle C-\\angle F=\\angle E-\\angle B$.\n\nProve that the diagonals $AD,BE$, and $CF$ are concurrent.\n"
@title "ISL 2013 G5"
# Opposite sides and alternating angle differences
# Keep the vertices in convex order. The separate centre-symmetric family also allows C to move independently.

A = (-4, -2)
B = (1, -2)
F = (-5, 2)
θ = param(-90, 90, 13)
U = rotate(B, A, θ) [hidden]
V = rotate(F, A, -θ) [hidden]
C = translate(translate(B, A, U), A, F)
D = translate(C, A, V)
E = translate(D, U, A)
q = polygon(A, B, C, D, E, F)
s_1 = segment(A, D) [color=blue]
s_2 = segment(B, E) [color=teal]
s_3 = segment(C, F) [color=purple]

claim AD, BE, CF concurrent
