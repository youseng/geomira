@version 2
@writeup "## IMO 1989 P4\n\nLet $ABCD$ be a convex quadrilateral such that the sides $AB$, $AD$, $BC$ satisfy $AB=AD+BC$. There exists a point $P$ inside the quadrilateral at a distance $h$ from the line $CD$ such that $AP=h+AD$ and $BP=h+BC$. Show that:\n\n$$\\frac{1}{\\sqrt{h}}\\geq\\frac{1}{\\sqrt{AD}}+\\frac{1}{\\sqrt{BC}}.$$\n"
@title "IMO 1989 P4"
# A point at height h in a convex quadrilateral
# H moves on a complete circle. Use positions where the tangent cuts both side circles.
# Each view shows one pair of intersections. Keep ABCD convex with P strictly inside.
@layer parameters [visible=false]
@layer first [visible=true]
@layer nextC [visible=false]
@layer nextD [visible=false]
@layer both [visible=false]
@view firstpair [layers=main,first] [note="Use the full circle for H. For the chosen pair, check convexity and keep P strictly inside."]
@view secondC [layers=main,nextC] [note="Keep D and exchange the intersection for C."]
@view secondD [layers=main,nextD] [note="Keep C and exchange the intersection for D."]
@view secondpair [layers=main,both] [note="Exchange both intersections."]
@view controls [layers=main,first,parameters] [note="J sets AD and BC. U sets h. Use 0 < AJ < AB and h > 0. V and W mark tangencies from the reflections of J in B and A."]
A = (-4, 0)
B = (4, 0)
J = on(segment(A, B), 3/8) [layers=parameters]
U = on(ray(J, rotate(B, J, 90)), 3/20) [layers=parameters]
a = dist(A, J)
b = dist(B, J)
h = dist(J, U)
P = intersect(circle(A, a + h), circle(B, b + h), orient(+)) [label_angle=25, label_dist=11]
g = circle(P, h) [color=gray, dash=dashed, layers=parameters]
# V and W mark the oriented contacts from the two reflected points.
# H can move beyond these reference positions.
V = tangent_point(reflect(J, B), g, orient(-)) [color=gray, layers=parameters]
W = tangent_point(reflect(J, A), g, orient(+)) [color=gray, layers=parameters]
H = on(g, 103.11803112106487)
l = perp(H, line(P, H)) [hidden]
D = intersect(l, circle(A, a), along(-)) [layers=first,nextC]
C = intersect(l, circle(B, b), along(+)) [layers=first,nextD]
C_2 = reflect(C, foot(B, l)) [label="C", layers=nextC,both]
D_2 = reflect(D, foot(A, l)) [label="D", layers=nextD,both]
quad = polygon(A, B, C, D) [layers=first]
quadC = polygon(A, B, C_2, D) [layers=nextC]
quadD = polygon(A, B, C, D_2) [layers=nextD]
quadBoth = polygon(A, B, C_2, D_2) [layers=both]
ap = segment(A, P) [color=teal]
bp = segment(B, P) [color=teal]
ph = segment(P, H) [color=blue, label="h", label_angle=165, label_dist=8]
m = mark_right(P, H, C) [layers=first,nextD]
m_2 = mark_right(P, H, C_2) [layers=nextC,both]
excess = 1/sqrt(h) - 1/sqrt(a) - 1/sqrt(b)
claim AD + BC = AB
claim dist(A,D) = dist(A,D_2)
claim dist(B,C) = dist(B,C_2)
