@version 2
@writeup "## RMM 2026 P5\n\nLet $ABC$ be a triangle with $AB < AC$, let $O$ be its circumcentre and let $XYZT$ be a parallelogram inside triangle $ABC$ such that\n\n$$\\angle AXB = \\angle AZC, \\angle AZB = \\angle AXC,$$\n\n$$\\angle AYB = \\angle ATC, \\angle ATB = \\angle AYC.$$\n\nProve that the diagonals $XZ$ and $YT$ of the parallelogram intersect on the circumcircle of $BOC$.\n"
@title "RMM 2026 P5 · Read a common midpoint from two chords"
@layer both [visible=true]
@layer first [visible=false]
@layer rays [visible=false]
@layer tangent [visible=false]
@layer coordinate [visible=false]
@layer right [visible=false]
@layer second [visible=false]
@layer special [visible=false]
@layer goal [visible=false]
@view read [layers=main,both,-first,-rays,-tangent,-coordinate,-right,-second,-special,-goal] [ask="Let M be the common midpoint. Add the angles around X and around Z. What is left after the equal angles cancel?"] [note="Because X and Z are inside ABC, the three angles between consecutive rays to the vertices sum to 360° at each. The swapped pairs give ∠BXC=∠BZC. The points are on the same side of BC, so B,C,X,Z lie on a circle. The same applies to Y,T."]
@view angle [layers=main,-both,first,rays,-tangent,-coordinate,-right,-second,-special,-goal] [ask="Write a for the parallel to BC through A. Split the directed angle from a to AX at BX. Where can you move each piece?"] [note="Use directed line angles modulo 180°. Cyclicity gives (BC,BX)=(ZC,ZX). Also (XB,XA)=(ZA,ZC) by the given equality because rays to A,B,C have the same cyclic order at X and Z. Adding yields (a,AX)=(ZA,ZX)."]
@view tangent [layers=main,-both,first,-rays,tangent,-coordinate,-right,-second,-special,-goal] [ask="So a is tangent to (AXZ) at A. Why must XZ meet a at a finite point E? Where will the power of E help?"] [note="Collinearity of A,X,Z would force AX parallel to a, impossible. If XZ were parallel to a, its perpendicular bisector would contain A by tangency, and also equal that of BC since both are parallel chords of the first circle. This contradicts AB<AC. Thus EA²=EX·EZ is the power of E in the first circle."]
@view power [layers=main,-both,first,-rays,-tangent,coordinate,-right,-second,-special,-goal] [ask="Put A=(p,0), B=(−1,−q), C=(1,−q), q>0. For centre G=(0,g) and E=(e,0), expand EA² = EG²−GB². What cancels?"] [note="We have (e−p)²=e²+g²−1−(q+g)². With s=p²+q² this gives 2pe=s+1+2qg. Crucially p≠0 since AB<AC. The centre height determines E uniquely."]
@view chord [layers=main,-both,first,-rays,-tangent,coordinate,right,-second,-special,-goal] [ask="M=(x,y) bisects XZ. Why does x²+y²=ex+gy hold, and why must the second diagonal use a different g?"] [note="The chord condition gives (M−G)·(M−E)=0, also true when M=G. If the centre heights agreed, both diagonals would pass through the same E and M. They are distinct lines and M lies strictly below a, so this cannot happen."]
@view subtract [layers=main,both,-first,-rays,-tangent,-coordinate,-right,second,-special,-goal] [ask="Substitute 2pe=s+1+2qg. The same linear equation in g works for two heights. What is its coefficient of g?"] [note="We have x²+y²=(s+1)x/(2p)+g(qx/p+y). Therefore qx/p+y=0, and M=t(p,−q). Substitution gives t²s=t(s+1)/2. Since M is inside the triangle, 0<t<1, so t=(s+1)/(2s) and s>1."]
@view special [layers=main,-both,-first,-rays,-tangent,-coordinate,-right,-second,special,-goal] [ask="The identity holds for every height. For G=O, why is E=A? What does the diameter circle of AO tell us?"] [note="A has zero power in (ABC), so E=A by uniqueness. Thus (M−O)·(M−A)=0. Write o=(s−1)/(2q), the height of O above BC from OA=OB. The line AM meets the vertical axis at S of height q−qt/(1−t)=−1/o above BC, using signed heights."]
@view finish [layers=main,-both,-first,-rays,-tangent,-coordinate,-right,-second,-special,goal] [ask="Relative to BC the heights of O and S are o and −1/o. Why are B,C and M all on the circle of diameter OS?"] [note="At B the dot product of BO and BS is 1+o(−1/o)=0, and likewise at C. At M the dot product vanishes because A,M,S are collinear and M lies on the diameter circle of AO. The midpoint is forced by ABC alone, regardless of which two valid chords we started with."]
# Two pairs of equal viewing angles in a parallelogram

