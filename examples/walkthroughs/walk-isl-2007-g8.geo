@version 2
@writeup "## ISL 2007 G8\n\nPoint $P$ lies on side $AB$ of a convex quadrilateral $ABCD$. Let $\\omega$ be the incircle of triangle $CPD$, and let $I$ be its incenter. Suppose that $\\omega$ is tangent to the incircles of triangles $APD$ and $BPC$ at points $K$ and $L$, respectively. Let lines $AC$ and $BD$ meet at $E$, and let lines $AK$ and $BL$ meet at $F$.\n\nProve that points $E$, $I$, and $F$ are collinear.\n"
@title "ISL 2007 G8 · Locating two centres of similarity"
@layer centres [visible=false]
@layer contacts [visible=true]
@layer leftCircle [visible=true]
@layer rightCircle [visible=true]
@layer diag [visible=true]
@layer rays [visible=true]
@layer outer [visible=false]
@layer path [visible=false]
@layer tangent [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer result [visible=false]
@view large [layers=main,-centres,contacts,leftCircle,rightCircle,diag,rays,-outer,-path,-tangent,-first,-second,-result] [ask="Let X and Y be the two outer incentres. If AX and BY meet at J, which three lines are equidistant from J?"] [note="The two internal bisectors at A and B meet above AB in the two angle regions, so J has equal distances to AB, AD and BC. Draw the circle Ω with this centre and radius its distance to AB. The circles centred at X and J are related by positive scaling about A, and those at Y and J about B."]
@view negative [layers=main,centres,contacts,leftCircle,rightCircle,-diag,-rays,outer,-path,-tangent,-first,-second,-result] [ask="Let Ω at J touch AB, AD and BC. Follow the negative homothety at K from ω to the circle at X by scaling at A to Ω. Where is the centre?"] [note="A composition of homotheties of product ratio different from 1 has its centre on the line joining the two centres. Indeed the composition scales by the product and preserves that line. Here the product is negative, so its unique fixed point lies on AK."]
@view second [layers=main,centres,contacts,leftCircle,rightCircle,-diag,rays,outer,path,-tangent,-first,-second,-result] [ask="The negative homothety from ω to Ω has centre on AK. What does the path through the circle at Y tell us?"] [note="The negative map about L and positive map about B have the same product ratio, minus the radius of Ω divided by that of ω. The ratio and image of I determine the map. Thus the centre is also on BL, so it is F. Since I maps to J, F lies on IJ. If I = J then F = I and the result is immediate."]
@view balance [layers=main,-centres,contacts,leftCircle,-rightCircle,-diag,-rays,-outer,-path,tangent,-first,-second,-result] [ask="F lies on IJ. For a positive map from ω to Ω, examine APCD. How does the contact K on PD give AP + CD = AD + PC?"] [note="The circles lie on opposite sides of PD, so their common point K lies on PD. Tangent lengths in APD give AP − AD = PK − DK. In CPD the same contact gives PC − CD = PK − DK. Subtraction gives the claim. Similarly the contact L gives BP + CD = BC + PD."]
@view pitot [layers=main,-centres,-contacts,-leftCircle,-rightCircle,-diag,-rays,outer,-path,-tangent,first,-second,-result] [ask="By the converse of Pitot’s theorem, APCD and BCDP have incircles. Through the first one, what positive maps take ω to Ω?"] [note="Convexity permits the converse. The incircle of APCD shares rays CP, CD with ω, so a positive homothety about C takes ω to it. It shares the angle at A with Ω, so the next positive map is about A. Their composition must either have centre on AC or be a translation parallel to AC."]
@view parallel [layers=main,-centres,-contacts,-leftCircle,-rightCircle,-diag,-rays,outer,-path,-tangent,-first,second,-result] [ask="One positive map uses centres C and A, the other D and B. Why is a translation impossible when I ≠ J?"] [note="Both paths have the same positive scale and send I to J. A unit product would give the same nonzero translation parallel to both AC and BD. These diagonals cross, so that is impossible. The positive map therefore has a unique centre, lying on both AC and BD, namely E."]
@view check [layers=main,-centres,contacts,-leftCircle,-rightCircle,diag,rays,outer,-path,-tangent,-first,-second,result] [ask="The positive and negative maps both send I to J. Why do their centres E and F lie on the same line?"] [note="For a homothety with nonunit factor the source point, its image and the centre are collinear. Thus E and F both lie on IJ, giving E, I, F collinear. The different signs distinguish the two paths."]
# Three incircles meeting on two sides of a triangle

P = (0, 0)
D = (-2.5, 5.5)
C = (3, 2)
U = (-1, 0) [hidden]
V = reflect(U, P) [hidden]
ω = incircle(C, P, D) [color=blue, label="ω", label_angle=105, label_dist=9]
I = incenter(C, P, D)
K = foot(I, P, D) [layers=contacts]
L = foot(I, P, C) [label_angle=60, label_dist=14, layers=contacts]
X = intersect(perp(K, line(P, D)), bisector(D, P, U)) [layers=centres]
Y = intersect(perp(L, line(P, C)), bisector(C, P, V)) [layers=centres]
u = circle(X, K) [color=teal, layers=leftCircle]
v = circle(Y, L) [color=teal, layers=rightCircle]
A = intersect(line(P, U), reflect(line(D, P), line(D, X)))
B = intersect(line(P, V), reflect(line(C, P), line(C, Y)))
q = polygon(A, B, C, D)
s_1 = segment(P, D) [color=gray]
s_2 = segment(P, C) [color=gray]
E = intersect(line(A, C), line(B, D)) [label_angle=165, label_dist=9, layers=diag]
F = intersect(line(A, K), line(B, L)) [label_angle=165, label_dist=9, layers=rays]
s_3 = segment(A, C) [color=gray, dash=dashed, layers=diag]
s_4 = segment(B, D) [color=gray, dash=dashed, layers=diag]
l = line(A, K) [color=purple, layers=rays]
m = line(B, L) [color=purple, layers=rays]

J = intersect(line(A, X), line(B, Y)) [layers=outer]
Ω = circle(J, foot(J, A, B)) [color=orange, label="Ω", layers=outer]
aj = segment(A, J) [color=orange, layers=outer]
bj = segment(B, J) [color=orange, layers=outer]

ix = segment(I, X) [color=purple, layers=path]
iy = segment(I, Y) [color=purple, layers=path]
ij = line(I, J) [color=gray, dash=dashed, layers=path]

pk = segment(P, K) [color=orange, layers=tangent]
kd = segment(K, D) [color=purple, layers=tangent]
t1 = mark_segment(P, K) [layers=tangent]
t2 = mark_segment(K, D, 2) [layers=tangent]
t3 = mark_segment(P, foot(X, A, P)) [layers=tangent]
t4 = mark_segment(D, foot(X, A, D), 2) [layers=tangent]
t5 = mark_segment(P, L) [layers=tangent]
t6 = mark_segment(D, foot(I, D, C), 2) [layers=tangent]

J_A = intersect(line(A, X), line(C, I)) [label_angle=315, label_dist=9, layers=first]
g = circle(J_A, foot(J_A, A, P)) [color=orange, layers=first]
ci = line(C, I) [color=gray, layers=first]
ax = line(A, X) [color=purple, layers=first]

J_B = intersect(line(B, Y), line(D, I)) [label_dist=10, layers=second]
h = circle(J_B, foot(J_B, B, P)) [color=orange, layers=second]
di = line(D, I) [color=gray, layers=second]
by = line(B, Y) [color=purple, layers=second]

ef = line(E, F) [color=orange, layers=result]
