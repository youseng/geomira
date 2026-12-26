@version 2
@writeup "## China TST 2022 P8\n\nLet $ABC$ be a non-right triangle with $BC>AC>AB$. Two distinct points $P_1,P_2$ in the plane satisfy the following condition. For $i=1,2$, let the second intersections of lines $AP_i,BP_i,CP_i$ with the circumcircle of $\\triangle ABC$ be $D_i,E_i,F_i$, respectively. Then $D_iE_i\\perp D_iF_i$ and $D_iE_i=D_iF_i\\ne 0$.\n\nIt is known that line $P_1P_2$ intersects the circumcircle of $\\triangle ABC$ at two points $Q_1,Q_2$. For $i=1,2$, let $X_i,Y_i$ be the projections of $Q_i$ onto lines $AB,AC$, respectively. Let $W$ be the intersection of lines $X_1Y_1$ and $X_2Y_2$. Prove that $W$ lies on the nine-point circle of $\\triangle ABC$.\n"
@title "China TST 2022 P8 · Why the two secant points are inverses"
@layer first [visible=true]
@layer second [visible=true]
@layer projections [visible=true]
@layer sources [visible=true]
@layer one [visible=false]
@layer two [visible=false]
@layer inverse [visible=false]
@layer pedal [visible=false]
@layer circleCase [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,first,second,projections,sources,-one,-two,-inverse,-pedal,-circleCase,-goal] [ask="Use complex coordinates on the unit circumcircle. From any point p, what formula sends each vertex to its second cut with the circle?"] [note="Write z* for conjugation. The chord with unit endpoints x,y has equation p+xy p* = x+y. Thus y = fₚ(x) = (p−x)/(1−p*x). A solution p cannot be on the circle, since then all second endpoints would coincide. Nor can it be 0, since then E,F would be the antipodes of B,C and EF a diameter would make ABC right."]
@view step_2 [layers=main,first,-second,-projections,sources,one,-two,-inverse,-pedal,-circleCase,-goal] [ask="For a right isosceles triangle DEF, what is fixed about the three images of a,b,c under fₚ?"] [note="EF is a diameter by the right angle. Since D is equidistant from E and F, the images have the form (ie,e,−e) or (−ie,e,−e) for some unit e. There are only two orientations."]
@view step_3 [layers=main,first,second,-projections,sources,-one,two,-inverse,-pedal,-circleCase,-goal] [ask="Could two different points p and q yield the same orientation? Compare fₚ and f_q up to rotation."] [note="If they did, fₚ(x) and λf_q(x) would agree at x = a,b,c for a single unit λ. Clearing denominators gives a polynomial of degree at most two vanishing at three distinct numbers. The functions therefore agree identically. Their unique zeros coincide, so p = q."]
@view step_4 [layers=main,first,second,-projections,sources,-one,two,inverse,-pedal,-circleCase,-goal] [ask="For p′ = 1/p*, simplify fₚ′(x). How does this identify the second solution?"] [note="Substitute to get fₚ′(x) = (p/p*)/fₚ(x). On the unit circle this is reflection of the images across OP. It reverses the orientation while retaining the right isosceles relations. The same uniqueness calculation for that orientation identifies p′ with the other given point. Hence P₁P₂ goes through O, so Q₁,Q₂ are antipodes."]
@view step_5 [layers=main,-first,-second,projections,-sources,-one,-two,-inverse,pedal,-circleCase,-goal] [ask="For a unit q let M = (h+q)/2 where h = a+b+c is the orthocentre. Why do M and the two feet lie on one line?"] [note="Reflection of q in AB is a+b−ab/q, so the foot is X = (q+a+b−ab/q)/2. Then 2(M−X) = c+ab/q. This vector d satisfies d = (abc/q)d*. The same relation holds for M−Y by exchanging b,c. Thus both feet and M lie on the line through M with that direction. If a difference is zero, use the other one."]
@view step_6 [layers=main,-first,-second,projections,-sources,-one,-two,-inverse,pedal,circleCase,-goal] [ask="Changing q to −q negates the direction factor abc/q. What angle does this make between the two lines XᵢYᵢ?"] [note="For any direction d, d/d* has argument twice that of d. Negating this factor gives a right angle. Thus W lies on the circle with diameter M₁M₂, where Mᵢ is the midpoint of HQᵢ. This includes W at an endpoint."]
@view step_7 [layers=main,-first,-second,projections,-sources,-one,-two,-inverse,-pedal,circleCase,goal] [ask="Why is this diameter circle exactly the nine-point circle of ABC?"] [note="Halving about H sends Q₁Q₂ to M₁M₂ and the circumcircle to the circle of radius R/2 centred at the midpoint of OH. This is the nine-point circle. Its appearance used only the antipodal pair once we had identified the two inverse points."]
# Two right isosceles triangles and two pairs of projections
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=83
# Test 2, Day 1, Problem 2. English translation from Chinese.

