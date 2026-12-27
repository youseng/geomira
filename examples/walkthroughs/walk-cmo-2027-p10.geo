@version 2
@writeup "## CMO 2027 P10\n\nLet $ABC$ be a triangle whose three side lengths are pairwise distinct. Let $(O)$ be the circumcircle of triangle $ABC$. Find the largest positive integer $m$ such that there exist $m$ distinct points $P$ in the plane satisfying both of the following conditions.\n\n(1) $P$ does not lie on $(O)$.\n\n(2) If lines $AP,BP,CP$ meet $(O)$ again at $A',B',C'$, respectively, then triangles $A'B'C'$ and $ABC$ have the same incircle.\n"
@title "CMO 2027 P10 · Count the centres of a chord involution"
@layer baseCase [visible=true]
@layer cords [visible=true]
@layer second [visible=true]
@layer side [visible=false]
@layer radius [visible=false]
@layer drop [visible=false]
@layer axis [visible=false]
@layer both [visible=false]
@layer outside [visible=false]
@layer ends [visible=false]
@layer special [visible=false]
@layer specialAxis [visible=false]
@layer alternate [visible=false]
@view act [layers=main,baseCase,cords,second,-side,-radius,-drop,-axis,-both,-outside,-ends,-special,-specialAxis,-alternate] [ask="Read “again” as a distinct second point. What if P belongs to a side, say BC?"] [note="Then B and C trade places. Two tangents from B to the incircle are already known, and likewise at C. Thus the other vertex has to be A. This would require PA tangent at A. Exclude those three side cases for now. Count the choices for a fixed triangle before asking what is guaranteed."]
@view swap [layers=main,baseCase,cords,-second,-side,-radius,-drop,-axis,-both,-outside,-ends,-special,-specialAxis,-alternate] [ask="The partner of X on the circumcircle is the other end of the chord through P. How can we compute it with one power?"] [note="Take O as origin, using lowercase vectors. Write R for the circumradius, r for the inradius, v = |p|²−R² ≠ 0. On the circle the map is x′ = p + v(x−p)/|x−p|² by signed power. Applying it twice returns x. Its fixed points are exactly the contacts of tangents from P."]
@view line [layers=main,baseCase,-cords,second,side,-radius,-drop,-axis,-both,-outside,-ends,-special,-specialAxis,-alternate] [ask="Work with a chord line. Put g(x) = p·x−R². What is |x−p|² for a point of the circle?"] [note="It is v−2g(x). Thus x′ = [vx−2g(x)p]/[v−2g(x)]. If L(x) = n·x−h then L(x′) = [vL(x)−2g(x)L(p)]/[v−2g(x)]. The map is its own inverse, so L = 0 is sent, at its chord endpoints, to L′ = L−2L(p)g/v = 0."]
@view test [layers=main,baseCase,-cords,-second,side,radius,-drop,-axis,-both,-outside,-ends,-special,-specialAxis,-alternate] [ask="Let i be the vector of I. How does a line equation L tell us if its distance from I equals r?"] [note="Set D(L) = L(i)²−r²|n|². This is zero on every side line. Since the transformed sides must touch the same circle, substitute L′ for L and subtract D(L). Notice the common factor L(p), nonzero by our first observation."]
@view linear [layers=main,baseCase,-cords,second,-side,radius,-drop,-axis,-both,-outside,-ends,-special,-specialAxis,-alternate] [ask="Put H(L) = L(i)g(i)−r²n·p. What remains when you cancel the common factor in D(L′)−D(L)?"] [note="Expansion gives −4L(p)[H(L)−L(p)D(g)/v]/v. Thus H(L) = L(p)D(g)/v for all three side equations. Both sides are linear in the coefficients of L. This turns three tests of tangency into a single identity."]
@view basis [layers=main,baseCase,-cords,-second,-side,-radius,drop,-axis,-both,-outside,-ends,-special,-specialAxis,-alternate] [ask="Why can you use that identity even for an affine function which is not a side equation?"] [note="The three side forms are independent. In a linear relation, evaluate at each vertex to isolate one coefficient. They span all affine functions. Take L = 1 to get g(i) = D(g)/v, then L(x) = n·x with arbitrary n. This yields g(i)(i−p) = r²p."]
@view axis [layers=main,baseCase,-cords,-second,-side,-radius,-drop,axis,-both,-outside,-ends,-special,-specialAxis,-alternate] [ask="What line must now contain P? Can we reverse the steps, and how do we know we get the incircle?"] [note="Since i ≠ 0 and g(i) cannot vanish, O,I,P are collinear. Conversely dot the vector identity with p to recover D(g) = vg(i), then expand to recover all three tangencies. The image vertices are distinct by involution. An excircle touches a side extension outside the circumdisk, whereas our circle is strictly inside it."]
@view roots [layers=main,baseCase,-cords,-second,-side,-radius,-drop,axis,both,-outside,-ends,-special,-specialAxis,-alternate] [ask="Write I at d > 0 on the oriented line OI, and P at t. What are the signs of the resulting polynomial at 0 and R?"] [note="The identity gives d t²−(d²+R²−r²)t + dR² = 0. At zero it is positive. At R it equals R[r²−(R−d)²] < 0. There is one root in (0,R) and one beyond R. The picture labels those candidates P and Q. Their product of oriented distances from O is R², so inverting P in the circumcircle gives Q. The first can never give a tangent."]
@view example [layers=main,baseCase,-cords,-second,-side,-radius,-drop,axis,both,outside,ends,-special,-specialAxis,-alternate] [ask="When could Q fail? Test the 3–4–5 triangle A = (0,0), B = (4,0), C = (0,3). Does a vertex tangent contain Q?"] [note="Only a fixed vertex can fail. Its two tangents to the incircle then force the other vertices to swap, so Q must also lie on the opposite side. Here OI has equation 2y = x+1. The vertex tangents meet opposite sides at (−36/7,48/7), (0,−16/3), (−9/4,0). None is on OI. Both roots work."]
@view exception [layers=main,-baseCase,-cords,-second,-side,-radius,-drop,-axis,-both,-outside,-ends,special,-specialAxis,-alternate] [ask="Try A = (0,0), B = (9,0), C = (10,4√14). What happens at the intersection S of BC and the tangent at A?"] [note="Use four units per grid interval. The sides are 9, 15 and 18. Calculation gives O = (9/2,117/(4√14)), I = (6,6√14/7), S = (26/3,−4√14/3). Check OA ⟂ AS and S on BC. In vectors from O, s = 25i/9. Check whether S is the exterior root."]
@view decide [layers=main,-baseCase,-cords,-second,-side,-radius,-drop,-axis,-both,-outside,-ends,special,specialAxis,-alternate] [ask="Use g(i) = s·i−R² and r = 6√14/7. Which count is guaranteed for every scalene triangle? Which is attainable?"] [note="Substitution gives g(i) = −225/14 = −25r²/16. Thus g(i)(i−s) = r²s. The exterior candidate is precisely the forbidden S. With distinct second intersections the answer guaranteed for every triangle is 1. The largest attainable for a chosen triangle is 2. The distinction matters here."]
@view convention [layers=main,-baseCase,-cords,-second,-side,-radius,-drop,-axis,-both,-outside,-ends,special,-specialAxis,alternate] [ask="What would change if a tangent were counted as a repeated intersection?"] [note="For each vertex, its tangent meets the opposite side at a finite point because the triangle is scalene. The three points are distinct. Each fixes that vertex and swaps the other two. The counts become 4 or 5, depending on whether the exterior root is among them. Keep this alternative convention separate from “again”."]
# Two triangles with the same incircle and circumcircle
# Source: https://nttuan.org/wp-content/uploads/2026/12/cmo2027.day3_.pdf
# 42nd CMO, held in November 2026. Official tie-break, Question 4 (Day 3). English translation of Nguyễn Trung Tuân’s Vietnamese version.

