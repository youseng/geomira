@version 2
@writeup "## IMO 1993 P2\n\nLet $D$ be a point inside acute triangle $ABC$ such that $\\angle ADB=\\angle ACB+\\pi/2$ and $AC\\cdot BD=AD\\cdot BC$.\n\n(a) Calculate the ratio $(AB\\cdot CD)/(AC\\cdot BD)$.\n\n(b) Prove that the tangents at $C$ to the circumcircles of $\\triangle ACD$ and $\\triangle BCD$ are perpendicular.\n"
@title "IMO 1993 P2"
# Two circumcircles through a vertex and an interior point

A = (-4, 0)
B = (4, 0)
C = (-1.5, 9) [label_angle=95, label_dist=12]
abc = polygon(A, B, C)
D = spiral(A, B, rotate(A, C, -90), B, C)
ad = segment(A, D)
bd = segment(B, D)
cd = segment(C, D)
u = circumcircle(A, C, D) [color=blue]
v = circumcircle(B, C, D) [color=teal]
t = tangent(C, u) [color=blue, dash=dashed]
s = tangent(C, v) [color=teal, dash=dashed]

claim perpendicular(t, s)
