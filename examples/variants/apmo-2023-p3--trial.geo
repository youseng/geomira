@version 2
@writeup "## APMO 2023 P3\n\nLet $ABCD$ be a parallelogram. Let $W, X, Y$, and $Z$ be points on sides $AB, BC, CD$, and $DA$, respectively, such that the incenters of triangles $AWZ, BXW, CYX$ and $DZY$ form a parallelogram. Prove that $WXYZ$ is a parallelogram.\n"
@title "APMO 2023 P3"
# Independent side points
# Move W, X, Y and Z on their sides. Check U = V first. Both parallelisms are conditional on that equality.

A = (-3, 3)
B = (4, 3)
C = (3, -2) [label_angle=0]
D = translate(C, B, A)
q = polygon(A, B, C, D)
W = on(segment(A, B), 3/10) [label_angle=90]
X = on(segment(B, C), 3/5) [label_angle=0, label_dist=13]
Y = on(segment(C, D), 3/10) [label_angle=90]
Z = on(segment(A, D), 2/5)
r = polygon(W, X, Y, Z) [color=purple]
I_1 = incenter(A, W, Z)
I_2 = incenter(B, X, W)
I_3 = incenter(C, Y, X) [label_angle=45]
I_4 = incenter(D, Z, Y)
u = polygon(I_1, I_2, I_3, I_4) [color=teal]
U = midpoint(I_1, I_3) [hidden]
V = midpoint(I_2, I_4) [hidden]

claim U = V
claim WX ∥ ZY
claim XY ∥ WZ
