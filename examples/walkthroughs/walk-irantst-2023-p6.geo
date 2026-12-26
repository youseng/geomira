@version 2
@writeup "## Iran TST 2023 P6\n\nTriangle $ABC$ is an acute-angled triangle with orthocenter $H$. Point $P$ is inside triangle $BHC$ such that $3\\angle HBC=\\angle HPC$ and $3\\angle HCB=\\angle HPB$. Denote by $X$ and $Y$, the reflection of $P$ with respect to $BH$ and $CH$, respectively. If $S$ is the circumcenter of triangle $AXY$, prove that $\\angle CAP=\\angle BAS$.\n"
@title "Iran TST 2023 P6 · Turn the triple angles into a similarity"
@layer unit [visible=false]
@layer inverse [visible=false]
@layer compare [visible=false]
@layer copies [visible=false]
@layer centers [visible=false]
@layer result [visible=false]
@layer originalcenter [visible=false]
@view start [layers=main,-originalcenter,-unit,-inverse,-compare,-copies,-centers,-result] [ask="Why use the circle through H,B,C? If H is the complex origin and its circle center T is 1, how can we write B and C?"] [note="Use a direct similarity to put H = 0, T = 1. Write B = 1+b and C = 1+c with |b| = |c| = 1. The two reflections will simplify because B divided by its conjugate is b, and similarly for C. We use complex letters for positions and directed angles modulo 180° until the last step."]
@view centers [layers=main,originalcenter,unit,-inverse,-compare,-copies,-centers,-result] [ask="Find A and the circumcenter O of ABC using the fact that A is the orthocenter of HBC."] [note="The orthocenter vector is the sum of vertices minus twice the circumcenter, by the equal-radius dot products. Thus A = a = B+C−2T = b+c and O = (A+B+C)/2 = 1+a. In particular a ≠ 0. Also a ≠ 1 since otherwise A,B,C all have positive real part, excluding H from the interior."]
@view candidate [layers=main,-originalcenter,unit,inverse,-compare,-copies,-centers,-result] [ask="Inverting A in (HBC) gives p = 1+1/conj(a−1). Can this point reproduce the triple angle at B?"] [note="Since conj(a) = a/(bc), we have p = a/(a−bc), with nonzero denominator. Calculate (C−p)/(−p) = c²(b−1)/a, while (C−B)/(−B) = (b−c)/(1+b). Their arguments encode ∠HpC and ∠HBC respectively."]
@view angles [layers=main,-originalcenter,-unit,inverse,compare,-copies,-centers,-result] [ask="Put b = exp(iu), c = exp(iv). Compare the two arguments modulo 180°. Why can we then identify p with P?"] [note="The arguments of b−1, b−c, 1+b and a are u/2+90°, (u+v)/2+90°, u/2 and (u+v)/2. The two ratios therefore have arguments 3v/2+90° and v/2+90°, triple modulo 180°. Interchange b,c for the other angle. P lies inside HBC, so the ordinary angle conditions have matching orientations at P and B or C. Both p and P lie on (HPC) and (HPB), which are distinct as P is interior. Neither is H, so p = P."]
@view reflect [layers=main,-originalcenter,-unit,-inverse,compare,copies,-centers,-result] [ask="Reflect p in HB and HC. Use conj(p) = a/(a−1) to factor X−A and Y−A. Which triangles are directly similar?"] [note="Reflection in HB sends p to b conj(p) and that in HC to c conj(p). Thus X−A = k(1−c) = k(B−A), Y−A = k(1−b) = k(C−A), with k = a/(a−1). The same similarity about A takes triangle ABC to AXY."]
@view centermap [layers=main,originalcenter,-unit,-inverse,-compare,copies,centers,-result] [ask="The similarity sends O to S. Since O−A = 1, what is S−A? Factor P−A using (1−b)(1−c)."] [note="We get S−A = k. Also P−A = a(1−a+bc)/(a−bc) = conj(k)(1−b)(1−c). Consequently (S−A)(P−A)/((B−A)(C−A)) = k conj(k) = |k|²."]
@view ordinary [layers=main,originalcenter,-unit,-inverse,-compare,-copies,centers,result] [ask="Why does a positive real product quotient give equality of the ordinary angles, even without a ray-order assumption?"] [note="The arguments of (S−A)/(B−A) and (P−A)/(C−A) sum to zero modulo 360°. Their rotations have opposite signs and the same ordinary angle. Thus ∠BAS = ∠CAP. A merely real quotient could instead have given supplementary angles."]
# Reflections in two altitudes
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Exam 1, problem 6.

# 2023 Team Selection Test, p. 14.

B = (-4, 0)
C = (4, 0)
A = (-2.75, 5)
abc = polygon(A, B, C)

H = orthocenter(A, B, C)
bh = segment(B, H)
ch = segment(C, H)
T = rotate(C, H, 3 * angle(H, B, C) - 90) [hidden]
R = rotate(B, H, 90 - 3 * angle(H, C, B)) [hidden]
U = intersect(perp_bisector(H, C), line(H, T)) [hidden]
V = intersect(perp_bisector(H, B), line(H, R)) [hidden]
P = intersect(circle(U, H), circle(V, H), other(H)) [label_angle=335, label_dist=5]
ph = segment(P, H) [color=gray]
pb = segment(P, B) [color=blue]
pc = segment(P, C) [color=teal]
X = reflect(P, line(B, H))
Y = reflect(P, line(C, H)) [label_angle=105, label_dist=6]
px = segment(P, X) [color=blue, dash=dashed]
py = segment(P, Y) [color=teal, dash=dashed]
S = circumcenter(A, X, Y) [layers=centers]
s = circle(S, A) [color=purple, layers=centers]
ap = segment(A, P) [color=teal]
as = segment(A, S) [color=blue, layers=result]

J = circumcenter(H, B, C) [label="T", color=orange, layers=unit]
u1 = circle(J, H) [color=orange, layers=unit]
jb = segment(J, B) [color=orange, layers=unit]
jc = segment(J, C) [color=orange, layers=unit]

ja = segment(J, A) [color=orange, width=2, layers=inverse]
jh = segment(J, H) [color=orange, layers=inverse]

hb1 = segment(H, B) [color=blue, width=2, layers=compare]
hc1 = segment(H, C) [color=teal, width=2, layers=compare]

axy = polygon(A, X, Y) [color=orange, layers=copies]
ax1 = segment(A, X) [color=blue, layers=copies]
ay1 = segment(A, Y) [color=teal, layers=copies]

O = circumcenter(A, B, C) [color=orange, layers=originalcenter]
o1 = circle(O, A) [color=orange, dash=dashed, layers=centers]
ao = segment(A, O) [color=orange, layers=originalcenter]
