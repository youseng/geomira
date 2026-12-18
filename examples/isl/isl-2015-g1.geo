@version 2
@writeup "## ISL 2015 G1\n\nLet $ABC$ be an acute triangle with orthocenter $H$. Let $G$ be the point such that the quadrilateral $ABGH$ is a parallelogram. Let $I$ be the point on the line $GH$ such that $AC$ bisects $HI$. Suppose that the line $AC$ intersects the circumcircle of the triangle $GCI$ at $C$ and $J$.\n\nProve that $IJ=AH$.\n"
@title "ISL 2015 G1"
# An orthocentre and a parallelogram

A = (-2, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
G = translate(H, A, B)
q = polygon(A, B, G, H) [color=teal]
M = intersect(line(A, C), line(G, H)) [hidden]
I = reflect(H, M)
w = circumcircle(G, C, I) [color=blue]
J = intersect(line(A, C), w, other(C))
s_1 = segment(G, I) [color=gray]
s_2 = segment(I, J) [color=purple]
s_3 = segment(A, H) [color=purple]
a = line(A, C) [color=gray]

claim IJ = AH
