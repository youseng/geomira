@version 2
@writeup "## IGO 2026 Elementary P3\n\nLet $ABCD$ be a parallelogram such that $\\angle DAC = 90^\\circ$ and $BD = \\sqrt{3}\\,AC$. The line through $A$ perpendicular to $CD$ meets the line $BD$ at $K$. Prove that $BD = 4AK$.\n"
@title "IGO 2026 Elementary P3"
# A right angle between a side and a diagonal

A = (-4, 0)
C = (4, 0)
D = rotate(homothety(C, A, 1/sqrt(2)), A, 90)
B = translate(C, D, A)
q = polygon(A, B, C, D)
a = segment(A, C)
b = segment(B, D) [color=blue]
K = intersect(perp(A, line(C, D)), line(B, D))
k = segment(A, K) [color=purple]
r = mark_right(D, A, C)

claim BD = 4·AK
