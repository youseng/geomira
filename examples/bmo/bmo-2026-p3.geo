@version 2
@writeup "## BMO 2026 P3\n\nLet $ABCD$ be a parallelogram with $\\angle DAB < 90^\\circ$ and $AB < AD$. Let $H$ be the orthocentre of $\\triangle BCD$ and $H'$ be the reflection of $H$ over line $BD$. Line $AH$ intersects the lines $BD, CD$ and $BC$ at $E, F$ and $G$ respectively. Prove that the circumcircles of $\\triangle HEH'$ and $\\triangle CFG$ are tangent.\n"
@title "BMO 2026 P3"
# Three cuts of a parallelogram by the line AH
# Keep G finite and H off line BD so that both circles are defined.

A = (0, 0)
B = (6, 0)
D = (3.6, 6.1)
C = translate(D, A, B)
q = polygon(A, B, C, D)
H = orthocenter(B, C, D)
s_0 = line(B, D) [hidden]
s_1a = line(A, H) [hidden]
H' = reflect(H, s_0)
p = segment(B, D) [color=gray]
h = segment(H, H') [color=gray, dash=dashed]
E = intersect(s_1a, s_0) [label_angle=335, label_dist=10]
F = intersect(s_1a, line(C, D))
G = intersect(s_1a, line(B, C))
l = segment(A, G) [color=purple]
s = segment(C, G)
u = circumcircle(H, E, H') [color=blue]
v = circumcircle(C, F, G) [color=teal]

claim tangent(u, v)
