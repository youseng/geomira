@version 2
@writeup "## APMO 2023 P3\n\nLet $ABCD$ be a parallelogram. Let $W, X, Y$, and $Z$ be points on sides $AB, BC, CD$, and $DA$, respectively, such that the incenters of triangles $AWZ, BXW, CYX$ and $DZY$ form a parallelogram. Prove that $WXYZ$ is a parallelogram.\n"
@title "APMO 2023 P3"
# A quadrilateral formed by four incentres

A = (-3, 3)
B = (4, 3)
C = (3, -2) [label_angle=0]
D = translate(C, B, A)
q = polygon(A, B, C, D)
W = on(segment(A, B), 3/10) [label_angle=90]
X = on(segment(B, C), 3/5) [label_angle=0, label_dist=13]
# T places Y and Z by parallels. When moving T keep both points inside their sides.
# Move T such that dist(U, line(A, B)) = dist(V, line(A, B)) and dist(U, line(A, D)) = dist(V, line(A, D))
T = (3/2, 1) [hidden]
Y = intersect(parallel(T, line(B, C)), segment(C, D)) [label_angle=90]
Z = intersect(parallel(T, line(A, B)), segment(D, A))
r = polygon(W, X, Y, Z) [color=purple]
I_1 = incenter(A, W, Z)
I_2 = incenter(B, X, W)
I_3 = incenter(C, Y, X) [label_angle=45]
I_4 = incenter(D, Z, Y)
u = polygon(I_1, I_2, I_3, I_4) [color=teal]
U = midpoint(I_1, I_3) [hidden]
V = midpoint(I_2, I_4) [hidden]

claim WX ∥ ZY
claim XY ∥ WZ
