@version 2
@writeup "## APMO 2016 P1\n\nWe say that a triangle $ABC$ is great if the following holds: for any point $D$ on the side $BC$, if $P$ and $Q$ are the feet of the perpendiculars from $D$ to the lines $AB$ and $AC$, respectively, then the reflection of $D$ in the line $PQ$ lies on the circumcircle of the triangle $ABC$.\n\nProve that triangle $ABC$ is great if and only if $\\angle A=90^{\\circ}$ and $AB=AC$.\n"
@title "APMO 2016 P1 · Two choices of D test a whole family"
@layer input [visible=true]
@layer general [visible=false]
@layer path [visible=false]
@layer right [visible=false]
@layer diameter [visible=false]
@layer square [visible=false]
@layer reflect [visible=false]
@view strategy [layers=main,input,-general,-path,-right,-diameter,-square,-reflect] [ask="The property has to hold for every D. Which choice makes the two feet symmetric about AD?"] [note="Start with the internal angle bisector at A. We will test a non-right triangle, then a right one, before returning to the candidate shape for the converse. Each of the next drawings is a separate test."]
@view angle [layers=main,-input,general,-path,-right,-diameter,-square,-reflect] [ask="Put θ = A/2. When D is on the angle bisector, where on line AD does the reflection X land?"] [note="Here PQ is perpendicular to AD. Its intersection with AD has distance AD cos² θ from A by two projections. So the directed distance AX is AD(2 cos² θ−1) = AD cos A."]
@view necessity [layers=main,-input,general,path,-right,-diameter,-square,-reflect] [ask="On the line through A and the interior point D, why must X coincide with A if X lies on the circumcircle?"] [note="The other crossing is beyond D on ray AD. But AX in directed coordinates is strictly less than AD. Thus X = A, which forces cos A = 0. We have proved that A is right."]
@view midpoint [layers=main,-input,-general,-path,right,-diameter,-square,-reflect] [ask="For a right triangle choose D at the midpoint of BC. What is special about D and about quadrilateral APDQ?"] [note="D is the circumcentre. APDQ is a rectangle with diagonals AD and PQ, so their common midpoint is on the mirror PQ. Thus X belongs to the circle of diameter AD as well."]
@view tangent [layers=main,-input,-general,-path,right,diameter,-square,-reflect] [ask="The circle of diameter AD is inside the circumcircle. Where is their only common point? What must the rectangle be?"] [note="They touch internally at A. Therefore X = A, so PQ perpendicularly bisects AD. The rectangle is a square. Since D is on the angle bisector and bisects BC, the angle bisector theorem gives AB = AC."]
@view converse [layers=main,input,-general,-path,-right,-diameter,square,-reflect] [ask="Now suppose A is right and AB = AC. Complete square ABYC. What direction is perpendicular to PQ for an arbitrary D?"] [note="Choose A = (0,0), B = (a,0), C = (0,a). If D = (u,v) then u+v = a, P = (u,0) and Q = (0,v). Thus DY = (v,u) is perpendicular to PQ, whose direction is (−u,v)."]
@view finish [layers=main,input,-general,-path,-right,-diameter,square,reflect] [ask="The reflection X lies on DY. Why do the two diameter circles now put it on the required circumcircle?"] [note="The midpoint of AD is on the mirror PQ. It is equidistant from A, D and X. Unless X = A or D, this gives ∠AXD = 90°, so X is on the circle of diameter AY, through A, B and C. If X = A we are done. At D = B or C the mirror contains D itself."]
# Reflecting a point in the line through its two feet

A = (0, 4) [layers=input]
B = (-4, 0)
C = (4, 0) [label_angle=0]
abc = polygon(A, B, C) [layers=input]
D = on(segment(B, C), 7/10) [layers=input]
P = foot(D, A, B) [layers=input]
Q = foot(D, A, C) [layers=input]
s_1 = segment(D, P) [color=teal, layers=input]
s_2 = segment(D, Q) [color=teal, layers=input]
b = line(P, Q) [color=gray, layers=input]
X = reflect(D, b) [color=purple, layers=input]
s_3 = segment(D, X) [color=purple, dash=dashed, layers=input]
ω = circumcircle(A, B, C) [color=blue, layers=input]
# Slide D along BC. Drag A to test a different triangle.

A_1 = (-1.5, 4.7) [color=blue, label="A", layers=general]
tri1 = polygon(A_1, B, C) [layers=general]
big1 = circumcircle(A_1, B, C) [color=blue, layers=general]
D_1 = intersect(bisector(B, A_1, C), line(B, C)) [label="D", layers=general]
P_1 = foot(D_1, B, A_1) [label="P", layers=general]
Q_1 = foot(D_1, C, A_1) [label="Q", layers=general]
X_1 = reflect(D_1, line(P_1, Q_1)) [label="X", color=purple, layers=general]
axis1 = segment(A_1, D_1) [color=orange, layers=general]
ch1 = line(P_1, Q_1) [color=teal, layers=general]

s1 = segment(A_1, X_1) [color=purple, layers=path]

big2 = diameter_circle(B, C) [color=blue, layers=right]
A_2 = on(big2, 128) [color=blue, label="A", layers=right]
tri2 = polygon(A_2, B, C) [layers=right]
D_2 = midpoint(B, C) [label="D", layers=right]
P_2 = foot(D_2, B, A_2) [label="P", layers=right]
Q_2 = foot(D_2, C, A_2) [label="Q", layers=right]
X_2 = reflect(D_2, line(P_2, Q_2)) [label="X", color=purple, layers=right]
rect = polygon(A_2, P_2, D_2, Q_2) [color=teal, layers=right]
axis2 = line(P_2, Q_2) [color=teal, layers=right]
x2 = segment(X_2, D_2) [color=purple, layers=right]

small = diameter_circle(A_2, D_2) [color=orange, layers=diameter]

Y = reflect(A, midpoint(B, C)) [color=orange, layers=square]
by = segment(B, Y) [color=orange, layers=square]
cy = segment(C, Y) [color=orange, layers=square]
dy = line(D, Y) [color=orange, layers=square]

ay = segment(A, Y) [color=blue, layers=reflect]
ax = segment(A, X) [color=purple, layers=reflect]
little = diameter_circle(A, D) [color=purple, dash=dashed, layers=reflect]

claim on(X_2, small)
claim collinear(D, X, Y)
claim on(X, little)
claim on(X, ω)
