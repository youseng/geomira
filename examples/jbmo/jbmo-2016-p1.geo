@version 2
@writeup "## JBMO 2016 P1\n\nA trapezoid $ABCD(AB \\parallel CD, AB>CD)$ is circumscribed. The incircle of the triangle $ABC$ touches the lines $AB$ and $AC$ at the points $M$ and $N$, respectively. Prove that the incenter of the trapezoid $ABCD$ lies on the line $MN$.\n"
@title "JBMO 2016 P1"
# The two incircles of a trapezoid and a triangle

I = (0, 0) [label=""]
U = (0, -4) [hidden]
V = homothety(U, I, -1) [hidden]
ω = circle(I, U) [color=blue]
l = perp(U, line(I, U)) [hidden]
m = parallel(V, l) [hidden]
A = on(l, -47/20)
B = on(l, 13/8)
C = intersect(m, reflect(l, line(B, I)))
D = intersect(m, reflect(l, line(A, I)))
q = polygon(A, B, C, D)
a = segment(A, C)
J = incenter(A, B, C) [hidden]
M = foot(J, A, B)
N = foot(J, A, C) [label_angle=330]
u = circle(J, M) [color=teal]
s = line(M, N) [color=purple]

claim I on MN
