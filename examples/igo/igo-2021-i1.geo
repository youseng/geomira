@version 2
@writeup "## IGO 2021 Intermediate P1\n\nLet $ABC$ be a triangle with $AB = AC$. Let $H$ be the orthocenter of $ABC$. Point $E$ is the midpoint of $AC$ and point $D$ lies on the side $BC$ such that $3CD = BC$. Prove that $BE \\perp HD$.\n"
@title "IGO 2021 Intermediate P1"
# An orthocenter and a trisection point

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 7/10)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
E = midpoint(A, C) [label_angle=250]
D = divide(C, B, 1/3)
be = segment(B, E) [color=blue]
hd = segment(H, D) [color=teal]
a = mark_angle(A, B, C)
b = mark_angle(B, C, A)
c = mark_segment(A, E, 2) [color=teal]
d = mark_segment(E, C, 2) [color=teal]

claim perpendicular(be, hd)
