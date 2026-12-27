@version 2
@writeup "## IMO 2012 P5\n\nLet $ABC$ be a triangle with $\\angle BCA = 90^\\circ$, and let $D$ be the foot of the altitude from $C$. Let $X$ be a point in the interior of the segment $CD$. Let $K$ be the point on the segment $AX$ such that $BK = BC$. Similarly, let $L$ be the point on the segment $BX$ such that $AL = AC$. Let $M$ be the point of intersection of $AL$ and $BK$.\n\nShow that $MK = ML$.\n"
@title "IMO 2012 P5 · Making two equal tangents appear"
@layer rings [visible=false]
@layer radiusA [visible=false]
@layer radiusB [visible=false]
@layer chords [visible=false]
@layer third [visible=false]
@layer final [visible=false]
@view step_1 [layers=main,-rings,-radiusA,-radiusB,-chords,-third,-final] [ask="For MK = ML, try to make the two segments tangents from M. What circles do BK = BC and AL = AC already give?"] [note="Draw the circles centered at B through C,K and at A through C,L. Their second intersection is the reflection T of C in AB. The altitude through C is the line CT, so X lies inside both circles and has the same power in them."]
@view step_2 [layers=main,rings,-radiusA,-radiusB,-chords,-third,-final] [ask="Let AX meet the circle centered at B again at U, and BX meet the one centered at A again at V. What products agree?"] [note="The points K and U are the ends of a chord through X, as are L and V. Since X is on the common chord CT, we have XK·XU = XC·XT = XL·XV. All these are products of ordinary lengths because X lies inside both circles."]
@view step_3 [layers=main,rings,-radiusA,-radiusB,chords,-third,-final] [ask="We have XK·XU = XL·XV. Which new circle does this equality produce?"] [note="The converse intersecting chords theorem puts K,U,L,V on a single circle. To make ML a tangent to this circle at L, use the line AL and compare AL² with the power of A along AKU."]
@view step_4 [layers=main,-rings,-radiusA,radiusB,chords,third,-final] [ask="The new circle has chord KU. Which tangent from A to the circle centered at B shows AK·AU = AL²?"] [note="Since AC ⟂ BC, AC is tangent at C to the circle centered at B. Thus AK·AU = AC². But AL = AC by construction. Consequently AL² equals the power of A in the new circle, so AL is tangent to it at L."]
@view step_5 [layers=main,-rings,radiusA,-radiusB,chords,third,-final] [ask="AL is tangent at L. What is the matching power computation from B?"] [note="Similarly BC is tangent to the circle centered at A. Hence BL·BV = BC² = BK². This gives BK tangent to the new circle at K. The two lines meet at M."]
@view step_6 [layers=main,-rings,-radiusA,-radiusB,-chords,third,final] [ask="What does the power of M in this third circle tell us? Which step needed the right angle at C?"] [note="Power at M equals both MK² and ML². Thus the tangent lengths are equal. The right angle made AC and BC tangent to the opposite circles, allowing each secant product to become a square. The altitude condition had a different role, putting X on their common chord."]
# Two chords and a point on an altitude

A = (-4, 0)
B = (4, 0)
# Slide C along the open semicircle and X inside CD.
C = on(arc(B, rotate(B, midpoint(A, B), 90), A), 108)
abc = polygon(A, B, C)
D = foot(C, A, B) [label_angle=295, label_dist=8]
s_1 = segment(C, D) [color=gray]
X = on(s_1, 1/3) [label_angle=15, label_dist=6]
s_2 = segment(A, X) [color=gray]
s_3 = segment(B, X) [color=gray]
cb = circle(B, C) [color=teal, layers=rings,radiusB]
ca = circle(A, C) [color=blue, layers=rings,radiusA]
K = intersect(segment(A, X), cb, near(A)) [label_angle=145, label_dist=11]
L = intersect(segment(B, X), circle(A, C), near(B)) [label_angle=31, label_dist=8]
M = intersect(line(A, L), line(B, K)) [label_angle=335, label_dist=6]
s_4 = segment(B, K) [color=teal]
s_5 = segment(B, C) [color=teal]
s_6 = segment(A, L) [color=blue]
s_7 = segment(A, C) [color=blue]
r = mark_right(C, D, A)
s = mark_right(A, C, B)

T = reflect(C, line(A, B)) [color=orange, layers=rings]
ct = segment(C, T) [color=orange, layers=rings]

U = intersect(line(A, X), cb, other(K)) [color=teal, layers=chords]
V = intersect(line(B, X), ca, other(L)) [color=blue, layers=chords]
au = segment(A, U) [color=teal, dash=dashed, layers=chords]
bv = segment(B, V) [color=blue, dash=dashed, layers=chords]

newRing = circumcircle(K, L, intersect(line(A, X), cb, other(K))) [color=orange, layers=third]

c_MK = segment(M, K) [color=orange, layers=final]
c_ML = segment(M, L) [color=orange, layers=final]
