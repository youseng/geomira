@version 2
@writeup "## IMO 1976 P1\n\nIn a plane convex quadrilateral of area $32$, the sum of the lengths of two opposite sides and one diagonal is $16$. Determine all possible lengths of the other diagonal.\n"
@title "IMO 1976 P1"
# Two opposite sides and a diagonal of a quadrilateral

A = (-4, 0) [label=""]
C = on(circle(A, 8), 0) [label=""]
B = on(segment(A, rotate(C, A, -90)), 7/20) [label=""]
D = translate(rotate(A, C, -90), A, B) [label=""]
ab = segment(A, B) [color=blue, width=2]
bc = segment(B, C)
cd = segment(C, D) [color=blue, width=2]
da = segment(D, A)
ac = segment(A, C) [color=blue, width=2]
bd = segment(B, D) [color=purple, dash=dashed, label="?", label_angle=135]
