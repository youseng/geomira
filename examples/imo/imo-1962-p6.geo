@version 2
@writeup "## IMO 1962 P6\n\nConsider an isosceles triangle. Let $r$ be the radius of its circumscribed circle and $\\rho$ the radius of its inscribed circle. Prove that the distance $d$ between the centers of these two circles is\n\n$$d=\\sqrt{r(r-2\\rho)}.$$\n"
@title "IMO 1962 P6"
# Two circle centers in an isosceles triangle

B = (-4, -7) [label=""]
C = (4, -7) [label=""]
A = on(perp_bisector(B, C), 7/4) [label=""]
abc = polygon(A, B, C)
t_1 = mark_segment(A, B)
t_2 = mark_segment(A, C)
O = circumcenter(A, B, C) [label="", color=blue]
I = incenter(A, B, C) [label="", color=teal]
k = circle(O, B) [color=blue]
u = incircle(A, B, C) [color=teal]
F = foot(I, A, C) [label="", color=teal]
r = segment(O, B) [label="r", label_angle=155, color=blue]
ρ = segment(I, F) [label="ρ", label_angle=110, color=teal]
d = segment(O, I) [label="d", label_angle=0, color=purple, width=2]
m = mark_right(I, F, C) [color=teal]

claim OI·OI = OB·dist(B, homothety(B, O, 2*dist(I, F)/dist(O, B)))
