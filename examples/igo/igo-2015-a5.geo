@version 2
@writeup "## IGO 2015 Advanced P5\n\nRectangles $ABA_1B_2$, $BCB_1C_2$, $CAC_1A_2$ lie outside triangle $ABC$. Let $C'$ be a point such that $C'A_1 \\perp A_1C_2$ and $C'B_2 \\perp B_2C_1$. Points $A'$ and $B'$ are defined similarly. Prove that lines $AA'$, $BB'$, $CC'$ concur.\n"
@title "IGO 2015 Advanced P5"
# Three rectangles outside a triangle

A = (-0.8, 6) [label_angle=65, label_dist=16]
B = (-4, 0)
C = (4, 0) [label_angle=90]
abc = polygon(A, B, C)
A_1 = on(ray(B, rotate(A, B, 90)), 3/5)
B_2 = translate(A_1, B, A)
B_1 = on(ray(C, rotate(B, C, 90)), 9/20)
C_2 = translate(B_1, C, B)
C_1 = on(ray(A, rotate(C, A, 90)), 1/2)
A_2 = translate(C_1, A, C)
q_1 = polygon(A, B, A_1, B_2)
q_2 = polygon(B, C, B_1, C_2)
q_3 = polygon(C, A, C_1, A_2)

g = segment(A_1, C_2) [color=gray, dash=dashed]
h = segment(B_2, C_1) [color=gray, dash=dashed]
k = segment(B_1, A_2) [color=gray, dash=dashed]
C' = intersect(perp(A_1, g), perp(B_2, h))
A' = intersect(perp(B_1, k), perp(C_2, g))
B' = intersect(perp(C_1, h), perp(A_2, k)) [label_angle=61, label_dist=17]
s_1 = segment(C', A_1) [color=teal]
s_2 = segment(C', B_2) [color=teal]
s_3 = segment(A', B_1) [color=teal]
s_4 = segment(A', C_2) [color=teal]
s_5 = segment(B', C_1) [color=teal]
s_6 = segment(B', A_2) [color=teal]

a = segment(A, A') [color=purple]
b = segment(B, B') [color=purple]
c = segment(C, C') [color=purple]
T = intersect(line(A, A'), line(B, B')) [color=purple]

claim concurrent(line(A, A'), line(B, B'), line(C, C'))
