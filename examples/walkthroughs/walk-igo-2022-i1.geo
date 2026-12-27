@version 2
@writeup "## IGO 2022 Intermediate P1\n\nIn the figure below we have $AX = BY$. Prove that $\\angle XDA = \\angle CDY$.\n"
# Explore with X. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2022 Intermediate P1 · A right angle between tangents"
@layer radii [visible=false]
@layer match [visible=false]
@layer angles [visible=false]
@layer tangent [visible=false]
@layer double [visible=false]
@layer finish [visible=false]
@view start [layers=main,-radii,-match,-angles,-tangent,-double,-finish] [ask="Read the three tangencies at D, Y and C. If we join the centre O to D and Y, what quadrilateral appears at A?"] [note="A radius is perpendicular to its tangent at contact. With the marked right angle at A this gives three right angles in AYOD. It is a rectangle, and the adjacent radii OD and OY are equal, so it is a square."]
@view square [layers=main,radii,-match,-angles,-tangent,-double,-finish] [ask="The square gives AD = OY. Which right triangle has legs OY and BY? Which one could it match using AX = BY?"] [note="Join O to B. The right triangles DAX and OYB have equal corresponding legs AD = OY and AX = YB. Their included angles are both 90°, so the triangles are congruent."]
@view match [layers=main,radii,match,-angles,-tangent,-double,-finish] [ask="When triangle DAX goes to OYB, where does ∠XDA go? Which central angle could connect this to chord CY?"] [note="The correspondence D,A,X to O,Y,B sends ∠XDA to ∠BOY. To compare that angle to an inscribed angle on CY, try to show that ∠COY is twice ∠BOY."]
@view tangents [layers=main,radii,match,angles,tangent,-double,-finish] [ask="OBC and OBY are right triangles sharing a hypotenuse. Which pair of legs agrees? Why does OB bisect ∠COY?"] [note="OC = OY as radii. By hypotenuse and leg the triangles are congruent. Their distinct right-angle vertices C and Y are reflections in OB, so OB bisects the smaller angle COY."]
@view chord [layers=main,radii,match,angles,tangent,double,-finish] [ask="∠XDA equals half the smaller central angle COY. Which arc CY is intercepted from D?"] [note="The points C and Y lie on the near side of the circle facing B. In the pictured order A,X,Y,B, the angle YOB is less than 90° and ray OD is at 90° to OY on the opposite side. Hence D is off the minor arc CY. The inscribed angle CDY is exactly half the smaller central angle."]
@view check [layers=main,-radii,-match,angles,-tangent,-double,finish] [ask="Both angles equal ∠BOY. Which part of the argument would still work without AX = BY?"] [note="The inscription and the angle bisector at O would still give ∠CDY = ∠BOY. Only the comparison of the two right triangles used AX = BY. In fact equality of the angles would restore congruence using AD = OY and the two right angles."]
# Three tangents and two equal lengths along one of them

O = (0, 0) [layers=radii,match,angles,tangent]
Y = (0, 4) [label_angle=90]
ω = circle(O, Y) [color=blue]
name = text(rotate(Y, O, -135), "ω") [color=blue, label_angle=315, label_dist=12]
D = rotate(Y, O, 90)
A = intersect(tangent(D, ω), tangent(Y, ω)) [label_angle=90]
X = on(segment(A, Y), 9/20) [label_angle=90]
B = translate(X, A, Y) [label_angle=90]
C = reflect(Y, line(O, B))
ab = segment(A, B)
ad = segment(A, D)
bc = segment(B, C)
dx = segment(D, X) [color=teal]
dy = segment(D, Y) [color=teal]
dc = segment(D, C) [color=teal]
u = mark_segment(A, X)
v = mark_segment(B, Y)
r = mark_right(D, A, B)

oy = segment(O, Y) [color=orange, width=2, layers=radii]
od = segment(O, D) [color=orange, width=2, layers=radii]
oyb = mark_right(O, Y, B) [color=orange, layers=radii]
oda = mark_right(O, D, A) [color=orange, layers=radii]

ob = segment(O, B) [color=purple, width=2, layers=match]
dax = polygon(D, A, X) [color=blue, layers=match]
oyb2 = polygon(O, Y, B) [color=orange, layers=match]

xda = mark_angle(X, D, A) [color=blue, layers=angles]
boy = mark_angle(B, O, Y) [color=orange, layers=angles]

oc = segment(O, C) [color=orange, width=2, layers=tangent]
ocb = mark_right(O, C, B) [color=orange, layers=tangent]

boc = mark_angle(B, O, C) [color=orange, layers=double]
cy = segment(C, Y) [color=purple, dash=dashed, layers=double]

cdy = mark_angle(C, D, Y) [color=purple, layers=finish]
