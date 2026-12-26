@version 2
@writeup "## IGO 2019 Advanced P1\n\nCircles $\\omega_1$ and $\\omega_2$ intersect each other at points $A$ and $B$. Point $C$ lies on the tangent line from $A$ to $\\omega_1$ such that $\\angle ABC = 90^\\circ$. Arbitrary line $\\ell$ passes through $C$ and cuts $\\omega_2$ at points $P$ and $Q$. Lines $AP$ and $AQ$ cut $\\omega_1$ for the second time at points $X$ and $Z$ respectively. Let $Y$ be the foot of altitude from $A$ to $\\ell$. Prove that points $X, Y$ and $Z$ are collinear.\n"
@title "IGO 2019 Advanced P1 · Carry an angle through two small circles"
@layer centres [visible=false]
@layer first [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer second [visible=false]
@layer result [visible=false]
@view read [layers=main,-centres,-first,-left,-right,-second,-result] [ask="Which two right angles put four of the given points on a circle with diameter AC?"] [note="Both B and Y see AC at a right angle, so A,B,Y,C are cyclic. Use directed angles modulo 180° to keep the reasoning valid whichever way the secant crosses the circles."]
@view diameter [layers=main,-centres,first,-left,-right,-second,-result] [ask="Now ∠BYC = ∠BAC. The second angle involves the tangent at A. Which angle on the blue circle replaces it?"] [note="By the tangent–chord theorem ∠BAC = ∠BXA. Since Y,P,C are collinear and X,P,A are collinear, ∠BYP = ∠BXP. The purpose of the diameter circle was to move an angle from the tangent onto the secant."]
@view pair [layers=main,-centres,first,left,-right,-second,-result] [ask="Equal angles on BP put B,Y,P,X on a circle. If we exchange P and Q, which four points are cyclic?"] [note="The same argument with Z replacing X gives ∠BYQ = ∠BZQ. Thus B,Y,Q,Z lie on a second circle. We can now compare both candidate lines through Y against the reference YB."]
@view cross [layers=main,-centres,-first,left,right,-second,-result] [ask="Use the two new circles to rewrite ∠BYX and ∠BYZ as angles at P and Q. Which original circle links them?"] [note="The first gives ∠BYX = ∠BPX = ∠BPA. The second gives ∠BYZ = ∠BQZ = ∠BQA. Both angles subtend BA on the original circle through P,Q."]
@view bridge [layers=main,-centres,-first,-left,-right,second,-result] [ask="On ω₂, ∠BPA = ∠BQA. What does the resulting equality ∠BYX = ∠BYZ say about YX and YZ?"] [note="They are the same unoriented line, hence X,Y,Z are collinear. Coincidences in auxiliary constructions follow by moving the secant slightly and taking limits whenever the stated points exist."]
@view finish [layers=main,-centres,first,-left,-right,-second,result] [ask="The line through X and Z contains Y. Where did the fixed right angle at B enter, and where was tangency essential?"] [note="The right angle supplied the first circle and let us move from Y to A. Tangency changed the angle at A into the two angles at X and Z. Only at the last comparison did we need P and Q on the same circle as A and B."]
# A secant through a point on a tangent

A = (0, 3)
B = (0, -3)
# Show centres in Layers to adjust the circles. Slide P to turn the secant.
O_1 = on(perp_bisector(A, B), 2/5) [layers=centres]
O_2 = on(perp_bisector(A, B), -1/3) [layers=centres]
ω_1 = circle(O_1, A) [color=blue, label="ω_1", label_angle=255, label_dist=9]
ω_2 = circle(O_2, A) [color=teal, label="ω_2", label_angle=255, label_dist=17]
t = tangent(A, ω_1) [color=gray]
C = intersect(t, perp(B, line(A, B)))
ab = segment(A, B)
bc = segment(B, C)
r = mark_right(A, B, C)
P = on(ω_2, 135) [label_angle=285, label_dist=7]
l = line(C, P) [color=teal, label="ℓ", label_angle=300, label_dist=11]
Q = intersect(l, ω_2, other(P))
ap = line(A, P) [color=gray]
aq = line(A, Q) [color=gray]
X = intersect(ap, ω_1, other(A))
Z = intersect(aq, ω_1, other(A))
Y = foot(A, l)
ay = segment(A, Y)
s = mark_right(A, Y, C)

base = diameter_circle(A, C) [color=orange, layers=first]
by = segment(B, Y) [color=orange, layers=first]
ac = segment(A, C) [color=orange, layers=first]

u = circumcircle(B, Y, P) [color=purple, layers=left]
bp = segment(B, P) [color=purple, layers=left]
bx = segment(B, X) [color=purple, layers=left]

v = circumcircle(B, Y, Q) [color=orange, layers=right]
bq = segment(B, Q) [color=orange, layers=right]
bz = segment(B, Z) [color=orange, layers=right]

pa = segment(P, A) [color=purple, layers=second]
pb = segment(P, B) [color=purple, layers=second]
qa = segment(Q, A) [color=orange, layers=second]
qb = segment(Q, B) [color=orange, layers=second]
yb = segment(Y, B) [color=teal, layers=second]

xz = line(X, Z) [color=purple, layers=result]
claim on(B, base)
claim on(X, u)
claim on(Z, v)
claim collinear(X, Y, Z)
