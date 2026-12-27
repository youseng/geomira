@version 2
@writeup "## CMO 2022 P5\n\nAs we know, only two kinds of one-dimensional geometric objects occur in straightedge and compass constructions, namely circles and straight lines. Suppose that only two points at distance $1$ from each other are marked on a sheet of paper. Prove that one can construct on this sheet, using straightedge and compass, a straight line and two points on it at distance $\\sqrt{2021}$ from each other, so that the total number of distinct circles and straight lines appearing in the construction does not exceed $10$.\n\nNote that the solution must give explicit construction steps and number the circles and straight lines in order of appearance.\n"
@title "CMO 2022 P5"
# Nine-object solution
# Follow the five views in order. The seven circles and two lines include the line through B and P.
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=70
# Method 1, Mathematical Olympiad in China (2021–2022), World Scientific, pp. 130–131, https://doi.org/10.1142/13614

@layer units [visible=false]
@layer transfers [visible=false]
@layer doubling [visible=false]
@layer chord [visible=false]
@layer result [visible=true]
@view units [layers=main,units,-transfers,-doubling,-chord,-result] [viewport=-1,0,62] [frame=360,360] [note="Take A and B as 0 and 1. Draw (1) the unit circle at A and (2) line AB. The other cut is C at −1. Draw (3) the circle at C through B. Its other cut is D at −3."]
@view transfers [layers=main,-units,transfers,-doubling,-chord,-result] [viewport=-2,0,22] [frame=360,360] [note="Draw (4) the circle at B with radius AD = 3. Keep E at 4. Draw (5) the circle at D with radius CE = 5. Keep F at −8. Save the two crossings X and Y of circles 4 and 5."]
@view doubling [layers=main,-units,-transfers,doubling,-chord,-result] [viewport=-20,0,5.6] [frame=360,360] [note="Draw (6) the circle at F through E and (7) the circle at its other cut G through E. Their radii are 12 and 24. This gives G at −20 and H at −44, so BH = 45."]
@view chord [layers=main,-units,-transfers,-doubling,chord,-result] [viewport=-2,0,22] [frame=360,360] [note="Draw (8) line XY. Both crossings are 3 from B and 5 from D. Since BD = 4, the two right triangles put B on XY with XY perpendicular to AB."]
@view result [layers=main,-units,-transfers,-doubling,-chord,result] [viewport=-1,0,3.1] [frame=360,360] [note="Draw (9) the circle at C with radius BH = 45. Take one intersection P with line 8. Then BP² = CP² − CB² = 45² − 2² = 2021. The line and both points have been constructed."]

# The given distance AB sets the first compass opening and keeps B movable.
A = (0, 0) [label_angle=270, layers=units,transfers]
c_1 = circle(A, 1) [color=teal, label="1", label_angle=225, label_dist=10, layers=units]
B = on(c_1, 0) [width=2.5, label_angle=300, label_dist=5, layers=units,transfers,doubling,chord,result]
l_2 = line(A, B) [color=gray, label="2", label_angle=160, label_dist=48]
C = intersect(c_1, l_2, other(B)) [width=2.5, label_angle=135, layers=units,transfers,result]
c_3 = circle(C, B) [color=blue, label="3", layers=units]
D = intersect(c_3, l_2, other(B)) [label_angle=225, layers=units,transfers,chord]

# Transfer AD to B and CE to D. These same circles give the two points for line 8.
c_4 = circle(B, dist(A, D)) [color=teal, label="4", layers=transfers,chord]
E = intersect(c_4, l_2, far_from(A)) [label_angle=30, layers=transfers,doubling]
c_5 = circle(D, dist(C, E)) [color=blue, label="5", label_angle=135, label_dist=11, layers=transfers,chord]
F = intersect(c_5, l_2, far_from(A)) [label_angle=210, layers=transfers,doubling]
X = intersect(c_4, c_5, orient(-)) [color=purple, label_angle=45, layers=transfers,chord]
Y = intersect(c_4, c_5, other(X)) [color=purple, label_angle=315, layers=transfers,chord]

c_6 = circle(F, E) [color=teal, label="6", label_angle=225, label_dist=10, layers=doubling]
G = intersect(c_6, l_2, other(E)) [label_angle=225, layers=doubling]
c_7 = circle(G, E) [color=blue, label="7", layers=doubling]
H = intersect(c_7, l_2, other(E)) [label_angle=55, label_dist=11, layers=doubling,result]

# Transfer BH to C. Either intersection with line 8 works.
l_8 = line(X, Y) [color=purple, label="8", label_angle=114, label_dist=38, width=2, layers=chord,result]
c_9 = circle(C, dist(B, H)) [color=blue, label="9", layers=result]
P = intersect(c_9, l_8, near(X)) [color=purple, label_angle=35, layers=result]
