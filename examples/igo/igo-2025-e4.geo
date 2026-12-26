@version 2
@writeup "## IGO 2025 Elementary P4\n\nGiven that every diagonal of a convex quadrilateral is longer than each of its sides, prove that the length of each diagonal of this quadrilateral is less than $\\sqrt{3}$ times the length of one of its sides.\n"
@title "IGO 2025 Elementary P4"
# Comparing sides and diagonals in a convex quadrilateral

A = (-4, -2)
B = (3, -3)
C = (4, 2)
D = (-2.5, 3)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=blue]
bd = segment(B, D) [color=teal]
