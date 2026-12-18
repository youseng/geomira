@version 2
@writeup "## ISL 2017 G1\n\nLet $ABCDE$ be a convex pentagon such that $AB=BC=CD$, $\\angle EAB=\\angle BCD$, and $\\angle EDC=\\angle CBA$.\n\nProve that the perpendicular line from $E$ to $BC$ and the line segments $AC$ and $BD$ are concurrent.\n"
@title "ISL 2017 G1"
# Three equal sides in a pentagon

B = (-3, 0)
C = (3, 0)
A = on(circle(B, C), 116)
D = on(circle(C, B), 77)
E = intersect(rotate(ray(A, B), A, angle(B, C, D)), rotate(ray(D, C), D, -angle(C, B, A)))
q = polygon(A, B, C, D, E)
s_1 = segment(A, C) [color=blue]
s_2 = segment(B, D) [color=blue]
m = perp(E, line(B, C)) [color=teal]

claim m, AC, BD concurrent
