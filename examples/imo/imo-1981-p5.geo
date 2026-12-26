@version 2
@writeup "## IMO 1981 P5\n\nThree congruent circles have a common point $O$ and lie inside a given triangle. Each circle touches a pair of sides of the triangle. Prove that the incenter and the circumcenter of the triangle and the point $O$ are collinear.\n"
@title "IMO 1981 P5"
# Three congruent circles each touching two sides of a triangle

B = (-4, 0)
C = (4, 0)
A = (-3.5, 5.2)
abc = polygon(A, B, C)
I = incenter(A, B, C)
K = circumcenter(A, B, C)
r = radius(incircle(A, B, C))
k = r / (r + dist(K, A))
U = divide(I, A, k) [hidden]
V = divide(I, B, k) [hidden]
W = divide(I, C, k) [hidden]
u = circle(U, foot(U, line(A, B))) [color=blue]
v = circle(V, foot(V, line(B, C))) [color=teal]
w = circle(W, foot(W, line(C, A))) [color=purple]
O = circumcenter(U, V, W) [label_angle=90, label_dist=15]

claim collinear(I, K, O)
