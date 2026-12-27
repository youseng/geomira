@version 2
@writeup "## ISL 2010 G5\n\nLet $ABCDE$ be a convex pentagon such that $BC\\parallel AE$, $AB=BC+AE$, and $\\angle ABC=\\angle CDE$. Let $M$ be the midpoint of $CE$, and let $O$ be the circumcenter of triangle $BCD$. Given that $\\angle DMO=90^\\circ$, prove that $2\\angle BDA=\\angle CDE$.\n"
@title "ISL 2010 G5"
# Angle locus
# Keep AB longer than AE and the pentagon convex. Check the conditions at D and M.

A = (0, 0)
E = (3, 0)
# A, B and E are independent. Require AB > AE and convex pentagon order.
B = (2.7361611466053506, 7.5175409662872665)
T = intersect(ray(A, E), circle(A, B), near(E)) [hidden]
C = translate(B, E, T)
M = midpoint(C, E)
# The similar triangle CZE fixes the ordinary angle at D on the selected arc.
# On this locus DM perpendicular to MO is equivalent to D at half the height of H.
Z = spiral(B, A, C, C, E) [hidden]
H = intersect(line(A, B), perp(E, line(A, E))) [hidden]
D = intersect(circumcircle(C, Z, E), parallel(midpoint(E, H), line(A, E)), opposite_side(B, line(C, E)))
q = polygon(A, B, C, D, E)
O = circumcenter(B, C, D)
s_1 = segment(C, E) [color=teal]
s_2 = segment(D, M) [color=teal]
s_3 = segment(M, O) [color=teal]
s_4 = segment(B, D) [color=blue]
s_5 = segment(A, D) [color=blue]

claim ∠ABC = ∠CDE
claim ∠DMO = 90°
claim ∠BDA = ∠(C, D, incenter(C, D, E))
