@version 2
@writeup "## IGO 2019 Elementary P2\n\nAs shown in the figure, there are two rectangles $ABCD$ and $PQRD$ with the same area, and with parallel corresponding edges. Let points $N$, $M$ and $T$ be the midpoints of segments $QR$, $PC$ and $AB$, respectively. Prove that points $N,M$ and $T$ lie on the same line.\n"
@title "IGO 2019 Elementary P2"
# Equal-area rectangles sharing one corner

D = (0, 0) [label_angle=225]
A = (-5, 0)
C = on(ray(D, rotate(A, D, 90)), 1/2)
B = translate(A, D, C)
P = on(ray(D, reflect(C, D)), 3/2)
R = divide(D, A, -dist(D, C)/dist(D, P))
Q = translate(P, D, R)
first = polygon(A, B, C, D) [color=blue]
second = polygon(P, Q, R, D) [color=teal]
N = midpoint(Q, R)
M = midpoint(P, C)
T = midpoint(A, B)
s = segment(T, N) [color=purple, dash=dashed]

claim collinear(N, M, T)
