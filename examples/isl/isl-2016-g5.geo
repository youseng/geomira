@version 2
@writeup "## ISL 2016 G5\n\nLet $D$ be the foot of perpendicular from $A$ to the Euler line (the line passing through the circumcentre and the orthocentre) of an acute scalene triangle $ABC$. A circle $\\omega$ with centre $S$ passes through $A$ and $D$, and it intersects sides $AB$ and $AC$ at $X$ and $Y$ respectively. Let $P$ be the foot of altitude from $A$ to $BC$, and let $M$ be the midpoint of $BC$.\n\nProve that the circumcentre of triangle $XSY$ is equidistant from $P$ and $M$.\n"
@title "ISL 2016 G5"
# A perpendicular to the Euler line

A = (-1.8, 9)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
H = orthocenter(A, B, C)
e = line(O, H) [color=gray]
D = foot(A, e)
S = on(perp_bisector(A, D), -1/12)
ω = circle(S, A) [color=blue, label="ω"]
X = intersect(segment(A, B), ω, other(A))
Y = intersect(segment(A, C), ω, other(A))
P = foot(A, B, C)
M = midpoint(B, C)
s_1 = segment(A, D) [color=gray]
s_2 = segment(A, P) [color=gray]
K = circumcenter(X, S, Y)
s_3 = segment(S, X) [color=blue]
s_4 = segment(S, Y) [color=blue]
s_5 = segment(K, P) [color=purple]
s_6 = segment(K, M) [color=purple]

claim KP = KM