A = midpoint((-1, 0), (1, 0)) [label_angle=225, layers=baseCase]
B = translate(A, (0, 0), (4, 0)) [label_angle=340, layers=baseCase]
C = divide(A, rotate(B, A, 90), 3/4) [label_angle=135, layers=baseCase]
O = circumcenter(A, B, C) [label_angle=95, layers=baseCase]
ω = circumcircle(A, B, C) [color=blue, layers=baseCase]
abc = polygon(A, B, C) [layers=baseCase]
I = incenter(A, B, C) [label_angle=302, layers=baseCase]
u = incircle(A, B, C) [color=orange, layers=baseCase]
J = intersect(line(O, I), radical_axis(ω, u)) [hidden]
k = circle(J, sqrt(dist(J, O)*dist(J, O) - dist(O, A)*dist(O, A))) [hidden]
P = intersect(k, line(O, I), near(O)) [color=purple, label_angle=300, label_dist=10, layers=baseCase]

A' = intersect(line(A, P), ω, other(A)) [color=teal, layers=cords]
B' = intersect(line(B, P), ω, other(B)) [color=teal, layers=cords]
C' = intersect(line(C, P), ω, other(C)) [color=teal, layers=cords]
aa = segment(A, A') [color=purple, dash=dashed, layers=cords]
bb = segment(B, B') [color=purple, dash=dashed, layers=cords]
cc = segment(C, C') [color=purple, dash=dashed, layers=cords]

p = polygon(A', B', C') [color=teal, width=2, layers=second]

bc = segment(B, C) [color=blue, width=3, layers=side]
cb = segment(B', C') [color=teal, width=3, layers=side]

H = foot(I, B, C) [color=orange, layers=radius]
ih = segment(I, H) [color=orange, layers=radius]

f = foot(I, A, C) [label="", layers=drop]
e = foot(I, A, B) [label="", layers=drop]
ab = segment(A, B) [color=teal, layers=drop]
ac = segment(A, C) [color=purple, layers=drop]
fi = segment(f, I) [color=purple, layers=drop]
ei = segment(e, I) [color=teal, layers=drop]

g = line(O, I) [color=purple, layers=axis]

Q = apply(inversion(ω), P) [label_angle=290, label_dist=11, color=purple, layers=both]

qa = line(Q, A) [color=teal, dash=dashed, layers=outside]
qb = line(Q, B) [color=teal, dash=dashed, layers=outside]
qc = line(Q, C) [color=teal, dash=dashed, layers=outside]

X = intersect(line(Q, A), ω, other(A)) [label="", layers=ends]
Y = intersect(line(Q, B), ω, other(B)) [label="", layers=ends]
Z = intersect(line(Q, C), ω, other(C)) [label="", layers=ends]
inv = polygon(X, Y, Z) [color=teal, layers=ends]

A_2 = midpoint((-1, 0), (1, 0)) [label="A", label_angle=210, layers=special]
B_2 = divide(A, B, 9/16) [label="B", label_angle=330, layers=special]
C_2 = intersect(circle(A_2, 9/2), circle(B_2, 15/4), orient(+)) [label="C", label_angle=60, layers=special]
O_2 = circumcenter(A_2, B_2, C_2) [label="O", layers=special]
I_2 = incenter(A_2, B_2, C_2) [label="I", layers=special]
S = intersect(line(B_2, C_2), tangent(A_2, circumcircle(A_2, B_2, C_2))) [color=purple, layers=special]
sTri = polygon(A_2, B_2, C_2) [layers=special]
sBig = circumcircle(A_2, B_2, C_2) [color=blue, layers=special]
sSmall = incircle(A_2, B_2, C_2) [color=orange, layers=special]
sFix = segment(A_2, S) [color=purple, layers=special]
sTrade = segment(S, B_2) [color=purple, layers=special]

sAxis = line(I_2, O_2) [color=orange, layers=specialAxis]
sRad = segment(O_2, A_2) [color=blue, layers=specialAxis]

sOther = tangent(B_2, sBig) [color=teal, dash=dashed, layers=alternate]
sLast = tangent(C_2, sBig) [color=teal, dash=dashed, layers=alternate]

claim collinear(O_2, I_2, S)
claim perpendicular(O_2A_2, A_2S)

# Independent checks for both axial roots and for the exceptional exterior candidate.
claim on(Q, k)
claim I = incenter(A', B', C')
claim I = incenter(X, Y, Z)
claim tangent(line(A', B'), u)
claim tangent(line(B', C'), u)
claim tangent(line(C', A'), u)
claim tangent(line(X, Y), u)
claim tangent(line(Y, Z), u)
claim tangent(line(Z, X), u)
J_2 = intersect(sAxis, radical_axis(sBig, sSmall)) [hidden]
k2 = circle(J_2, sqrt(power(J_2, sBig))) [hidden]
P_2 = intersect(k2, sAxis, near(O_2)) [hidden]
Q_2 = apply(inversion(sBig), P_2) [hidden]
claim Q_2 = S
claim collinear(B_2, C_2, S)
claim on(Q_2, k2)
claim on(P_2, k2)
