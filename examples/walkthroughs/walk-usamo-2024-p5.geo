@version 2
@writeup "## USAMO 2024 P5\n\nPoint $D$ is selected inside acute $\\triangle ABC$ so that $\\angle DAC = \\angle ACB$ and $\\angle BDC = 90^\\circ + \\angle BAC$. Point $E$ is chosen on ray $BD$ so that $AE = EC$. Let $M$ be the midpoint of $BC$.\n\nShow that line $AB$ is tangent to the circumcircle of triangle $BEM$.\n"
@title "USAMO 2024 P5 · Double the midpoint construction"
@layer double [visible=false]
@layer quad [visible=false]
@layer cross [visible=false]
@layer circle [visible=false]
@layer result [visible=false]
@view start [layers=main,-double,-quad,-cross,-circle,-result] [ask="Dilate about B by 2. M goes to C and E goes to F. How can the desired tangent at B be tested after this dilation?"] [note="The image of (BEM) is (BFC). The line AB remains fixed, so we want ∠BFC = ∠ABC modulo 180°. We will convert that angle using the two conditions at D."]
@view trapezoid [layers=main,double,-quad,-cross,-circle,-result] [ask="Reflect B across the perpendicular bisector of AC to get Q. Why are A,B,Q,C cyclic and BQ ∥ AC?"] [note="Reflection swaps A with C and B with Q. The circumcenter of ABC lies on the mirror, so Q is on the original circumcircle. Also BQ is perpendicular to the mirror. Q differs from B since ∠A > ∠C by interiority of D."]
@view join [layers=main,double,quad,-cross,-circle,-result] [ask="By cyclicity ∠QAC = ∠QBC = ∠ACB, so A,D,Q are collinear. Where is the line QF relative to AC?"] [note="Here ∠QBC = ∠ACB follows from the parallel using directed angles. The mirror passes through E and the midpoint of BQ. Doubling from B carries that mirror to QF, hence QF ⟂ AC. Q lies beyond D below BC, while F lies on ray BD. They are distinct, and F = D would make ∠DAC right."]
@view angle [layers=main,double,quad,cross,-circle,-result] [ask="Use QF ⟂ AC and the reflection sending AB to CQ. Compare ∠FQC and ∠FDC."] [note="The reflection sends AB to CQ and AC to CA. Thus the turn from CA to CQ is the negative of the turn from AC to AB, giving ∠FQC = ∠BAC−90° modulo 180° with A above BC and B on the left. Also ∠FDC = ∠BDC as a directed line angle, equal to 90°+∠BAC ≡ ∠BAC−90°. Hence D,Q,C,F are cyclic."]
@view chase [layers=main,double,quad,cross,circle,-result] [ask="Since D,Q,C,F are cyclic, follow ∠BFC first to Q and then back to B."] [note="The line BF contains D, so ∠BFC = ∠DFC = ∠DQC = ∠AQC. In the original circle ∠AQC = ∠ABC. Thus AB is tangent at B to (BFC) by the tangent–chord theorem."]
@view finish [layers=main,double,quad,-cross,circle,result] [ask="How does the tangent to (BFC) return to the smaller circle?"] [note="The inverse dilation fixes B and the entire line AB. It sends C to M and F to E, so AB touches (BEM) at B. The same dilation both removes the midpoint and converts the perpendicular bisector into the useful line QF."]
# A point on a ray equidistant from two vertices
# Source: https://web.evanchen.cc/exams/USAMO-2024-notes.pdf#page=2

A = (-3.5, 6.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
K = intersect(perp_bisector(B, C), rotate(line(B, C), B, -angle(B, A, C))) [hidden]
w = circle(K, B) [hidden]
D = intersect(rotate(line(A, C), A, -angle(A, C, B)), w, same_side(A, line(B, C)))
ad = segment(A, D) [color=gray]
cd = segment(C, D) [color=gray]
a = mark_angle(D, A, C) [color=teal]
b = mark_angle(A, C, B) [color=teal]
E = intersect(ray(B, D), perp_bisector(A, C))
be = segment(B, E)
ae = segment(A, E) [color=teal]
ec = segment(E, C) [color=teal]
M = midpoint(B, C)
u = circumcircle(B, E, M) [color=blue]

F = reflect(B, E) [color=orange, layers=double]
bf = segment(B, F) [color=orange, layers=double]
cf = segment(C, F) [color=orange, layers=double]

mirror = perp_bisector(A, C) [color=orange, dash=dashed, layers=quad]
Q = reflect(B, mirror) [color=blue, layers=quad]
abc1 = circumcircle(A, B, C) [color=gray, layers=quad]
bq = segment(B, Q) [color=blue, layers=quad]
qc = segment(Q, C) [color=blue, layers=quad]
aq = segment(A, Q) [color=blue, layers=quad]

qf = segment(Q, F) [color=teal, layers=cross]
df = segment(D, F) [color=teal, layers=cross]

second = circumcircle(D, Q, C) [color=purple, layers=circle]

big = circumcircle(B, F, C) [color=purple, layers=result]
ab = line(A, B) [color=teal, width=2, layers=result]
