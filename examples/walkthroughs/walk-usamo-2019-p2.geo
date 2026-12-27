@version 2
@writeup "## USAMO 2019 P2\n\nLet $ABCD$ be a cyclic quadrilateral satisfying $AD^2 + BC^2 = AB^2$. The diagonals of $ABCD$ intersect at $E$. Let $P$ be a point on side $\\overline{AB}$ satisfying $\\angle APD = \\angle BPC$. Show that line $PE$ bisects $\\overline{CD}$.\n"
@title "USAMO 2019 P2 · The squared sides determine the intercept"
@layer feet [visible=false]
@layer axis [visible=false]
@layer pairs [visible=false]
@layer pieces [visible=false]
@layer result [visible=false]
@view start [layers=main,-feet,-axis,-pairs,-pieces,-result] [ask="Take A = (0,0), B = (l,0), P = (p,0). Put D = (x,y), C = (u,v) with y,v > 0. How do the equal angles locate p?"] [note="Their cotangents are (p−x)/y and (u−p)/v. Thus p = (vx+yu)/(y+v). The positive heights let us use this relation even if one projection falls outside AB."]
@view circle [layers=main,feet,-axis,-pairs,-pieces,-result] [ask="With the center at (l/2,h), write the circle equation. How does AD²+BC² = l² constrain the projections?"] [note="The equation is X²+Y² = lX+2hY. Thus AD² = lx+2hy and BC² = l(l−u)+2hv. Adding gives l(u−x) = 2h(y+v)."]
@view weight [layers=main,feet,axis,-pairs,-pieces,-result] [ask="Substitute u−x into p = x+y(u−x)/(y+v). Which squared lengths give AP and PB?"] [note="We obtain lp = lx+2hy = AD². Hence l(l−p) = BC² and AP/PB = AD²/BC². This recasts the angle condition as a division ratio, suitable for the two diagonals."]
@view similar [layers=main,-feet,-axis,pairs,-pieces,-result] [ask="Use triangles AED and BEC to express AD/BC in terms of the diagonals through E."] [note="The vertical angles at E agree, and ∠EAD = ∠EBC subtend CD. Thus AD/BC = AE/BE. Intersecting chords give AE·EC = BE·ED, so the same ratio equals ED/EC."]
@view vectors [layers=main,-feet,-axis,pairs,pieces,-result] [ask="Set E as origin and use vectors C,D. Then A = −mC and B = −nD. Show AP/PB = m/n."] [note="Here m = AE/EC and n = BE/ED. So m/n = (AE/BE)(ED/EC) = AD²/BC², as required. The coefficients of the two vectors will therefore match when forming the position of P."]
@view finish [layers=main,-feet,-axis,-pairs,pieces,result] [ask="Internal division gives P = (nA+mB)/(m+n). Why must PE bisect CD?"] [note="Substitution yields P = −mn(C+D)/(m+n). The vector to the midpoint M is (C+D)/2. The two vectors are scalar multiples, so P,E,M are collinear."]
# A cyclic quadrilateral with a sum of two squared side lengths
# Use K on the diameter circle of AB and allow O to slide on its perpendicular bisector. Require nonzero chords, convex order and P interior.
# Source: https://web.evanchen.cc/exams/USAMO-2019-notes.pdf#page=2

A = (-4, 0)
B = (4, 0)
O = on(perp_bisector(A, B), 11/32) [color=blue, layers=axis]
w = circle(O, A) [color=gray]
K = on(diameter_circle(A, B), 103) [label="", color=gray]
C = intersect(w, circle(B, K), same_side(O, line(A, B)))
D = intersect(w, circle(A, K), same_side(O, line(A, B)))
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
E = intersect(ac, bd)
P = intersect(segment(A, B), line(C, reflect(D, line(A, B))))
pd = segment(P, D) [color=teal]
pc = segment(P, C) [color=teal]
a = mark_angle(A, P, D) [color=teal]
b = mark_angle(B, P, C) [color=teal]
pe = line(P, E) [color=purple, layers=result]
M = midpoint(C, D) [layers=result]

du = segment(D, foot(D, A, B)) [color=orange, dash=dashed, layers=feet]
cv = segment(C, foot(C, A, B)) [color=orange, dash=dashed, layers=feet]

axis1 = perp_bisector(A, B) [color=blue, layers=axis]
od = segment(O, D) [color=blue, layers=axis]
oc = segment(O, C) [color=blue, layers=axis]

tri1 = polygon(A, E, D) [color=orange, layers=pairs]
tri2 = polygon(B, E, C) [color=blue, layers=pairs]

ec = segment(E, C) [color=teal, width=2, layers=pieces]
ed = segment(E, D) [color=teal, width=2, layers=pieces]
