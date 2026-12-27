@version 2
@writeup "## IGO 2019 Elementary P4\n\nQuadrilateral $ABCD$ is given such that $\\angle DAC = \\angle CAB = 60^\\circ$, and $AB = BD - AC$. Lines $AB$ and $CD$ intersect each other at point $E$. Prove that $\\angle ADB = 2\\angle BEC$.\n"
@title "IGO 2019 Elementary P4"
# Two sixty-degree angles and a length difference
# The diagram uses a convex quadrilateral. With AB = 5 and AD = 1 a concave position can violate the angle equality.

A = (0, 0)
B = (5, 0)
D = on(ray(A, rotate(B, A, 120)), 4/5)
C = divide(A, rotate(B, A, 60), (dist(B, D) - dist(A, B))/dist(A, B))
quad = polygon(A, B, C, D)
ac = segment(A, C) [color=blue]
bd = segment(B, D) [color=teal]
E = intersect(line(A, B), line(D, C))
be = segment(B, E) [color=gray]
ce = segment(C, E) [color=gray]
a = angle(D, A, C) [show, digits=0]
b = angle(C, A, B) [show, digits=0]

claim ∠ADB = 2·∠BEC
