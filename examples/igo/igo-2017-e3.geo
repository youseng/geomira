@version 2
@writeup "## IGO 2017 Elementary P3\n\nIn the regular pentagon $ABCDE$, the perpendicular at $C$ to $CD$ meets $AB$ at $F$. Prove that $AE+AF=BE$.\n"
@title "IGO 2017 Elementary P3"
# A perpendicular in a regular pentagon

A = (-2, 3)
B = (2, 3)
C = rotate(A, B, 108)
D = rotate(B, C, 108)
E = rotate(C, D, 108)
q = polygon(A, B, C, D, E)
F = intersect(line(A, B), perp(C, line(C, D)))
s_1 = segment(C, F) [color=teal]
s_2 = segment(B, E) [color=purple]
r = mark_right(F, C, D) [color=teal]

claim AE + AF = BE
