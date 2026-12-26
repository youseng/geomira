@version 2
@writeup "## IGO 2021 Intermediate P2\n\nLet $ABCD$ be a parallelogram. Points $E, F$ lie on the sides $AB, CD$ respectively, such that $\\angle EDC = \\angle FBC$ and $\\angle ECD = \\angle FAD$. Prove that $AB \\geq 2BC$.\n"
@title "IGO 2021 Intermediate P2"
# Two pairs of equal angles in a parallelogram

A = (0, 0)
D = (1.2, 4)
E = (2.4, 0)
R = apply(inversion(circle(A, D)), E) [hidden]
B = translate(E, A, R)
C = translate(B, A, D)
F = translate(E, A, D)
quad = polygon(A, B, C, D)
ed = segment(E, D) [color=teal]
fb = segment(F, B) [color=teal]
ec = segment(E, C) [color=blue]
fa = segment(F, A) [color=blue]
j = mark_angle(E, D, C) [color=teal]
k = mark_angle(F, B, C) [color=teal]
l = mark_angle(E, C, D, 2) [color=blue]
m = mark_angle(F, A, D, 2) [color=blue]
