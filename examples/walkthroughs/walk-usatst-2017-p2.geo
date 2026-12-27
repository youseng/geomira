@version 2
@writeup "## USA TST 2017 P2\n\nLet $ABC$ be an acute scalene triangle with circumcenter $O$, and let $T$ be on line $BC$ such that $\\angle TAO=90^\\circ$. The circle with diameter $\\overline{AT}$ intersects the circumcircle of $\\triangle BOC$ at two points $A_1$ and $A_2$, where $OA_1<OA_2$. Points $B_1, B_2, C_1, C_2$ are defined analogously.\n\n(a) Prove that $\\overline{AA_1}, \\overline{BB_1}, \\overline{CC_1}$ are concurrent.\n\n(b) Prove that $\\overline{AA_2}, \\overline{BB_2}, \\overline{CC_2}$ are concurrent on the Euler line of triangle $ABC$.\n"
@title "USA TST 2017 P2 · Inverting two intersections at once"
@layer atB [visible=false]
@layer atC [visible=false]
@layer first [visible=true]
@layer second [visible=true]
@layer foot [visible=false]
@layer polar [visible=false]
@layer cev [visible=false]
@layer euler [visible=false]
@layer auxiliary [visible=false]
@layer answer [visible=false]
@view step_1 [layers=main,-atB,-atC,first,second,-foot,-polar,-cev,-euler,-auxiliary,-answer] [ask="Invert about O with radius R = OA. Call the foot from A to BC D. Where do the two circles defining A₁,A₂ go?"] [note="The circle BOC passes through the inversion centre and maps to line BC since B and C are fixed. The circle with diameter AT is invariant, because OA is tangent at A and gives O power R². The two image intersections are T and D, as ∠ADT is right."]
@view step_2 [layers=main,-atB,-atC,first,second,foot,-polar,-cev,-euler,-auxiliary,-answer] [ask="Which of T and D inverts to A₁? What do we learn about AA₁ from the position of T?"] [note="T lies outside the original circle since AT is tangent. D is strictly inside since ABC is acute. Thus the nearer point A₁ is the inverse of T, and A₂ the inverse of D. The relation OT·OA₁ = OA² makes A₁ the projection of A on OT in triangle OAT. Hence AA₁ ⟂ OT."]
@view step_3 [layers=main,-atB,-atC,first,-second,-foot,polar,-cev,-euler,-auxiliary,-answer] [ask="Let L = AA₁ ∩ BC and M be the midpoint of BC. Why is MT·ML = MB² in signed lengths?"] [note="With O as origin, the projection gives T·L = R² in vectors. As OM ⟂ BC this becomes OM² + MT·ML = R². Thus MT·ML = MB². Since |MT| > MB, L lies inside BC and LB/LC = TB/TC by substitution."]
@view step_4 [layers=main,-atB,-atC,first,-second,-foot,polar,cev,-euler,-auxiliary,-answer] [ask="Tangency gives TB/TC = (AB/AC)². Why do these ratios imply concurrence of the first three lines?"] [note="By the tangent–chord theorem the triangles TBA and TAC are similar, so TB/TA = AB/AC = TA/TC, with the order exchanged if T lies beyond C. Cycling the squared ratios makes their product 1. Ceva gives the symmedian point P. As usual concurrence means the supporting lines. The point may lie beyond a marked endpoint. For A=(1,4), B=(−3,0), C=(3,0), one gets BP/BB₁ = 29/22."]
@view step_5 [layers=main,-atB,-atC,-first,second,foot,-polar,-cev,euler,-auxiliary,-answer] [ask="For A₂ the line AA₂ inverts to the circle OAD. Let H be the orthocentre. Why is HA·HD independent of the vertex?"] [note="Reflect H across BC to J on the original circumcircle. Indeed ∠BJC = ∠BHC = 180° − A with J across BC. As D bisects HJ, the chord through A,H,J gives HA·HD = (R² − OH²)/2. This same expression works at B and C."]
@view step_6 [layers=main,-atB,-atC,-first,-second,-foot,-polar,-cev,euler,auxiliary,-answer] [ask="Let the circle OAD meet ray OH again at W. How does power at H determine W?"] [note="H lies between A and D, hence inside this circle. Thus W lies beyond H on the ray and HO·HW = HA·HD = (R² − OH²)/2. Since H differs from O, this fixes W for all three vertices. Thus the three image circles have a common point on the Euler line besides O."]
@view step_7 [layers=main,-atB,-atC,-first,second,-foot,-polar,-cev,-euler,-auxiliary,answer] [ask="What happens to W under inversion? Does its image also lie on the segments in part (b)?"] [note="Its inverse Q belongs to AA₂, BB₂ and CC₂, and inversion preserves line OH. Also OW = (R² + OH²)/(2OH) > R, so Q lies inside the circumcircle. The ray AA₂ enters that disk at A because A,D,O lie with A and O on the same side of BC. In vectors A·D < OD² with origin O, so A·A₂ < R². It leaves the disk before reaching A₂, which is outside. Therefore Q belongs to the segment AA₂ and similarly at B,C."]
# Two triples of lines from circles on tangent segments
# Both parts use the full lines through the named pairs. A meeting point can lie beyond an endpoint.
# Source: https://web.evanchen.cc/exams/IMO-2017-TST.pdf

