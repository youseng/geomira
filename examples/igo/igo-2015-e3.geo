@version 2
@writeup "## IGO 2015 Elementary P3\n\nIn the figure below, we know that $AB = CD$ and $BC = 2AD$. Prove that $\\angle BAD = 30^\\circ$.\n"
@title "IGO 2015 Elementary P3"
# A right angle and a 30° angle

B = (-4, 3)
C = (4, 3)
A = homothety(rotate(C, B, -90), B, sqrt(3) / 2)
D = intersect(ray(C, rotate(B, C, 30)), circle(C, dist(A, B)), along(+))
q = polygon(A, B, C, D)
r = mark_right(A, B, C) [color=teal]
a = angle(B, C, D) [show, digits=0, color=teal, label_dist=37]
t = mark_segment(A, B) [color=teal]
u = mark_segment(C, D) [color=teal]

claim ∠BAD = 30°
