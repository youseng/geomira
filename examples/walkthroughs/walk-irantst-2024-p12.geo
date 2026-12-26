@version 2
@writeup "## Iran TST 2024 P12\n\nIn the triangle $ABC$, the angle $\\angle A$ is obtuse. Points $E$ and $F$ are the feet of altitudes from $B$ and $C$, respectively. Tangents to the circumcircle of $ABC$ at $B$ and $C$ intersect the line $EF$ at points $K$ and $L$, respectively. Let $\\angle CLB=135^\\circ$. Point $R$ lies on the segment $BK$ such that $KR=KL$. Point $S$ lies on the line $BK$ such that $K$ is between $B$ and $S$ and $\\angle BLS=135^\\circ$. Prove that the circle with the diameter $RS$ is tangent to the circumcircle of $ABC$.\n"
@title "Iran TST 2024 P12 · Turn tangency into a product on BK"
@layer full_circle [visible=false]
@layer setup [visible=true]
@layer large [visible=false]
@layer normal [visible=false]
@layer chord [visible=false]
@layer lengths [visible=false]
@layer right [visible=false]
@layer center [visible=false]
@view start [layers=main,-full_circle,setup,-large,-normal,-chord,-lengths,-right,-center] [ask="Let O be the center of (ABC), N the midpoint of RS. What distance identity proves external tangency?"] [note="Write x = BR and y = BS, so 0 ≤ x < y. Since BN is tangent to (ABC), ON² = OB²+(x+y)²/4. External tangency means ON = OB+(y−x)/2. Squaring reduces the task to xy = OB(y−x). We will compute just x and y."]
@view scale [layers=main,-full_circle,setup,large,-normal,-chord,-lengths,-right,-center] [ask="Set B = (−1,0), C = (1,0) and O = (0,−t), with A above BC. How can ∠CLB = 135° locate L?"] [note="Obtuseness gives t > 0. Let m = 1+t². The tangent at C gives L = (1−tℓ,ℓ). The dot product of LC and LB is mℓ²−2tℓ and the absolute determinant is 2|ℓ|. For a 135° angle these are negatives. This forces ℓ > 0 and ℓ = 2(t−1)/m, in particular t > 1."]
@view feet [layers=main,-full_circle,setup,-large,normal,-chord,-lengths,-right,-center] [ask="Let V = A−O, using the midpoint M of BC as origin. Why is the equation of EF simply V·X = 1?"] [note="Write A = (a,h), so a²+h²+2th = 1. The projection E = C+u(A−C) has u = 2(1−a)/AC² = (1−a)/(1−a−th). As V·(A−C) = 1−a−th, we get V·E = 1. Replacing C by B gives V·F = 1 in exactly the same way. Thus V is a normal to EF."]
@view reflect [layers=main,-full_circle,setup,-large,normal,chord,-lengths,-right,-center] [ask="Both V and W = C−O have length √m and dot product 1 with L. How does this locate V and restrict t?"] [note="V and W are distinct. Their midpoint is the projection of M onto the line L·X = 1. Thus V = 2L/|L|²−W. Now |L|² = (t²−4t+5)/m. The height of A is 2ℓ/|L|²−2t = −2(t−2)(t²−2t−1)/(t²−4t+5). Positivity gives 2 < t < 1+√2."]
@view first [layers=main,-full_circle,setup,-large,-normal,-chord,lengths,-right,-center] [ask="Write K = B+k(t,1). Use V·K = 1 to find k. Subtract KL from BK to obtain BR."] [note="Substituting V yields k = Lₓ/(tLₓ+ℓ−t|L|²). The denominator equals mℓLₓ, and Lₓ > 0 in our range. Thus k = 1/(mℓ). Squaring K−L gives KL² = (t²−4t+5)²/(4(t−1)²m). Hence KL = √m(k−2/m), where k−2/m > 0. So x = BR = 2/√m."]
@view second [layers=main,-full_circle,setup,-large,-normal,-chord,-lengths,right,-center] [ask="The 135° angles allow LS along LC or perpendicular to it. Why does only the perpendicular work? Find BS."] [note="The tangents meet at (0,1/t), beyond L from C since ℓ < 1/t. The intersection is therefore on the ray opposite LC from L, which would give ∠BLS = 45°. Hence LS ⟂ LC. For S = B+s(t,1), the equation (S−L)·(−t,1) = 0 becomes 2t+s(1−t²)−mℓ = 0. Thus s = 2/(t²−1) and y = BS = 2√m/(t²−1)."]
@view finish [layers=main,-full_circle,-setup,large,-normal,-chord,-lengths,-right,center] [ask="Insert x = 2/√m, y = 2√m/(t²−1) and OB = √m into the product test. What guaranteed the external sign?"] [note="Both xy and √m(y−x) equal 4/(t²−1), since m = 1+t². Therefore ON equals the sum of the radii. The order B,R,K,S makes RN = (y−x)/2 positive, and the right triangle OBN fixes the positive distance between centers."]
# A diameter on a tangent of an obtuse triangle
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Exam 2, day 2, problem 6.

# 2024 Team Selection Test, p. 15.

# The figure follows the arc through B, A and C.
B = (-4, 0)
C = (4, 0)
M = midpoint(B, C) [color=teal, layers=normal]
t = param(-23/10, -41/20, -21/10)
Y = rotate(C, M, 90) [hidden]
O = homothety(Y, M, t) [color=blue, layers=large]
w = circle(O, B) [color=gray, layers=full_circle]
h = (t + 1) / 2 - 1 / (t + 1)
U = homothety(Y, M, h) [hidden]
A = intersect(line(C, U), w, other(C))
abc = polygon(A, B, C)
Q = on(segment(B, C), 1/2) [hidden]
G = intersect(ray(O, Q), w, near(Q)) [hidden]
g = trace(G, Q) [color=gray]
E = foot(B, line(A, C))
F = foot(C, line(A, B))
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
ae = segment(A, E)
af = segment(A, F)
ef = segment(E, F) [color=purple]
K = intersect(tangent(B, w), line(E, F)) [layers=setup]
L = intersect(tangent(C, w), line(E, F)) [label_angle=10, label_dist=17]
cl = segment(C, L) [color=teal]
bl = segment(B, L) [color=gray, dash=dashed]
R = homothety(B, K, dist(K, L) / dist(K, B)) [label_angle=170, label_dist=11]
V = rotate(B, L, -135) [hidden]
S = intersect(line(B, K), line(L, V))
bs = segment(B, S) [color=teal]
ls = segment(L, S) [color=gray, dash=dashed]
u = diameter_circle(R, S) [color=blue, layers=center]

ob = segment(O, B) [color=orange, layers=large]
oc = segment(O, C) [color=orange, layers=large]

V_1 = translate(A, O, M) [label="V", color=orange, layers=normal]
vm = segment(V_1, M) [color=orange, layers=normal]
ml = segment(M, L) [color=teal, layers=normal]

W = translate(C, O, M) [color=orange, layers=chord]
wv = segment(W, V_1) [color=blue, layers=chord]
wm = segment(W, M) [color=orange, layers=chord]

kl = segment(K, L) [color=orange, width=2, layers=lengths]
kr = segment(K, R) [color=orange, width=2, layers=lengths]

mr = mark_right(C, L, S) [color=orange, layers=right]
br = segment(B, R) [color=purple, width=2, layers=right]

N = midpoint(R, S) [color=orange, label_angle=270, label_dist=9, layers=center]
on1 = segment(O, N) [color=orange, layers=center]
