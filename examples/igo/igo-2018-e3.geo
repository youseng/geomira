@version 2
@writeup "## IGO 2018 Elementary P3\n\nIn the given figure, $ABCD$ is a parallelogram. We know that $\\angle D = 60^\\circ$, $AD = 2$ and $AB = \\sqrt3 + 1$. Point $M$ is the midpoint of $AD$. Segment $CK$ is the angle bisector of $C$. Find the angle $CKB$.\n"
@title "IGO 2018 Elementary P3"
# A midpoint and the angle bisector of a parallelogram

D = (-2, -1)
θ = param(-35, 35, 0)
A = rotate(translate(D, (0, 0), (2, 0)), D, θ + 60)
C = rotate(translate(D, (0, 0), (1 + sqrt(3), 0)), D, θ)
B = translate(A, D, C)
q = polygon(A, B, C, D)
M = midpoint(A, D)
s = segment(M, B) [color=blue]
K = intersect(s, bisector(D, C, B))
g = segment(C, K) [color=teal]
t_1 = mark_segment(A, M)
t_2 = mark_segment(M, D)
u = mark_angle(D, C, K) [color=teal]
v = mark_angle(K, C, B) [color=teal]
w = mark_angle(C, K, B) [color=purple, label="?"]
