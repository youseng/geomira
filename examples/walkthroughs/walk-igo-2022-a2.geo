@version 2
@writeup "## IGO 2022 Advanced P2\n\nWe are given an acute triangle $ABC$ with $AB\\neq AC$. Let $D$ be a point on $BC$ such that $DA$ is tangent to the circumcircle of triangle $ABC$. Let $E$ and $F$ be the circumcenters of triangles $ABD$ and $ACD$, respectively, and let $M$ be the midpoint of $EF$. Prove that the line tangent to the circumcircle of $AMD$ through $D$ is also tangent to the circumcircle of $ABC$.\n"
@title "IGO 2022 Advanced P2 · Locate a midpoint by projection"
@layer centre [visible=false]
@layer drops [visible=false]
@layer link [visible=false]
@layer mirror [visible=false]
@layer goal [visible=false]
@view start [layers=main,-centre,-drops,-link,-mirror,-goal] [ask="Let O be the center of (ABC). Project E, F and O onto BC. Which three midpoints appear?"] [note="Each center lies on the perpendicular bisector of a chord with ends on BC. The three feet U,V,W are respectively the midpoints of DB, DC and BC. We use this to find M without computing any angles."]
@view drops [layers=main,centre,drops,-link,-mirror,-goal] [ask="U,V,W bisect DB, DC and BC. Where is the midpoint of UV in relation to D and W?"] [note="Give D coordinate 0 and B,C coordinates b,c on BC. Then U,V have coordinates b/2,c/2 and W has coordinate (b+c)/2. Thus the midpoint of UV also bisects DW. Orthogonal projection preserves midpoints, so M and the midpoint of DO project to the same point."]
@view locate [layers=main,centre,drops,link,-mirror,-goal] [ask="M and the midpoint of DO have the same foot on BC. Can we put both on the perpendicular bisector of AD?"] [note="E and F are each equidistant from A and D, hence so is M. Since OA ⟂ AD, the midpoint of the hypotenuse DO of right triangle DAO is also equidistant from A and D. The perpendiculars to AD and BC have different directions, so their common point is unique. Thus M bisects DO."]
@view reflect [layers=main,centre,-drops,link,mirror,-goal] [ask="MD = MA. Reflect DA across DO to get DT, the other tangent to (ABC). Which angle equality tests DT against (AMD)?"] [note="With angles modulo 180°, reflection gives ∠TDM = ∠MDA. Equal sides MD and MA give ∠MDA = ∠DAM. Hence ∠TDM = ∠DAM, the tangent–chord criterion for chord DM of (AMD)."]
@view finish [layers=main,centre,-drops,-link,mirror,goal] [ask="DT is tangent at D to (AMD). Why does reflecting DA guarantee tangency at T on the original circle?"] [note="The axis DO contains the center O, so reflection preserves (ABC), takes A to T and carries OA ⟂ DA to OT ⟂ DT. This also explains why the useful midpoint was on DO, the symmetry axis of the two tangents."]
# A common tangent through the intersection of two lines

B = (-4, 0) [label_angle=150]
C = (4, 0)
A = (-3.4, 3)
abc = polygon(A, B, C)
u = circumcircle(A, B, C) [color=blue]
D = intersect(line(B, C), tangent(A, u))
ad = segment(A, D)
bd = segment(B, D)
E = circumcenter(A, B, D)
F = circumcenter(A, C, D) [label_angle=270, label_dist=10]
ef = segment(E, F) [color=gray]
M = midpoint(E, F) [label_angle=20, label_dist=12]
v = circumcircle(A, M, D) [color=teal]
t = tangent(D, v) [color=purple, layers=goal]

O = circumcenter(A, B, C) [color=orange, layers=centre]

U = foot(E, B, C) [layers=drops]
V = foot(F, B, C) [layers=drops]
W = foot(O, B, C) [layers=drops]
eu = segment(E, U) [color=orange, dash=dashed, layers=drops]
fv = segment(F, V) [color=orange, dash=dashed, layers=drops]
ow = segment(O, W) [color=orange, dash=dashed, layers=drops]

do1 = segment(D, O) [color=purple, layers=link]
oa = segment(O, A) [color=blue, layers=link]
ma = segment(M, A) [color=purple, layers=link]

T = reflect(A, line(D, O)) [color=teal, layers=mirror]
ot1 = segment(O, T) [color=blue, layers=mirror]
dt = segment(D, T) [color=teal, layers=mirror]
axis = line(D, O) [color=orange, dash=dashed, layers=mirror]
