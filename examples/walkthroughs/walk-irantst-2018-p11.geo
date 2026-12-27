@version 2
@writeup "## Iran TST 2018 P11\n\nLet $\\omega$ be the circumcircle of isosceles triangle $ABC$ where $AB=AC$. Points $P$ and $Q$ lie on $\\omega$ and $BC$ respectively such that $AP=AQ$. Lines $AP$ and $BC$ intersect at $R$. Prove that the tangents from $B$ and $C$ to the incircle of triangle $AQR$ (different from $BC$) are concurrent on $\\omega$.\n"
@title "Iran TST 2018 P11 · Reflect a triangle into the circumcircle"
@layer both [visible=false]
@layer center [visible=false]
@layer projection [visible=false]
@layer rays [visible=false]
@layer result [visible=false]
@view start [layers=main,-both,-center,-projection,-rays,-result] [ask="Let K be the second intersection of AQ with ω. Which product relates AP to AR and AK to AQ?"] [note="Let U be the antipode of A and M the midpoint of BC. Then AU ⟂ BC. Projecting AU onto AP gives AP, by the right angle APU. Also AR projects onto AU with length AM. Thus AP·AR = AU·AM. Similarly AK·AQ = AU·AM. The product remains valid for a diameter through M."]
@view reflect [layers=main,both,-center,-projection,-rays,-result] [ask="Given AP = AQ, we now have AR = AK. What does reflection across the internal bisector at A of triangle AQR do?"] [note="It swaps P with Q and R with K. The points P,R lie on the same ray from A, as do Q,K, because ω lies on the base side of its tangent at A. Thus triangle AQR reflects to APK. Its incircle is fixed under this reflection and is also the incircle of APK."]
@view euler [layers=main,both,center,-projection,-rays,-result] [ask="Denote the incircle center by I and its radius by r. What does Euler’s incenter formula in triangle APK say about OI?"] [note="Since APK has circumcircle ω of center O and radius R₀, we have OI² = R₀²−2R₀r. This compares the distance to I with the distances to B,C. Use the antipode U to turn the correction term into a projection."]
@view antipode [layers=main,-both,center,projection,-rays,-result] [ask="Expand UI²−UB² using O as origin. What is the dot product of the vectors BI and OU?"] [note="The vector OU points toward the base from A, while I is at height r above BC. Hence BI·OU = −rR₀. We obtain UI²−UB² = OI²−OB²−2 BI·OU = 0. By symmetry UB = UC, so U is the circumcenter of BIC."]
@view tangents [layers=main,-both,-center,projection,rays,-result] [ask="Since U is below BC and I above it, how large is ∠BIC? What do BI and CI bisect?"] [note="The arc BC away from A has midpoint U on ω. In isosceles BUC, ∠BUC = 180°−∠BAC, so ∠UBC = ∠BAC/2. In the circle centered at U through B,I,C, the minor central angle BUC has size 180°−∠BAC. Thus ∠BIC = 90°+∠BAC/2 since I is on the minor arc above BC. The contact foot D is inside BC because UI = UB and I is above the base. The other tangents are the reflections of BC in BI and CI."]
@view finish [layers=main,-both,-center,-projection,rays,result] [ask="The base angles double. Where do the two tangents meet and why does the resulting vertex lie on ω?"] [note="The base angles of BIC sum to 90°−∠BAC/2. Doubling gives a sum less than 180°, so the reflected rays meet at T above BC, with ∠BTC = ∠BAC. Since A,T lie on the same side of BC, T belongs to ω."]
# Tangents from the base of an isosceles triangle
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 2, problem 5.

# 2018 Team Selection Test, p. 15.

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 5/8)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=blue, label="ω"]
Q = on(segment(B, C), 3/8)
P = intersect(w, circle(A, Q), same_side(B, line(A, midpoint(B, C))))
R = intersect(line(A, P), line(B, C))
ar = segment(A, R)
br = segment(B, R)
aq = segment(A, Q)
I = incenter(A, Q, R) [color=teal]
D = foot(I, line(B, C)) [color=teal]
i = circle(I, D) [color=teal]
E = tangent_point(B, i, other(D)) [hidden]
F = tangent_point(C, i, other(D)) [hidden]
T = intersect(line(B, E), line(C, F)) [label="T", color=purple, layers=result]
bt = segment(B, T) [color=purple, layers=result]
ct = segment(C, T) [color=purple, layers=result]

K = intersect(line(A, Q), w, other(A)) [color=orange, layers=both]
ak = segment(A, K) [color=orange, layers=both]
pk = segment(P, K) [color=orange, layers=both]
ai = segment(A, I) [color=gray, dash=dashed, layers=both]

O = circumcenter(A, B, C) [color=orange, layers=center]
oi = segment(O, I) [color=orange, layers=center]
id = segment(I, D) [color=teal, layers=center]

U = reflect(A, circumcenter(A, B, C)) [color=purple, layers=projection]
ui = segment(U, I) [color=purple, layers=projection]
ub = segment(U, B) [color=purple, layers=projection]
uc = segment(U, C) [color=purple, layers=projection]
bic = circle(U, B) [color=purple, dash=dashed, layers=projection]

bi = segment(B, I) [color=orange, layers=rays]
ci = segment(C, I) [color=orange, layers=rays]