O = (0, 0) [label_angle=160, label_dist=10, layers=inverse]
ω = circle(O, 4) [color=gray]
A = on(ω, 169) [label_angle=205, label_dist=8]
B = on(ω, 270)
C = on(ω, 41)
abc = polygon(A, B, C)
K = spiral(C, B, A, O, A) [hidden]
U = midpoint(rotate(K, O, 90), reflect(K, O)) [hidden]
V = midpoint(rotate(K, O, -90), reflect(K, O)) [hidden]
P_1 = spiral(A, O, translate(A, O, U), A, C) [color=blue, label_angle=205, label_dist=8, layers=sources]
P_2 = spiral(A, O, translate(A, O, V), A, C) [color=teal, layers=sources]
D_1 = intersect(ω, line(A, P_1), other(A)) [color=blue, layers=first]
E_1 = intersect(ω, line(B, P_1), other(B)) [color=blue, layers=first]
F_1 = intersect(ω, line(C, P_1), other(C)) [color=blue, layers=first]
ad = segment(A, D_1) [color=blue, dash=dashed, opacity=0.66, layers=first]
be = segment(B, E_1) [color=blue, dash=dashed, opacity=0.66, layers=first]
cf = segment(C, F_1) [color=blue, dash=dashed, opacity=0.66, layers=first]
de_1 = segment(D_1, E_1) [color=blue, layers=first]
df_1 = segment(D_1, F_1) [color=blue, layers=first]
D_2 = intersect(ω, line(A, P_2), other(A)) [color=teal, label_angle=295, label_dist=9, layers=second]
E_2 = intersect(ω, line(B, P_2), other(B)) [color=teal, layers=second]
F_2 = intersect(ω, line(C, P_2), other(C)) [color=teal, layers=second]
ap = segment(A, P_2) [color=teal, dash=dashed, opacity=0.66, layers=second]
ep = segment(E_2, P_2) [color=teal, dash=dashed, opacity=0.66, layers=second]
cp = segment(C, P_2) [color=teal, dash=dashed, opacity=0.66, layers=second]
de_2 = segment(D_2, E_2) [color=teal, layers=second]
df_2 = segment(D_2, F_2) [color=teal, layers=second]
Q_1 = intersect(ω, line(P_1, P_2), near(P_2))
Q_2 = intersect(ω, line(P_1, P_2), other(Q_1))
qp = segment(Q_2, P_2) [layers=sources]
X_1 = foot(Q_1, A, B) [label_angle=259]
X_2 = foot(Q_2, A, B)
Y_1 = foot(Q_1, A, C) [label_angle=165, label_dist=11]
Y_2 = foot(Q_2, A, C) [label_angle=260, label_dist=8]
bx = segment(B, X_1)
ax = segment(A, X_2)
qx_1 = segment(Q_1, X_1) [color=gray, dash=dashed, layers=projections]
qy_1 = segment(Q_1, Y_1) [color=gray, dash=dashed, layers=projections]
qx_2 = segment(Q_2, X_2) [color=gray, dash=dashed, layers=projections]
qy_2 = segment(Q_2, Y_2) [color=gray, dash=dashed, layers=projections]
W = intersect(line(X_1, Y_1), line(X_2, Y_2)) [color=purple, label_angle=25, label_dist=6]
xy = segment(X_1, Y_1) [color=purple, width=2]
xw = segment(X_2, W) [color=purple, width=2]
ν = ninepoint_circle(A, B, C) [color=purple, layers=goal]

diam_E_1F_1 = segment(E_1, F_1) [color=orange, layers=one]

both_E_1F_1 = segment(E_1, F_1) [color=orange, layers=two]
both_E_2F_2 = segment(E_2, F_2) [color=orange, layers=two]

axis = line(P_1, P_2) [color=orange, dash=dashed, layers=inverse]

H = orthocenter(A, B, C) [color=orange, layers=pedal]
half_HQ_1 = segment(H, Q_1) [color=orange, layers=pedal]
half_HQ_2 = segment(H, Q_2) [color=orange, layers=pedal]

M_1 = midpoint(H, Q_1) [color=blue, layers=circleCase]
M_2 = midpoint(H, Q_2) [color=teal, label_angle=65, label_dist=11, layers=circleCase]
dia = segment(M_1, M_2) [color=orange, layers=circleCase]
l1 = line(X_1, Y_1) [color=blue, layers=circleCase]
l2 = line(X_2, Y_2) [color=teal, layers=circleCase]
