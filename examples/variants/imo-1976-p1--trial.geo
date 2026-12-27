@version 2
@writeup "## IMO 1976 P1\n\nIn a plane convex quadrilateral of area $32$, the sum of the lengths of two opposite sides and one diagonal is $16$. Determine all possible lengths of the other diagonal.\n"
@title "IMO 1976 P1"
# Independent vertices
# Keep all four vertices convex. Inspect both residuals in Objects before reading the other diagonal.

A = (-4, 0) [label=""]
C = (4, 0) [label=""]
B = (-4, -2.8) [label=""]
D = (4, 5.2) [label=""]
ab = segment(A, B) [color=blue, width=2]
bc = segment(B, C)
cd = segment(C, D) [color=blue, width=2]
da = segment(D, A)
ac = segment(A, C) [color=blue, width=2]
bd = segment(B, D) [color=purple, dash=dashed, label="?", label_angle=135]

areaResidual = area(polygon(A, B, C, D)) - 32
lengthResidual = dist(A, B) + dist(C, D) + dist(A, C) - 16
otherDiagonal = dist(B, D)
