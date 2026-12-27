@version 2
@writeup "## IGO 2017 Elementary P5\n\nIn the isosceles triangle $ABC$ ($AB=AC$), let $l$ be a line parallel to $BC$ through $A$. Let $D$ be an arbitrary point on $l$. Let $E,F$ be the feet of perpendiculars through $A$ to $BD,CD$ respectively. Suppose that $P,Q$ are the images of $E,F$ on $l$. Prove that $AP+AQ\\le AB$.\n"
# Explore with A. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2017 Elementary P5 · Make a sum into one projection"
@layer given [visible=true]
@layer order [visible=false]
@layer centres [visible=false]
@layer rings [visible=false]
@layer radii [visible=false]
@layer turn [visible=false]
@layer link [visible=false]
@layer sharp [visible=false]
@view start [layers=main,given,-order,-centres,-rings,-radii,-turn,-link,-sharp] [ask="Before adding AP and AQ, can you show that both P and Q lie on segment AD? Look for a circle through E and F."] [note="For D=A the two lengths vanish. Otherwise E and F belong to the circle of diameter AD by the perpendiculars, including the possibility of a foot at D. Every point of this circle projects onto the diameter segment. Thus both P and Q lie on the same ray from A."]
@view order [layers=main,given,order,-centres,-rings,-radii,-turn,-link,-sharp] [ask="How could we replace Q by a point on the opposite ray so that a single segment has length AP+AQ?"] [note="Reflect Q through A to a point S. We will get S as the projection of a new point R. A half-turn can move F to the other side of the symmetry axis and make two radii meet at one centre."]
@view circles [layers=main,given,-order,centres,rings,radii,-turn,-link,-sharp] [ask="Let U and V be the midpoints of AB and AC. Why do E and F lie on equal circles with these centres?"] [note="AE ⟂ BE and AF ⟂ CF whenever the indicated points are distinct. Hence UE=AB/2 and VF=AC/2 by the diameter circles, also true for an endpoint foot. These radii agree. A half-turn about the midpoint N of UV will bring V to U."]
@view turn [layers=main,given,-order,centres,-rings,-radii,turn,-link,-sharp] [ask="Turn F halfway around the midpoint N of UV to get R. Project R to S on ℓ. Why does A bisect QS?"] [note="By symmetry of ABC, N lies on the perpendicular to ℓ through A. Projecting a midpoint gives the midpoint of the projections. Since N bisects FR, A bisects QS. Hence PS=AP+AQ. Also UR=VF because the half-turn sends V to U."]
@view bound [layers=main,given,-order,centres,-rings,-radii,turn,link,-sharp] [ask="PS is the projection of ER. Which two equal radii now give the required upper bound?"] [note="Projection cannot increase distance. Thus AP+AQ=PS≤ER≤EU+UR=AB/2+AC/2=AB. In fact E and R lie on the same circle of diameter AB."]
@view equality [layers=main,-given,-order,centres,-rings,-radii,-turn,-link,sharp] [ask="Try AD′=AB. Why are E′ and F′ now midpoints, and why does this give equality?"] [note="Triangles ABD′ and ACD′ are isosceles at A, so the perpendiculars bisect BD′ and CD′. The midsegments UE′ and VF′ are parallel to ℓ and both point toward D′ with length AB/2. After the half-turn about the midpoint of UV, the image of F′ lies diametrically opposite E′ on a line parallel to ℓ. Both inequalities become equalities."]
# Two pairs of orthogonal projections

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 9/16)
abc = polygon(A, B, C)
t_1 = mark_segment(A, B)
t_2 = mark_segment(A, C)
l = parallel(A, line(B, C)) [label="l", color=blue, label_angle=153, label_dist=40]
D = on(l, 17/20) [layers=given]
E = foot(A, B, D) [label_angle=215, label_dist=12, layers=given]
F = foot(A, C, D) [layers=given]
P = foot(E, l) [layers=given]
Q = foot(F, l) [layers=given]
s_1 = segment(B, D) [color=gray, layers=given]
s_2 = segment(C, D) [color=gray, layers=given]
s_3 = segment(A, E) [color=teal, layers=given]
s_4 = segment(A, F) [color=purple, layers=given]
s_5 = segment(E, P) [color=teal, layers=given]
s_6 = segment(F, Q) [color=purple, layers=given]
r_1 = mark_right(A, E, D) [color=teal, layers=given]
r_2 = mark_right(A, F, D) [color=purple, layers=given]
r_3 = mark_right(E, P, D) [color=teal, layers=given]
r_4 = mark_right(F, Q, D) [color=purple, layers=given]

ad = diameter_circle(A, D) [color=orange, layers=order]
part = segment(A, D) [color=orange, width=2, layers=order]

U = midpoint(A, B) [label_angle=145, label_dist=13, layers=centres]
V = midpoint(A, C) [label_angle=315, label_dist=13, layers=centres]
uv = segment(U, V) [color=gray, dash=dashed, layers=centres]

ab = diameter_circle(A, B) [color=teal, layers=rings]
ac = diameter_circle(A, C) [color=purple, layers=rings]

ue = segment(U, E) [color=teal, width=2, layers=radii]
vf = segment(V, F) [color=purple, width=2, layers=radii]

N = midpoint(U, V) [layers=turn]
R = reflect(F, N) [layers=turn]
S = foot(R, l) [layers=turn]
nf = segment(F, R) [color=gray, dash=dashed, layers=turn]
na = segment(N, A) [color=gray, dash=dashed, layers=turn]
rs = segment(R, S) [color=orange, layers=turn]
ps = segment(P, S) [color=orange, width=3, layers=turn]

er = segment(E, R) [color=orange, width=2, layers=link]
ue1 = segment(U, E) [color=teal, width=2, layers=link]
ur = segment(U, R) [color=purple, width=2, layers=link]

D' = translate(A, B, divide(B, C, dist(A, B) / dist(B, C))) [layers=sharp]
E' = foot(A, B, D') [label_angle=130, label_dist=12, layers=sharp]
F' = foot(A, C, D') [label_angle=50, label_dist=12, layers=sharp]
P' = foot(E', l) [layers=sharp]
Q' = foot(F', l) [layers=sharp]
bd2 = segment(B, D') [color=gray, layers=sharp]
cd2 = segment(C, D') [color=gray, layers=sharp]
ee2 = segment(E', P') [color=teal, layers=sharp]
ff2 = segment(F', Q') [color=purple, layers=sharp]
ae2 = segment(A, E') [color=teal, layers=sharp]
af2 = segment(A, F') [color=purple, layers=sharp]
ue2 = segment(U, E') [color=teal, width=3, layers=sharp]
vf2 = segment(V, F') [color=purple, width=3, layers=sharp]

claim AS = AQ
claim UE = UR
