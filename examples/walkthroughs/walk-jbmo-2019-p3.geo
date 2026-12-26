@version 2
@writeup "## JBMO 2019 P3\n\nTriangle $ABC$ is such that $AB<AC$. The perpendicular bisector of side $BC$ intersects lines $AB$ and $AC$ at points $P$ and $Q$, respectively. Let $H$ be the orthocentre of triangle $ABC$, and let $M$ and $N$ be the midpoints of segments $BC$ and $PQ$, respectively. Prove that lines $HM$ and $AN$ meet on the circumcircle of $ABC$.\n"
@title "JBMO 2019 P3 · A reciprocal height on the perpendicular bisector"
@layer base [visible=false]
@layer altitudes [visible=false]
@layer foot [visible=false]
@layer ring [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-base,-altitudes,-foot,-ring,-goal] [ask="Use M as origin with B=(−1,0), C=(1,0), A=(u,v), v positive. What do the slopes of BA and CA tell us about P and Q?"] [note="The perpendicular bisector is the vertical axis. The heights where BA and CA reach it are v/(1+u) and v/(1−u), respectively. These are signed heights, so the calculation also works when the altitude foot lies outside BC. Existence of P and Q rules out u = ±1."]
@view step_2 [layers=main,base,-altitudes,-foot,-ring,-goal] [ask="The midpoint N has height v/(1−u²). Put H=(u,h). What does BH ⟂ AC give for h?"] [note="The dot product of (u+1,h) and (u−1,v) vanishes. Thus hv = 1−u², giving the reciprocal height N = (0,1/h). The side inequality gives u < 0. We can now write the line AN in a form that exposes H."]
@view step_3 [layers=main,-base,altitudes,-foot,-ring,-goal] [ask="Both A and N satisfy ux + hy = 1. Why is this the equation of AN, and what is its normal vector?"] [note="At A the left side is u² + hv = 1, and at N it is h/h = 1. Since u ≠ 0 the points differ. The normal vector (u,h) is precisely MH. Thus AN is perpendicular to HM."]
@view step_4 [layers=main,-base,altitudes,foot,-ring,-goal] [ask="Write X = AN ∩ HM. Since X lies on the line through the origin and H, what are its coordinates?"] [note="Set X = t(u,h). Substitution into ux + hy = 1 gives t = 1/(u² + h²). Let q = u² + h². Then X = (u/q,h/q), with squared distance 1/q from M."]
@view step_5 [layers=main,-base,-altitudes,-foot,ring,-goal] [ask="The circumcircle has equation x² + y² − 2ky = 1. Why does the reflection of H in BC give q + 2kh = 1?"] [note="The centre is (0,k) because the circle contains B,C. The reflected orthocentre (u,−h) is on this circle. Directly, substituting A gives 2k = (u² + v² − 1)/v = v − h. Hence q + 2kh = u² + vh = 1. This verification also covers a right angle at A."]
@view step_6 [layers=main,-base,-altitudes,foot,ring,goal] [ask="For X = (u/q,h/q) the circle equation has left side (1−2kh)/q. Why is that 1?"] [note="Since q + 2kh = 1, the numerator is q. Thus X lies on the circumcircle. The midpoint of the two intercepts gave the reciprocal 1/h, which turned the intersection into the simple rescaling H/q."]
# Two midpoints on the perpendicular bisector

A = (-2, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
l = perp_bisector(B, C) [color=gray]
P = intersect(l, line(A, B))
Q = intersect(l, line(A, C))
p = segment(A, P)
H = orthocenter(A, B, C)
M = midpoint(B, C)
N = midpoint(P, Q)
h = line(H, M) [color=teal]
a = line(A, N) [color=purple]
X = intersect(h, a) [color=orange, layers=foot]
Γ = circumcircle(A, B, C) [color=blue]

axis_MB = segment(M, B) [color=orange, layers=base]
axis_MC = segment(M, C) [color=orange, layers=base]
axis_MP = segment(M, P) [color=orange, layers=base]
axis_MQ = segment(M, Q) [color=orange, layers=base]

D = foot(A, B, C) [color=teal, layers=altitudes]
h_AD = segment(A, D) [color=teal, layers=altitudes]
h_BH = segment(B, H) [color=teal, layers=altitudes]
r_ADB = mark_right(A, D, B) [color=teal, layers=altitudes]

perp_MX = segment(M, X) [color=orange, layers=foot]
perp_NX = segment(N, X) [color=orange, layers=foot]
r_NXM = mark_right(N, X, M) [color=teal, layers=foot]

J = reflect(H, line(B, C)) [color=purple, layers=ring]
O = circumcenter(A, B, C) [color=blue, layers=ring]
ref_OJ = segment(O, J) [color=purple, layers=ring]
ref_OB = segment(O, B) [color=purple, layers=ring]
ref_HJ = segment(H, J) [color=purple, layers=ring]

end_OX = segment(O, X) [color=orange, layers=goal]
