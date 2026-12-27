@version 2
@writeup "## IGO 2017 Intermediate P4\n\nIn the isosceles triangle $ABC$ ($AB=AC$), let $l$ be a line parallel to $BC$ through $A$. Let $D$ be an arbitrary point on $l$. Let $E,F$ be the feet of perpendiculars through $A$ to $BD,CD$ respectively. Suppose that $P,Q$ are the images of $E,F$ on $l$. Prove that $AP+AQ\\le AB$.\n"
# Explore with A. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2017 Intermediate P4 · Cancel two signed projections"
@layer given [visible=true]
@layer order [visible=false]
@layer centres [visible=false]
@layer rings [visible=false]
@layer radii [visible=false]
@layer offsets [visible=false]
@layer sharp [visible=false]
@view start [layers=main,given,-order,-centres,-rings,-radii,-offsets,-sharp] [ask="Each of E and F lies on a fixed circle as D varies. Which two diameters give circles of the same size?"] [note="Let U and V be the midpoints of AB and AC. The perpendiculars put E on the circle of diameter AB and F on that of diameter AC. Thus UE=VF=AB/2. These equalities also hold when a foot is an endpoint."]
@view direction [layers=main,given,-order,centres,rings,radii,-offsets,-sharp] [ask="Orient ℓ from A toward D when D≠A. Why do the signed displacements AP and AQ agree with their ordinary lengths?"] [note="When D=A the inequality is immediate. Otherwise the right angles AED and AFD put E and F on the circle of diameter AD, including any foot at D. Their projections P and Q therefore lie on segment AD."]
@view balance [layers=main,given,order,centres,-rings,-radii,offsets,-sharp] [ask="Project the midpoints U and V of AB and AC to J and K on ℓ. What is the sum of the signed displacements AJ and AK?"] [note="The perpendicular bisector of BC through A exchanges U and V by reflection and preserves ℓ. Thus J and K are symmetric about A. In the chosen direction the signed displacements AJ and AK sum to zero."]
@view add [layers=main,given,-order,centres,-rings,radii,offsets,-sharp] [ask="With signed displacements, AP=AJ+JP and AQ=AK+KQ. Which two projections alone are left after adding?"] [note="The sum becomes JP+KQ, the signed projections of UE and VF. A signed projection may be negative. Each is still at most the length of the corresponding segment, giving AP+AQ≤UE+VF=AB."]
@view sharp [layers=main,given,-order,centres,-rings,radii,-offsets,-sharp] [ask="For equality, in what directions must UE and VF point? What would that imply about the position of E on BD?"] [note="Both must point along the positive direction AD. Since U bisects AB and UE is then parallel to AD, E must bisect BD. As AE is perpendicular to BD this gives AB=AD."]
@view reverse [layers=main,-given,-order,centres,-rings,-radii,-offsets,sharp] [ask="Here D′ lies on the opposite ray with AD′=AB. Why does the converse work on either side of A?"] [note="If AD′=AB=AC, the altitudes from A in the two isosceles triangles bisect BD′ and CD′. Thus UE′ and VF′ are both half the vector AD′. The signed projection in its direction preserves both lengths, so equality holds. Either choice of direction gives an equality case."]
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

J = foot(U, l) [layers=offsets]
K = foot(V, l) [layers=offsets]
uj = segment(U, J) [color=teal, dash=dashed, layers=offsets]
vk = segment(V, K) [color=purple, dash=dashed, layers=offsets]
jp = segment(J, P) [color=teal, width=3, layers=offsets]
kq = segment(K, Q) [color=purple, width=3, layers=offsets]

D' = translate(A, C, divide(C, B, dist(A, B) / dist(B, C))) [layers=sharp]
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

claim AJ = AK
claim UE = VF