A = (-5.125, -3)
B = (0, -4) [label_angle=20, label_dist=6]
C = (0, 4)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [label_angle=145, label_dist=11]
H = orthocenter(A, B, C) [color=teal, label_angle=155, label_dist=6, layers=euler,auxiliary]
D = foot(A, B, C) [color=orange, label_angle=45, label_dist=8, layers=foot,euler,auxiliary]
e = line(O, H) [color=gray, dash=dashed]
T = intersect(line(B, C), perp(A, line(A, O)))
at = segment(A, T) [color=gray]
ao = segment(A, O) [color=gray]
bt = segment(B, T) [color=gray]
w_a = diameter_circle(A, T) [color=gray]
u_a = circumcircle(B, O, C) [color=gray]
A_1 = intersect(w_a, u_a, near(O)) [label_angle=265, label_dist=6, layers=first]
A_2 = intersect(w_a, u_a, other(A_1)) [label_angle=295, label_dist=13, layers=second]
U = intersect(line(C, A), perp(B, line(B, O))) [layers=atB]
w_b = diameter_circle(B, U) [color=gray, layers=atB]
u_b = circumcircle(C, O, A) [color=gray, layers=atB]
B_1 = intersect(w_b, u_b, near(O)) [label_angle=20, label_dist=7, layers=cev]
B_2 = intersect(w_b, u_b, other(B_1)) [layers=answer]
V = intersect(line(A, B), perp(C, line(C, O))) [layers=atC]
w_c = diameter_circle(C, V) [color=gray, layers=atC]
u_c = circumcircle(A, O, B) [color=gray, layers=atC]
C_1 = intersect(w_c, u_c, near(O)) [label_angle=75, label_dist=9, layers=cev]
C_2 = intersect(w_c, u_c, other(C_1)) [label_angle=195, layers=answer]
a = line(A, A_1) [color=teal, layers=polar]
b = line(B, B_1) [color=teal, layers=cev]
c = line(C, C_1) [color=teal, layers=cev]
P = intersect(a, b) [color=teal, label_angle=205, label_dist=6, layers=cev]
f = line(A, A_2) [color=purple, layers=answer]
g = line(B, B_2) [color=purple, layers=answer]
h = line(C, C_2) [color=purple, layers=answer]
Q = intersect(f, g) [color=purple, label_angle=115, label_dist=11, layers=answer]

inv_AD = segment(A, D) [color=orange, layers=foot]
inv_OT = segment(O, T) [color=orange, layers=foot]
inv_OD = segment(O, D) [color=orange, layers=foot]
r_ADT = mark_right(A, D, T) [color=teal, layers=foot]

L = intersect(a, line(B, C)) [color=teal, label_angle=25, label_dist=8, layers=polar]
M = midpoint(B, C) [color=teal, layers=polar]
pol_OM = segment(O, M) [color=orange, layers=polar]
pol_TL = segment(T, L) [color=orange, layers=polar]

J = reflect(H, line(B, C)) [color=orange, layers=euler]
orth_AH = segment(A, H) [color=orange, layers=euler]
orth_HJ = segment(H, J) [color=orange, layers=euler]

circleA = circumcircle(A, O, D) [color=orange, layers=auxiliary]
W = intersect(circleA, e, other(O)) [color=purple, layers=auxiliary]
alt_OW = segment(O, W) [color=purple, layers=auxiliary]
