@version 2
@writeup "## IGO 2016 Advanced P3\n\nLet $P$ be the intersection point of sides $AD$ and $BC$ of a convex quadrilateral $ABCD$. Suppose that $I_1$ and $I_2$ are the incenters of triangles $PAB$ and $PDC$, respectively. Let $O$ be the circumcenter of $PAB$, and $H$ the orthocenter of $PDC$. Show that the circumcircles of triangles $AI_1B$ and $DHC$ are tangent together if and only if the circumcircles of triangles $AOB$ and $DI_2C$ are tangent together.\n"
@title "IGO 2016 Advanced P3"
# Two pairs of circumcircles and their tangencies

# The four vertices are free. Require convex order and a finite P.
# Drag one vertex and compare the two contact tests. Both may turn false together.
A = (-0.1, -1)
B = (-1, 1.3)
C = (1.3133585621896533, 3.208520813806464)
D = (1.4448868655686042, -0.6847169662104888)
P = intersect(line(A, D), line(B, C))
I_1 = incenter(P, A, B) [label_angle=0, label_dist=7]
O = circumcenter(P, A, B)
u = circumcircle(A, I_1, B) [color=blue]

q = polygon(A, B, C, D)
s_1 = segment(P, A)
s_2 = segment(P, B)
H = orthocenter(P, D, C)
I_2 = incenter(P, D, C) [label_angle=60, label_dist=9]
v = circumcircle(D, H, C) [color=blue]
w = circumcircle(A, O, B) [color=teal, dash=dashed]
z = circumcircle(D, I_2, C) [color=teal, dash=dashed]

claim tangent(u, v)
claim tangent(w, z)

assume convex(A, B, C, D)
