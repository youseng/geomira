@version 2
@writeup "## IGO 2022 Elementary P1\n\nFind the angles of the pentagon $ABCDE$ in the figure below.\n"
@title "IGO 2022 Elementary P1 · Counting equal angles around an interior vertex"
@layer base [visible=false]
@layer around [visible=false]
@layer outer [visible=false]
@layer corners [visible=false]
@layer lower [visible=false]
@layer finish [visible=false]
@view start [layers=main,-base,-around,-outer,-corners,-lower,-finish] [ask="Read the two kinds of ticks. How many isosceles triangles have a double-ticked base and two single-ticked legs?"] [note="Start with the three triangles under C, then look at the pairs by A and E. The seven triangles CBX, CXY, CYD, ABX, AXZ, EDY and EYZ have exactly the same three side lengths, hence are congruent."]
@view bases [layers=main,base,-around,-outer,-corners,-lower,-finish] [ask="The seven triangles are congruent. Where can we see four copies of a base angle next to one angle of XYZ?"] [note="At X, the angles BXA, AXZ, CXY and CXB are all base angles of these triangles. The remaining sector YXZ belongs to XYZ. The double ticks show XYZ is equilateral, so this sector is 60°."]
@view around [layers=main,-base,around,-outer,-corners,-lower,-finish] [ask="Four equal base angles and 60° fill the turn at X. What is one base angle? What is one apex angle?"] [note="The four angles total 360° − 60° = 300°, so each is 75°. Each of the seven triangles then has apex angle 180° − 2·75° = 30°. Keep track of the opposite side to distinguish base and apex angles."]
@view read [layers=main,base,-around,outer,-corners,-lower,-finish] [ask="Each base angle is 75° and each apex angle is 30°. Which kind makes up the pentagon angles at B, C and D?"] [note="At B and D we have two base angles, giving 150° at each. At C the three apex angles give 90°. To separate the remaining angles, use the unmarked triangle along the bottom edge."]
@view last [layers=main,-base,-around,-outer,corners,lower,-finish] [ask="At Z the other sectors are 75°, 60° and 75°. What does that leave for ∠AZE? What are ∠ZAE and ∠ZEA?"] [note="The remaining sector is 150°. Since AZ = EZ, both angles at the base of AZE are 15°. Each of the angles at A and E therefore consists of two 30° apex angles and one 15° angle."]
@view check [layers=main,-base,-around,-outer,corners,-lower,finish] [ask="In order the angles are 75°, 150°, 90°, 150°, 75°. How can you check the total without using the interior points?"] [note="Draw diagonals from one pentagon vertex to split the pentagon into three triangles. The five angles must add to 3·180° = 540°, as these do. The sum alone would only give the last two angles together. The equal sides of AZE distinguish them individually."]
# A pentagon with two sets of equal lengths

X = (-0.5, 0) [label_angle=25, label_dist=11]
Y = (0.5, 0) [label_angle=155, label_dist=11]
Z = rotate(Y, X, -60) [label_angle=270]
M = midpoint(X, Y) [hidden]
C = translate(reflect(Z, M), X, rotate(Y, X, 90)) [label_angle=90]
B = intersect(circle(X, Y), circle(C, X), other(Y))
D = intersect(circle(Y, X), circle(C, Y), other(X))
A = intersect(circle(X, C), circle(Z, dist(X, C)), opposite_side(Y, line(X, Z)))
E = reflect(A, line(C, Z))
pentagon = polygon(A, B, C, D, E)
xyz = polygon(X, Y, Z) [color=teal]
ax = segment(A, X)
az = segment(A, Z)
bx = segment(B, X) [color=teal]
cx = segment(C, X)
cy = segment(C, Y)
dy = segment(D, Y) [color=teal]
ey = segment(E, Y)
ez = segment(E, Z)
m_1 = mark_segment(A, B)
m_2 = mark_segment(B, C)
m_3 = mark_segment(C, D)
m_4 = mark_segment(D, E)
m_5 = mark_segment(A, X)
m_6 = mark_segment(A, Z)
m_7 = mark_segment(C, X)
m_8 = mark_segment(C, Y)
m_9 = mark_segment(E, Y)
m_10 = mark_segment(E, Z)
n_1 = mark_segment(B, X, 2) [color=teal]
n_2 = mark_segment(X, Y, 2) [color=teal]
n_3 = mark_segment(Y, D, 2) [color=teal]
n_4 = mark_segment(X, Z, 2) [color=teal]
n_5 = mark_segment(Y, Z, 2) [color=teal]

top = polygon(C, X, Y) [color=blue, layers=base]
left = polygon(C, B, X) [color=orange, layers=base]
right = polygon(C, Y, D) [color=teal, layers=base]

one = polygon(A, B, X) [color=orange, layers=around]
two = polygon(A, X, Z) [color=blue, layers=around]
three = polygon(C, X, Y) [color=orange, layers=around]
four = polygon(C, B, X) [color=blue, layers=around]
gap = mark_angle(Y, X, Z) [color=purple, layers=around]

axz = mark_angle(A, X, Z) [color=orange, layers=outer]
xay = mark_angle(X, A, Z) [color=blue, layers=outer]
bxa = mark_angle(B, X, A) [color=orange, layers=outer]

abc = mark_angle(A, B, C) [color=blue, layers=corners]
bcd = mark_angle(B, C, D) [color=orange, layers=corners]
cde = mark_angle(C, D, E) [color=blue, layers=corners]

aze = polygon(A, Z, E) [color=purple, layers=lower]
z = mark_angle(A, Z, E) [color=purple, layers=lower]

a = mark_angle(B, A, E) [color=teal, layers=finish]
e = mark_angle(D, E, A) [color=teal, layers=finish]
