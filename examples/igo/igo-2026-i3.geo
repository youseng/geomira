@version 2
@writeup "## IGO 2026 Intermediate P3\n\nLet $ABCD$ be a parallelogram. Points $A'$ (distinct from $A$) and $C'$ (distinct from $C$) lie on the lines $AB$ and $CB$, respectively, such that\n\n$$DA = DA', \\qquad DC = DC'.$$\n\nThe lines $A'C$ and $AC'$ meet the line $BD$ at $E$ and $F$, respectively. Prove that the circumcircles of triangles $A'EF$ and $C'EF$ have equal radii.\n"
@title "IGO 2026 Intermediate P3"
# Two circles meeting on a parallelogram diagonal

A = (0, 0)
B = (6, 0)
D = (2.1, 3.9)
C = translate(D, A, B)
q = polygon(A, B, C, D)
A' = intersect(circle(D, A), line(A, B), other(A))
C' = intersect(circle(D, C), line(C, B), other(C))
s = segment(B, C')
E = intersect(line(A', C), line(B, D))
F = intersect(line(A, C'), line(B, D))
d = segment(D, F) [color=gray]
e = segment(A', C) [color=purple]
f = segment(A, F) [color=purple]
u = circumcircle(A', E, F) [color=blue]
v = circumcircle(C', E, F) [color=teal]
U = circumcenter(A', E, F) [hidden]
V = circumcenter(C', E, F) [hidden]

claim UE = VE