A = (-5.7, 8.7)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
g = inversion(A, 1)
B' = apply(g, B) [hidden]
C' = apply(g, C) [hidden]
M = apply(g, translate(B', A, C')) [color=purple]
K = foot(M, parallel(A, line(B, C))) [hidden]
U = homothety(K, A, dist(A, M) / dist(A, K)) [hidden]
V = reflect(U, line(A, M)) [hidden]

# The two ratios set the half lengths of the diagonals relative to AM.
u = 9/20
v = 23/100
S_1 = translate(V, A, homothety(U, A, u * u)) [hidden]
S_2 = translate(V, A, homothety(U, A, v * v)) [hidden]
X = translate(M, A, homothety(S_1, A, u * dist(A, M) / dist(A, S_1))) [color=teal, label_angle=180]
Y = translate(M, A, homothety(S_2, A, v * dist(A, M) / dist(A, S_2))) [color=blue, layers=both]
Z = reflect(X, M) [color=teal]
T = reflect(Y, M) [color=blue, layers=both]
q = polygon(X, Y, Z, T) [color=purple, layers=both]
s_1 = segment(X, Z) [color=teal, dash=dashed]
s_2 = segment(Y, T) [color=blue, dash=dashed, layers=both]
ω = circumcircle(B, O, C) [color=gray, layers=goal]

gamma = circumcircle(B, C, X) [color=teal, layers=first]
a = parallel(A, line(B, C)) [color=gray, dash=dashed, layers=first]
claim on(Z, gamma)

ax = segment(A, X) [color=orange, layers=rays]
bx = segment(B, X) [color=teal, layers=rays]
az = segment(A, Z) [color=orange, layers=rays]
cz = segment(C, Z) [color=teal, layers=rays]

delta = circumcircle(A, X, Z) [color=orange, layers=tangent]
h = line(X, Z) [color=teal, layers=tangent]
claim tangent(a, delta)

G = center(gamma) [color=teal, layers=coordinate]
E = intersect(h, a) [color=orange, layers=coordinate]
ae = segment(A, E) [color=orange, layers=coordinate]
ge = segment(G, E) [color=gray, dash=dashed, layers=coordinate]
eh = segment(E, Z) [color=teal, layers=coordinate]
m = perp_bisector(B, C) [color=gray, dash=dashed, layers=coordinate]

gm = segment(G, M) [color=teal, layers=right]
mark = mark_right(G, M, E) [layers=right]
diam = diameter_circle(G, E) [color=purple, layers=right]
claim on(M, diam)

gamma2 = circumcircle(B, C, Y) [color=blue, layers=second]
G' = center(gamma2) [color=blue, layers=second]
E' = intersect(line(Y, T), a) [color=orange, layers=second]
diam2 = diameter_circle(G', E') [color=purple, layers=second]
h2 = line(T, Y) [color=blue, layers=second]
a2 = parallel(A, line(B, C)) [color=gray, dash=dashed, layers=second]
claim on(T, gamma2)
claim on(M, diam2)

obj = circumcircle(A, B, C) [color=orange, layers=special]
dd = diameter_circle(A, O) [color=teal, layers=special]
mo = segment(M, O) [color=purple, layers=special]
am = segment(A, M) [color=purple, layers=special]
claim on(M, dd)

S = intersect(line(A, M), m) [color=orange, layers=goal]
os = segment(O, S) [color=orange, layers=goal]
as0 = segment(A, S) [color=teal, layers=goal]
om = segment(O, M) [color=teal, layers=goal]
ms = mark_right(O, M, S) [layers=goal]
claim on(M, ω)
claim on(S, ω)
