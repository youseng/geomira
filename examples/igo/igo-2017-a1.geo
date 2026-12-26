@version 2
@writeup "## IGO 2017 Advanced P1\n\nIn triangle $ABC$, the incircle, with center $I$, touches the side $BC$ at point $D$. Line $DI$ meets $AC$ at $X$. The tangent line from $X$ to the incircle (different from $AC$) intersects $AB$ at $Y$. If $YI$ and $BC$ intersect at point $Z$, prove that $AB=BZ$.\n"
@title "IGO 2017 Advanced P1"
# A second tangent from the line through a contact radius

A = (-3.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
u = incircle(A, B, C) [color=blue]
D = foot(I, B, C)
X = intersect(line(D, I), line(A, C))
T = tangent_point(X, u, far_from(foot(I, A, C))) [hidden]
Y = intersect(line(X, T), line(A, B))
Z = intersect(line(Y, I), line(B, C))
s_1 = segment(D, X) [color=gray]
s_2 = segment(X, Y) [color=teal]
s_3 = segment(Y, Z) [color=purple]

claim AB = BZ
