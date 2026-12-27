@version 2
@writeup "## IGO 2025 Advanced P1\n\nGiven an isosceles $ABC$ triangle with $AB=AC$, let points $X$ and $Y$ lie on side $BC$ with $X$ between $B$ and $Y$. We denote the circumcircle of triangle $AYB$ by $\\omega_{1}$. The circle $\\omega_{2}$ passes through points $C$ and $X$ and is tangent to $AC$. The points $M$ and $N$ are the intersections of the two circles $\\omega_{1}$ and $\\omega_{2}$. Prove that $\\angle{AMX} = \\angle{BNX}$.\n"
# Explore with A, X, Y. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2025 Advanced P1 · A common chord and the signs of two angles"
@layer chord [visible=false]
@layer spokes [visible=false]
@layer radius [visible=false]
@layer base [visible=false]
@layer extend [visible=false]
@layer split [visible=false]
@view start [layers=main,-chord,-spokes,-radius,-base,-extend,-split] [ask="Use directed angles modulo 180°. What happens when we split ∠AMX at the common chord MN?"] [note="First take Y strictly before C. On the first circle ∠AMN = ∠ABN, by chord AN. On the second ∠NMX = ∠NCX by chord NX. Thus ∠AMX = ∠ABN + ∠NCX."]
@view sum [layers=main,chord,spokes,-radius,-base,-extend,-split] [ask="Add ∠BNX to ∠ABN + ∠NCX. Which direction cancels?"] [note="The two appearances of line BN cancel. The remaining turn from BA to NX plus that from CN to CX regroups as the turn from BA to CX plus that from CN to NX. Thus the sum is ∠ABC + ∠CNX."]
@view tangent [layers=main,chord,spokes,radius,-base,-extend,-split] [ask="Tangency at C makes ∠CNX = ∠ACX. Why is ∠ABC + ∠ACX zero?"] [note="The two base angles have equal size and opposite orientation. We have derived ∠AMX = −∠BNX modulo 180°. To deduce equality of ordinary angles, we must still check that the two turns have opposite signs."]
@view order [layers=main,chord,-spokes,-radius,base,-extend,-split] [ask="Why does MN cross BC between X and Y, and what does that tell us about M and N?"] [note="At X the first power is negative and the second zero. At Y the signs reverse. Their difference is affine, so its zero on BC is between X and Y, inside both disks. The common chord therefore has one end above BC and one below."]
@view secant [layers=main,chord,-spokes,-radius,-base,extend,-split] [ask="Extend AX beyond X. Let V be the next point on ω₁ and W the next on ω₂. Compare AX·XV and AX·XW."] [note="Power at X gives AX·XV = XB·XY. Power at A gives AX·AW = AC². With the midpoint of BC as origin on the base, Pythagoras gives AC²−AX² = XB·XC. Thus W is indeed beyond X and AX·XW = XB·XC > XB·XY. So V lies inside ω₂."]
@view locate [layers=main,chord,-spokes,-radius,base,extend,-split] [ask="At X and V the power differences have opposite signs. Where must MN cross AX?"] [note="The crossing is between X and V, below BC if A is above it. It is inside both disks. Thus M and N also straddle AX. Since MN crosses BC to the right of X when B is leftmost, its upper endpoint is on the C side of AX, and the lower endpoint on the B side."]
@view check [layers=main,chord,-spokes,-radius,base,-extend,split] [ask="Why do the two turns now have opposite signs, whichever common point is named M?"] [note="With A above BC and B on the left, if M is upper then AMX turns counterclockwise and BNX clockwise. If M is lower, both signs reverse. Their directed sum is zero modulo 180° and lies strictly between −180° and 180°. Hence the ordinary angles are equal. For the endpoint Y = C we have V = W by the power products, so the common points are C and V. If M = C, then ∠BNX = ∠BVA = ∠BCA = ∠AMX by cyclicity, since V and C are on the same side of AB. If M = V both angles are zero."]
# A tangent circle and a circumcircle in an isosceles triangle

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 11/20)
abc = polygon(A, B, C)
X = on(segment(B, C), 11/20)
Y = on(segment(B, C), 3/4)
ω_1 = circumcircle(A, Y, B) [color=blue, label="ω_1"]
O = intersect(perp_bisector(C, X), perp(C, line(A, C))) [hidden]
ω_2 = circle(O, C) [color=teal, label="ω_2"]
M = intersect(ω_1, ω_2, near(A)) [label_angle=295, label_dist=12]
N = intersect(ω_1, ω_2, other(M))
am = segment(A, M) [color=blue]
mx = segment(M, X) [color=blue]
bn = segment(B, N) [color=teal]
nx = segment(N, X) [color=teal]

mn = segment(M, N) [color=orange, width=2, layers=chord]

cn = segment(C, N) [color=purple, layers=spokes]
cx = segment(C, X) [color=purple, width=2, layers=spokes]

oc = segment(O, C) [color=orange, layers=radius]
right = mark_right(A, C, O) [color=orange, layers=radius]

xy = segment(X, Y) [color=orange, width=3, layers=base]

V = intersect(ω_1, line(A, X), other(A)) [color=blue, layers=extend]
W = intersect(ω_2, line(A, X), other(X)) [color=teal, layers=extend]
aw = segment(A, W) [color=purple, layers=extend]
xv = segment(X, V) [color=orange, width=3, layers=extend]

ax = line(A, X) [color=gray, dash=dashed, layers=split]
