@version 2
@writeup "## China TST 2021 P12\n\nFind the smallest positive real number $a$ satisfying the following condition. For any three points $A,B,C$ on the unit circle, there exists an equilateral triangle $PQR$ of side length $a$ such that $A,B,C$ all lie in the interior or on the boundary of triangle $PQR$.\n"
@title "China TST 2021 P12 · Fitting three points into an equilateral triangle"
@layer initial [visible=true]
@layer base [visible=false]
@layer short [visible=false]
@layer tall [visible=false]
@layer equal [visible=false]
@view step_1 [layers=main,initial,-base,-short,-tall,-equal] [ask="Why can a smallest equilateral cover be chosen with one side containing two of the three points?"] [note="At a fixed orientation take the three tight supporting lines. With outward unit normals nᵢ at 120° intervals their offsets hᵢ = max(nᵢ·X) over X=A,B,C sum to the altitude, since signed distances from any interior point sum to the altitude and ∑nᵢ = 0. As we rotate, while each supporting point stays the same the sum is a positive sinusoid, with second derivative equal to its negative in radians. Its minimum occurs at an endpoint where a support changes, so two points lie on that side. If points repeat, a segment of length at most 2 suffices."]
@view step_2 [layers=main,-initial,base,-short,-tall,-equal] [ask="With a horizontal base of length l and third point at (x,h), what is the tight cover side? Think of the two 60° slopes."] [note="For base endpoints (0,0),(l,0), the left end must be at or left of min(0,x−h/√3). The right end must be at or right of max(l,x+h/√3). The side is therefore max(x,h/√3)+max(l−x,h/√3). Each original endpoint needs an extension precisely when its base angle exceeds 60°."]
@view step_3 [layers=main,-initial,base,short,-tall,-equal] [ask="Order the angles α ≥ β ≥ γ at A,B,C. If β ≤ 60°, why does side 2 suffice? What if β exceeds 60°?"] [note="With β ≤ 60° take BC as base. Both its angles are at most 60°, and BC ≤ 2. Otherwise α,β > 60° and γ < 60°. The side needed with BC as base is AC(cos γ + sin γ/√3) = 4 sin β cos(γ−30°)/√3. With AC as base it is the same formula with sin α instead, at least as large by the side order."]
@view step_4 [layers=main,-initial,-base,short,tall,-equal] [ask="For AB as base both endpoint angles exceed 60°. What cover side does its altitude require?"] [note="The formula reduces to twice the altitude over √3, namely 4 sin α sin β/√3 by AC = 2 sin β. Thus we can use the smaller of the BC and AB estimates. Both reach their individual upper bounds for a fixed γ at α = β."]
@view step_5 [layers=main,-initial,-base,-short,tall,-equal] [ask="Why is sin α sin β ≤ cos²(γ/2)? For γ ≥ 20°, what bound follows from the AB cover?"] [note="Use 2 sin α sin β = cos(α−β)−cos(α+β) ≤ 1+cos γ. Therefore the AB cover needs at most 4 cos²(10°)/√3 when γ ≥ 20°. This number exceeds 2 and thus covers the earlier easy case too."]
@view step_6 [layers=main,-initial,-base,short,-tall,-equal] [ask="If γ ≤ 20°, use β ≤ 90°−γ/2. Why is cos(γ/2) cos(30°−γ) maximized at 20° on this interval?"] [note="The logarithmic derivative in radians is tan(30°−γ) − tan(γ/2)/2, positive since 30°−γ ≥ γ/2. Thus the BC cover gives at most 4 cos²(10°)/√3 as well. Any smaller cover can be enlarged about its centre."]
@view step_7 [layers=main,-initial,-base,short,tall,equal] [ask="Test the displayed angles 80°,80°,20°. Why can no other rotation beat the common bound?"] [note="Both base formulas give 4 cos²(10°)/√3, and the third is equal by symmetry. A smallest orientation must have a support through a pair, by the first step. Hence this example forces the bound. The answer is 4 cos²(10°)/√3."]
# An example of an equilateral triangle enclosing three points on a unit circle
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=79
# Test 2, Day 2, Problem 6. English translation from Chinese.

O = (0, 0) [hidden]
ω = circle(O, 1) [color=blue]
# Rotate the equality example at C. Both 80-degree angles and side contacts survive.
C = on(ω, 90) [color=blue]
A = rotate(C, O, 160) [color=blue]
B = rotate(C, O, -160) [color=blue, label_angle=60, label_dist=11]
a = 3.6
P = homothety(C, O, a/sqrt(3)) [layers=initial]
Q = rotate(P, O, 120) [layers=initial]
R = rotate(P, O, -120) [layers=initial]
pq = segment(P, Q) [layers=initial]
pr = segment(P, R) [layers=initial]
qr = segment(Q, R) [label="a", label_angle=90, label_dist=17, layers=initial]

abc = polygon(A, B, C) [color=blue, layers=base]
T = foot(C, A, B) [label="", layers=base]
alt_CT = segment(C, T) [color=orange, layers=base]

s = 4*cos(10)*cos(10)/sqrt(3) [layers=short]
L = homothety(B, C, s/dist(B, C)) [label="", color=orange, layers=short]
M = rotate(L, C, -60) [color=orange, label="", layers=short]
edgeCase = polygon(C, L, M) [color=orange, width=2, layers=short]

N = rotate(homothety(T, C, 2/sqrt(3)), C, 30) [color=teal, label="", layers=tall]
H = rotate(homothety(T, C, 2/sqrt(3)), C, -30) [color=teal, label="", layers=tall]
highCase = polygon(C, N, H) [color=teal, width=2, layers=tall]

angle_CAB = mark_angle(C, A, B) [color=purple, layers=equal]
angle_ABC = mark_angle(A, B, C) [color=purple, layers=equal]
angle_ACB = mark_angle(A, C, B) [color=purple, layers=equal]

claim angle(C, A, B) = 80
claim angle(A, B, C) = 80
claim angle(A, C, B) = 20
claim CL = LM
claim LM = MC
claim CN = NH
claim NH = HC
claim CN = CL
claim on(A, segment(N, H))
claim on(B, segment(N, H))
claim on(B, segment(C, L))
claim on(A, segment(L, M))
