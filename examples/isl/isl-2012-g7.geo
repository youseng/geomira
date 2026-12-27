@version 2
@writeup "## ISL 2012 G7\n\nLet $ABCD$ be a convex quadrilateral with non-parallel sides $BC$ and $AD$. Assume that there is a point $E$ on the side $BC$ such that the quadrilaterals $ABED$ and $AECD$ are circumscribed.\n\nProve that there is a point $F$ on the side $AD$ such that the quadrilaterals $ABCF$ and $BCDF$ are circumscribed if and only if $AB$ is parallel to $CD$.\n"
@title "ISL 2012 G7"
# Two tangential quadrilaterals on a shared side
# Vary the half-angle strictly between 0° and 90°. Keep both quadrilaterals convex, B–E–C and all eight contacts on the sides.

# Open Layers and select centres to adjust the incircles.
@layer centres [visible=false]
U = (-12, 0) [hidden]
E = (0, 0)
m = line(U, E) [hidden]
angleHalf = param(0, 90, 12)
n = rotate(m, U, 2*angleHalf) [hidden]
b = rotate(ray(U, E), U, angleHalf) [hidden]
I = on(b, 0.91) [layers=centres]
J = on(b, 1.125) [layers=centres]
u = circle(I, foot(I, m)) [color=blue]
v = circle(J, foot(J, m)) [color=teal]
D = intersect(n, tangent_from(E, u, far_from(foot(I, m))))
A = intersect(n, tangent_from(E, v, far_from(foot(J, m))))
B = intersect(m, tangent_from(A, u, far_from(foot(I, n))))
C = intersect(m, tangent_from(D, v, far_from(foot(J, n))))
q = polygon(A, B, C, D)
s_1 = segment(A, E) [color=teal]
s_2 = segment(D, E) [color=blue]
