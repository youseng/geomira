@version 2
@writeup "## ISL 2020 G5\n\nLet $ABCD$ be a cyclic quadrilateral with no two sides parallel. Let $K$, $L$, $M$, and $N$ be points lying on sides $AB$, $BC$, $CD$, and $DA$, respectively, such that $KLMN$ is a rhombus with $KL\\parallel AC$ and $LM\\parallel BD$. Let $\\omega_1$, $\\omega_2$, $\\omega_3$, and $\\omega_4$ be the incircles of triangles $ANK$, $BKL$, $CLM$, and $DMN$, respectively.\n\nProve that the internal common tangents to $\\omega_1$ and $\\omega_3$ and the internal common tangents to $\\omega_2$ and $\\omega_4$ are concurrent.\n"
@title "ISL 2020 G5"
# Four incircles around a rhombus

O = (0, 0) [hidden]
w = circle(O, 5) [color=gray]
A = on(w, 130)
B = on(w, 210)
C = on(w, 302)
D = on(w, 15)
q = polygon(A, B, C, D)
t_0 = dist(B, D) / (dist(A, C) + dist(B, D))
K = on(segment(B, A), t_0)
L = on(segment(B, C), t_0)
M = on(segment(D, C), t_0)
N = on(segment(D, A), t_0)
r = polygon(K, L, M, N)
ω_1 = incircle(A, N, K) [color=blue]
ω_2 = incircle(B, K, L) [color=teal]
ω_3 = incircle(C, L, M) [color=blue]
ω_4 = incircle(D, M, N) [color=teal]
a = tangent(ω_1, ω_3, along(+), orient(+)) [color=blue]
b = tangent(ω_1, ω_3, along(+), orient(-)) [color=blue]
c = tangent(ω_2, ω_4, along(+), orient(+)) [color=teal]
d = tangent(ω_2, ω_4, along(+), orient(-)) [color=teal]

claim a, b, c, d concurrent
