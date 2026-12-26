@version 2
@writeup "## USA TSTST 2021 P1\n\nLet $ABCD$ be a quadrilateral inscribed in a circle with center $O$. Points $X$ and $Y$ lie on sides $AB$ and $CD$, respectively. Suppose the circumcircles of $ADX$ and $BCY$ meet line $XY$ again at $P$ and $Q$, respectively. Show that $OP=OQ$.\n"
@title "USA TSTST 2021 P1 · Find the mirror of a secant"
@layer circles [visible=true]
@layer result [visible=false]
@layer joins [visible=false]
@layer axis [visible=false]
@layer chord [visible=false]
@layer link [visible=false]
@view read [layers=main,circles,-result,-joins,-axis,-chord,-link] [ask="Since P,Q lie on XY, what reflection fixing O would interchange them if OP=OQ?"] [note="Take the line through O perpendicular to XY. The plan is to match a line through P with a line through Q under this reflection. If X=B or Y=D then both P and Q lie on the original circle immediately, so take interior X,Y."]
@view angles [layers=main,circles,-result,joins,-axis,-chord,-link] [ask="Compare the directions of PD and QB with XY, using the two smaller circles. How does the large circle connect them?"] [note="Modulo 180°, the angle from XY to PD is ∠XAD=∠BAD. The angle from XY to QB is ∠YCB=∠DCB=∠DAB. The directions are therefore reflections of one another."]
@view image [layers=main,-circles,-result,joins,axis,chord,-link] [ask="The mirror of PD is parallel to QB. Let R be the reflection of D. How could chord DR show that R lies on QB?"] [note="R lies on the large circle and DR∥XY. If R differs from B and D, ∠DRB=∠DAB is the angle from XY to RB. It agrees with the angle from XY to QB just found. Thus R,B,Q are collinear."]
@view reflect [layers=main,-circles,-result,joins,axis,chord,link] [ask="R lies on QB, so the mirror of PD is QB itself. Which intersections must the reflection exchange?"] [note="The mirror preserves line XY, so it takes P=PD∩XY to Q=QB∩XY. As O is fixed we have OP=OQ."]
@view check [layers=main,-circles,result,-joins,axis,-chord,-link] [ask="The reflection gives OP=OQ. What if the reflected point R is B or D itself?"] [note="If R=B, the reflected line already passes through B and has the right direction. If R=D, the line through D parallel to XY is tangent to the outer circle. Its angle with DB equals ∠DAB by the tangent–chord theorem, so D still lies on QB."]
# Two auxiliary circles through points on opposite sides
# Source: https://web.evanchen.cc/exams/TSTST-2021.pdf

O = (0, 0)
w = circle(O, 4) [color=gray]
A = on(w, 40)
B = on(w, 127)
C = on(w, 161)
D = on(w, 267)
t = polygon(A, B, C, D)
X = on(segment(A, B), 39/100)
Y = on(segment(C, D), 1/4)
u = circumcircle(A, D, X) [color=blue, layers=circles]
v = circumcircle(B, C, Y) [color=teal, layers=circles]
xy = line(X, Y)
P = intersect(xy, u, other(X))
Q = intersect(xy, v, other(Y))
op = segment(O, P) [color=purple, layers=result]
oq = segment(O, Q) [color=purple, layers=result]

pd = segment(P, D) [color=blue, layers=joins]
qb = segment(Q, B) [color=teal, layers=joins]

axis = perp(O, xy) [color=orange, dash=dashed, layers=axis]

R = reflect(D, axis) [color=orange, layers=chord]
dr = segment(D, R) [color=orange, layers=chord]
claim on(R, w)
claim parallel(dr, xy)

br = segment(B, R) [color=teal, layers=link]
claim collinear(B, Q, R)
claim OP = OQ
