@version 2
@writeup "## China TST 2022 P4\n\nAs shown, in acute triangle $ABC$, $\\angle ACB>2\\angle ABC$, $I$ is the incenter, and $K$ is the reflection of $I$ across $BC$. The extensions of $BA$ and $KC$ intersect at $D$. The line through $B$ parallel to $CI$ meets the minor arc $BC$ of the circumcircle of $\\triangle ABC$ at $E$ ($E\\ne B$). The line through $A$ parallel to $BC$ meets line $BE$ at $F$. Prove that if $BF=CE$, then $AD=FK$.\n"
@title "China TST 2022 P4 · A reflected direction hidden in equal lengths"
@layer heights [visible=false]
@layer split [visible=false]
@layer side [visible=false]
@layer bis [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-heights,-split,-side,-bis,-result] [ask="Set BC = 1 and write β = ∠ABC, 2γ = ∠ACB. Why do BF and CE both have simple sine formulas?"] [note="The line through B parallel to CI makes angle γ with BC, with E below the base. Thus ∠EBC = γ and CE = sin γ/sin(β+2γ) by the extended sine rule since BC = 1. The height of A is BA sin β. Since AF is parallel to BC, this equals the height FJ = BF sin γ."]
@view step_2 [layers=main,heights,-split,-side,-bis,-result] [ask="Now BA = sin(2γ)/sin(β+2γ). What equation follows from BF = CE?"] [note="The two formulas give sin(2γ)sin β = sin² γ. Since γ is acute, divide by sin γ cos γ to obtain tan γ = 2 sin β. This reduces the configuration to one angle."]
@view step_3 [layers=main,heights,split,-side,-bis,-result] [ask="Let c = cos β, s = sin β and d = √(1+4s²). Can you simplify sin(γ−β) and sin(2γ+β)?"] [note="We have cos γ = 1/d and sin γ = 2s/d. Hence sin(γ−β) = s(2c−1)/d. Also sin(2γ+β) = s(4c+1−4s²)/d² = s(2c−1)(2c+3)/d². Here γ > β ensures 2c−1 > 0. Put U = (2c−1)(2c+3)."]
@view step_4 [layers=main,-heights,-split,side,-bis,-result] [ask="The sine rule gives BD = sin γ/sin(γ−β). Find AD, and write F in coordinates with B=(0,0) and C=(1,0)."] [note="Since CK reflects CI in BC, CD has direction γ above the positive horizontal. The triangle BCD has angles β, 180°−γ, γ−β. Thus BD = 2/(2c−1) and BA = 4/U, giving AD = 2(2c+1)/U. Also BF = CE = 2d/U and F lies above BC on the left, so F = (−2,4s)/U."]
@view step_5 [layers=main,-heights,split,-side,bis,-result] [ask="Use ∠KBC = β/2 and ∠BCK = γ. Why is K = (2(c+1),−2s)/(2c+3)?"] [note="Put w = cos(β/2). The sine rule gives BK = sin γ/sin(γ+β/2) = 4w/(4w²+1) = 4w/(2c+3), using s = 2w sin(β/2). Multiply by (w,−sin(β/2)) to get the coordinates."]
@view step_6 [layers=main,-heights,-split,-side,bis,result] [ask="Subtract F from K. How does the direction of the resulting vector explain the equality of lengths?"] [note="We get K−F = 2(2c+1)(c,−s)/U. The unit vector (c,−s) is the reflection of the direction BA in BC. The scalar is exactly AD. Thus FK = AD and even the two directions match after reflection."]
@view step_7 [layers=main,-heights,-split,side,-bis,result] [ask="Where did the strict inequality γ > β enter, besides keeping a denominator positive?"] [note="It places D on the specified extension of BA, on the side of C indicated by the construction. At equality the two lines BA and CK are parallel. This is why the difference of their directions entered the sine rule for BD."]
# The reflection of the incenter and two equal lengths
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=82
# Test 1, Day 2, Problem 4. English translation from Chinese.

B = (-3, 0)
C = (2, 0)
t = param(0.72, 0.985, 0.87)
s = t/2
U = homothety(C, B, sqrt(1-s*s)) [hidden]
V = homothety(rotate(C, B, 90), B, s) [hidden]
W = homothety(B, C, 1-t*t) [hidden]
X = homothety(rotate(B, C, -90), C, 2*t) [hidden]
A = intersect(line(B, translate(U, B, V)), line(C, translate(W, C, X)))
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
O = center(ω) [hidden]
I = incenter(A, B, C) [color=teal, label_angle=167]
K = reflect(I, line(B, C)) [color=teal, label_angle=205, label_dist=6]
ik = segment(I, K) [color=teal, dash=dashed]
ci = segment(C, I) [color=teal]
D = intersect(line(B, A), line(K, C)) [color=purple]
kd = segment(K, D)
ad = segment(A, D) [color=purple, width=2]
E = intersect(ω, parallel(B, line(C, I)), other(B))
F = intersect(parallel(A, line(B, C)), line(B, E)) [color=purple]
af = segment(A, F)
be = segment(B, E) [color=teal]
bf = segment(B, F) [color=teal]
ce = segment(C, E) [color=teal]
u = mark_segment(B, F) [color=teal]
v = mark_segment(C, E) [color=teal]
fk = segment(F, K) [color=purple, width=2, layers=result]

J = foot(F, B, C) [color=orange, label_angle=200, label_dist=7, layers=heights]
height_FJ = segment(F, J) [color=orange, layers=heights]
height_JB = segment(J, B) [color=orange, layers=heights]
height_AF = segment(A, F) [color=orange, layers=heights]
height_BF = segment(B, F) [color=orange, layers=heights]
r_FJB = mark_right(F, J, B) [color=teal, layers=heights]

angle_EBC = mark_angle(E, B, C) [color=orange, layers=split]
angle_BCI = mark_angle(B, C, I) [color=orange, layers=split]
angle_BCK = mark_angle(B, C, K) [color=orange, layers=split]

side_BD = segment(B, D) [color=orange, layers=side]
side_DC = segment(D, C) [color=orange, layers=side]
side_BA = segment(B, A) [color=orange, layers=side]

bis_BK = segment(B, K) [color=teal, layers=bis]
bis_CK = segment(C, K) [color=teal, layers=bis]
bis_BI = segment(B, I) [color=teal, layers=bis]
half_KBC = mark_angle(K, B, C) [color=teal, layers=bis]

A_1 = reflect(A, line(B, C)) [label="A′", color=orange, layers=result]
cmp_BA_1 = segment(B, A_1) [color=orange, layers=result]
cmp_FK = segment(F, K) [color=orange, layers=result]
cmp_AD = segment(A, D) [color=orange, layers=result]
