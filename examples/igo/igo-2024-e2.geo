@version 2
@writeup "## IGO 2024 Elementary P2\n\n$ABCD$ is a square with side length 20. A light beam is radiated from $A$ and intersects sides $BC,CD,DA$ respectively and reaches the midpoint of side $AB$. What is the length of the path that the beam has taken?\n"
@title "IGO 2024 Elementary P2"
# A light path with three reflections

A = (-10, -10)
B = on(circle(A, 20), 0)
C = rotate(A, B, -90)
D = translate(A, B, C)
square = polygon(A, B, C, D)
M = midpoint(A, B)
U = reflect(M, line(D, A)) [hidden]
V = reflect(U, line(C, D)) [hidden]
W = reflect(V, line(B, C)) [hidden]
X = intersect(ray(A, W), segment(B, C))
Y = intersect(ray(X, V), segment(C, D))
Z = intersect(ray(Y, U), segment(D, A))
ax = segment(A, X) [color=blue]
xy = segment(X, Y) [color=blue]
yz = segment(Y, Z) [color=blue]
zm = segment(Z, M) [color=blue]
m = mark_segment(A, M)
n = mark_segment(M, B)
