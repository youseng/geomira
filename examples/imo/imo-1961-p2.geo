@version 2
@writeup "## IMO 1961 P2\n\nLet $a,b,c$ be the sides of a triangle, and $T$ its area. Prove: $a^2+b^2+c^2\\ge 4\\sqrt{3}T$.\n\nIn what case does equality hold?\n"
@title "IMO 1961 P2"
# The area and the three side lengths of a triangle

A = (-1.5, 3) [label=""]
B = (-4.5, -2) [label=""]
C = (4.5, -2) [label=""]
p = polygon(A, B, C) [color=blue]
a = segment(B, C) [label="a", label_angle=270]
b = segment(C, A) [label="b", label_angle=55]
c = segment(A, B) [label="c", label_angle=150]
t = text(centroid(A, B, C), "T") [color=blue, label_dist=0]
