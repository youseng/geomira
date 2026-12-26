@version 2
@writeup "## IGO 2016 Elementary P2\n\nLet $\\omega$ be the circumcircle of triangle $ABC$ with $AC > AB$. Let $X$ be a point on $AC$ and $Y$ be a point on the circle $\\omega$, such that $CX = CY = AB$. (The points $A$ and $Y$ lie on different sides of the line $BC$). The line $XY$ intersects $\\omega$ for the second time in point $P$. Show that $PB = PC$.\n"
@title "IGO 2016 Elementary P2 · Trace the arc cut off by an isosceles triangle"
@layer arcparts [visible=false]
@layer full [visible=false]
@layer corner [visible=false]
@layer right [visible=false]
@layer left [visible=false]
@layer goal [visible=false]
@view start [layers=main,-arcparts,-full,-corner,-right,-left,-goal] [ask="Why might it help to compare arcs before trying to show that PB and PC agree? Which two chords are already equal?"] [note="Equal chords subtend equal minor arcs. We want to find the midpoint of one arc BC. Label the measure of arc BYC by m and use the equal chords AB and CY to find the arc intercepted at C."]
@view arcs [layers=main,arcparts,-full,-corner,-right,-left,-goal] [ask="A and Y lie on opposite sides of BC. Why do arcs AB and YC in the cyclic order A,B,Y,C have equal measures?"] [note="They have equal chords. Their measures are equal or sum to 360°. The latter is impossible since arcs BY and CA take up part of the circle too. Hence arc ABY has the same measure m as arc BYC."]
@view angle [layers=main,-arcparts,full,corner,-right,-left,-goal] [ask="The arc ABY has measure m. What is ∠XCY, and how do the equal sides CX and CY determine ∠XYC?"] [note="X is between A and C by AC>AB. Hence ∠XCY=∠ACY=m/2. Since CX=CY, the base angle ∠XYC is (180°−m/2)/2."]
@view chord [layers=main,-arcparts,-full,corner,right,-left,-goal] [ask="P lies on ray YX because X is inside the circle. What is the measure of arc PC away from Y?"] [note="The inscribed angle PYC equals ∠XYC. Doubling it gives arc PC of measure 180°−m/2. The chord PY crosses AC internally at X, so P lies on the arc CA away from Y."]
@view split [layers=main,-arcparts,-full,-corner,right,left,-goal] [ask="The whole arc BC away from Y measures 360°−m. How does P divide it?"] [note="The arc PC takes exactly half, leaving the same measure for PB. Equal arcs give equal chords, so PB=PC. This comparison does not require choosing the smaller of the two arcs BC in advance."]
@view check [layers=main,-arcparts,-full,-corner,-right,-left,goal] [ask="If we kept CX=CY but dropped CY=AB, which of the angle calculations would still survive?"] [note="The isosceles base angles would still agree and P would still lie on ray YX. What fails is replacing arc AB by arc YC, so the intercepted arc ABY need no longer have measure m."]
# A chord and a segment equal to one side

A = (-3.5, 3.9)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
u = circle(C, dist(A, B)) [hidden]
X = intersect(segment(A, C), u, near(A))
Y = intersect(ω, u, opposite_side(A, line(B, C)))
P = intersect(line(X, Y), ω, other(Y))
s_1 = segment(P, Y) [color=teal]
s_2 = segment(C, Y)
s_3 = segment(P, B) [color=purple, layers=goal]
s_4 = segment(P, C) [color=purple, layers=goal]
t_1 = mark_segment(A, B, 2)
t_2 = mark_segment(C, X, 2)
t_3 = mark_segment(C, Y, 2)

abArc = arc(A, intersect(ω, perp_bisector(A, B), opposite_side(C, line(A, B))), B) [color=orange, width=3, layers=arcparts]
ycArc = arc(Y, intersect(ω, perp_bisector(Y, C), opposite_side(B, line(Y, C))), C) [color=orange, width=3, layers=arcparts]

bcArc = arc(B, Y, C) [color=orange, width=3, layers=full]

ca = mark_angle(X, C, Y) [color=purple, layers=corner]
ya = mark_angle(X, Y, C) [color=teal, layers=corner]
xa = mark_angle(C, X, Y) [color=teal, layers=corner]

pcArc = arc(P, intersect(ω, perp_bisector(P, C), opposite_side(Y, line(P, C))), C) [color=teal, width=3, layers=right]

pbArc = arc(B, intersect(ω, perp_bisector(B, P), opposite_side(Y, line(B, P))), P) [color=orange, width=3, layers=left]

claim PB = PC
