@version 2
@writeup "## ISL 2021 G2\n\nLet $ABCD$ be a convex quadrilateral circumscribed around a circle with centre $I$. Let $\\omega$ be the circumcircle of the triangle $ACI$. The extensions of $BA$ and $BC$ beyond $A$ and $C$ meet $\\omega$ at $X$ and $Z$, respectively. The extensions of $AD$ and $CD$ beyond $D$ meet $\\omega$ at $Y$ and $T$, respectively.\n\nProve that the perimeters of the (possibly self-intersecting) quadrilaterals $ADTX$ and $CDYZ$ are equal.\n"
@title "ISL 2021 G2"
# Perimeters of two extended quadrilaterals

I = (0, 0)
w = circle(I, 3) [color=teal]
A = (-3, 7/2)
C = (15/4, -1)
a = tangent_from(A, w, orient(-)) [hidden]
d = tangent_from(A, w, orient(+)) [hidden]
b = tangent_from(C, w, orient(+)) [hidden]
c = tangent_from(C, w, orient(-)) [hidden]
B = intersect(a, b)
D = intersect(c, d)
q = polygon(A, B, C, D)
ω = circumcircle(A, I, C) [color=blue, label="ω"]
X = intersect(a, ω, other(A))
Z = intersect(b, ω, other(C))
Y = intersect(d, ω, other(A))
T = intersect(c, ω, other(C))
s_1 = segment(A, X) [color=gray]
s_2 = segment(C, Z) [color=gray]
s_3 = segment(D, Y) [color=gray]
s_4 = segment(D, T) [color=gray]
s_5 = segment(T, X) [color=purple]
s_6 = segment(Y, Z) [color=purple]
