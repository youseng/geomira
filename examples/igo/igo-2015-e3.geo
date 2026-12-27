@version 2
@writeup "## IGO 2015 Elementary P3\n\nIn the figure below, we know that $AB = CD$ and $BC = 2AD$. Prove that $\\angle BAD = 30^\\circ$.\n"
@title "IGO 2015 Elementary P3"
# A right angle and a 30° angle

B = (-4, 3)
C = (4, 3)
D = foot(B, C, rotate(B, C, 30))
A = intersect(perp(B, line(B, C)), circle(B, dist(C, D)), same_side(D, line(B, C)))
q = polygon(A, B, C, D)
r = mark_right(A, B, C) [color=teal]
a = angle(B, C, D) [show, digits=0, color=teal, label_dist=37]
t = mark_segment(A, B) [color=teal]
u = mark_segment(C, D) [color=teal]

claim ∠BAD = 30°
