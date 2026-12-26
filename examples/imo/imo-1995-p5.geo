@version 2
@writeup "## IMO 1995 P5\n\nLet $ABCDEF$ be a convex hexagon with $AB=BC=CD$ and $DE=EF=FA$, such that $\\angle BCD=\\angle EFA=\\pi/3$. Suppose $G$ and $H$ are points in the interior of the hexagon such that $\\angle AGB=\\angle DHE=2\\pi/3$. Prove that $AG+GB+GH+DH+HE\\geq CF$.\n"
@title "IMO 1995 P5"
# Two interior points subtending sides of a convex hexagon

A = (-3, 0)
D = (3, 0)
B = on(perp_bisector(A, D), -9/20)
E = on(perp_bisector(A, D), 7/10)
C = rotate(D, B, -60)
F = rotate(A, E, -60)
hexagon = polygon(A, B, C, D, E, F)
ab = mark_segment(A, B)
bc = mark_segment(B, C)
cd = mark_segment(C, D)
de = mark_segment(D, E, 2)
ef = mark_segment(E, F, 2)
fa = mark_segment(F, A, 2)
c = mark_angle(B, C, D)
f = mark_angle(E, F, A)
U = intersect(perp_bisector(A, B), rotate(line(A, B), A, -30)) [hidden]
V = intersect(perp_bisector(D, E), rotate(line(D, E), D, -30)) [hidden]
G = on(arc(A, rotate(A, U, -60), B), 5, -2)
H = on(arc(D, rotate(D, V, -60), E), 4, -3)
ag = segment(A, G) [color=blue]
gb = segment(G, B) [color=blue]
gh = segment(G, H) [color=blue]
dh = segment(D, H) [color=blue]
he = segment(H, E) [color=blue]
g = mark_angle(A, G, B, 2) [color=blue]
h = mark_angle(D, H, E, 2) [color=blue]
cf = segment(C, F) [color=teal, dash=dashed]
