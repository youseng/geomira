@version 2
@writeup "## IGO 2016 Advanced P3\n\nLet $P$ be the intersection point of sides $AD$ and $BC$ of a convex quadrilateral $ABCD$. Suppose that $I_1$ and $I_2$ are the incenters of triangles $PAB$ and $PDC$, respectively. Let $O$ be the circumcenter of $PAB$, and $H$ the orthocenter of $PDC$. Show that the circumcircles of triangles $AI_1B$ and $DHC$ are tangent together if and only if the circumcircles of triangles $AOB$ and $DI_2C$ are tangent together.\n"
@title "IGO 2016 Advanced P3"
# Contact preset
# Vary the scale while the quadrilateral stays convex and both triangles are defined.

P = (-5, -2)
A = (-0.1, -1)
B = (-1, 1.3)
I_1 = incenter(P, A, B) [label_angle=0, label_dist=7]
O = circumcenter(P, A, B)
u = circumcircle(A, I_1, B) [color=blue]

# Start with the first tangency. Scale a trial triangle about P.
r = param(1.15, 1.6, 1.2)
U = homothety(B, P, r) [hidden]
aux = circumcircle(A, orthocenter(P, A, U), U) [hidden]
a = power(P, aux)
b = power(P, u)
s = radius(aux) + radius(u)
t = dist(center(aux), center(u))
c = (a + b + s * s - t * t) / 2
k = (c + sqrt(c * c - a * b)) / a
D = homothety(A, P, k)
C = homothety(U, P, k)
q = polygon(A, B, C, D)
s_1 = segment(P, A)
s_2 = segment(P, B)
H = orthocenter(P, D, C)
I_2 = incenter(P, D, C) [label_angle=0, label_dist=6]
v = circumcircle(D, H, C) [color=blue]
w = circumcircle(A, O, B) [color=teal, dash=dashed]
z = circumcircle(D, I_2, C) [color=teal, dash=dashed]
