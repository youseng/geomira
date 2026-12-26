@version 2
@writeup "## JOM 2023 P3\n\nGiven an acute triangle $ABC$ with $AB<AC$, let $D$ be the foot of altitude from $A$ to $BC$ and let $M\\neq D$ be a point on segment $BC$. $J$ and $K$ lie on $AC$ and $AB$ respectively such that $K,J,M$ lies on a common line perpendicular to $BC$. Let the circumcircles of $\\triangle ABJ$ and $\\triangle ACK$ intersect at $O$. Prove that $J,O,M$ are collinear if and only if $M$ is the midpoint of $BC$.\n"
@title "JOM 2023 P3 · Reflect the lines to the two base vertices"
@layer centred [visible=false]
@layer offset [visible=true]
@layer one [visible=false]
@layer two [visible=false]
@layer equal [visible=false]
@layer axis [visible=false]
@view compare [layers=main,-centred,offset,-one,-two,-equal,-axis] [ask="Here M is off centre. Which two points on the purple line come from extending sides, and where is O in this example?"] [note="The purple perpendicular meets AC at J and the line AB beyond A at K. Here O sits away from that perpendicular. The proposed equivalence concerns precisely when O lands on it. Try assuming this alignment first."]
@view start [layers=main,centred,-offset,-one,-two,-equal,-axis] [ask="Suppose first that O lies on JK. Which angle at O on the blue circle can be read directly at A?"] [note="Use directed line angles modulo 180°. Write ℓ for JK, the perpendicular to BC at M. Chord BJ on the first circle gives ∠BOJ=∠BAJ=∠BAC. The turn from OB to ℓ is therefore known."]
@view second [layers=main,centred,-offset,one,-two,-equal,-axis] [ask="The turn from OB to JK is ∠BAC. What does the second circle say about the turn from OC to JK?"] [note="Chord CK gives ∠COK=∠CAK=∠CAB. Thus the two directed turns are negatives of one another. Both are measured to the same line ℓ even if J and K lie on different rays from O."]
@view reflect [layers=main,centred,-offset,one,two,-equal,-axis] [ask="If the turns to JK are opposite, what does reflection in JK do to OB and to the base BC?"] [note="Reflection fixes O and interchanges the two lines OB and OC. It preserves BC because BC is perpendicular to the mirror. Hence it sends their intersections B and C to each other. Thus M is the midpoint."]
@view reverse [layers=main,centred,-offset,one,two,equal,-axis] [ask="Now suppose M is the midpoint. Choose T on JK so that the turn from TB to JK equals ∠BAC. Why is T unique?"] [note="This fixes a single line through B, transverse to JK since ∠BAC is nonzero. Its intersection T with JK is unique. The angle is acute, so T≠M. Reflection sends B to C and fixes T, giving ∠(TC,JK)=∠CAB."]
@view membership [layers=main,centred,-offset,one,two,equal,axis] [ask="At T the two turns are ∠BAC and ∠CAB. How can the converse of the inscribed angle theorem identify T?"] [note="The equations give ∠BTJ=∠BAJ and ∠CTK=∠CAK. Thus T is on both circles. It cannot be J, since TC would then be AC and the second turn would force JK ∥ AB. Likewise T=K would force JK ∥ AC. Also A is off JK because M≠D. Consequently T is O."]
@view check [layers=main,centred,-offset,one,two,-equal,axis] [ask="Which coincidences are excluded when this construction uses distinct points? Why does M=D cause trouble?"] [note="At M=D both J and K become A and the circles are undefined. With M interior and M≠D they are distinct from A. The ordinary distinct-point interpretation also excludes the endpoints. If one admits M=B or C, O=M at that endpoint and the collinearity degenerates, so the converse would need the interior condition."]
# A variable perpendicular and two circumcircles
# Source: https://artofproblemsolving.com/community/c6h3018296p27124338
# The first view has BM=5BC/8. The remaining views use the midpoint. The line AB extends beyond A to K.

A = (-1.75, 5.75) [label_angle=125, label_dist=10]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = foot(A, B, C)
ad = segment(A, D) [color=gray, dash=dashed]
d = mark_right(A, D, B) [color=gray]
M = midpoint(B, C) [label_angle=270, label_dist=8, layers=centred]
l = perp(M, line(B, C)) [hidden]
J = intersect(l, line(A, C)) [layers=centred]
K = intersect(l, line(A, B)) [layers=centred]
ak = segment(A, K) [color=gray, layers=centred]
km = segment(K, M) [color=purple, layers=centred]
m = mark_right(K, M, C) [color=purple, layers=centred]
u = circumcircle(A, B, J) [color=blue, layers=centred]
v = circumcircle(A, C, K) [color=teal, layers=centred]
O = intersect(u, v, other(A)) [layers=centred]

M1 = divide(B, C, 5/8) [label="M", label_angle=260, label_dist=10, layers=offset]
J1 = intersect(perp(M1, line(B, C)), line(A, C)) [label="J", layers=offset]
K1 = intersect(perp(M1, line(B, C)), line(A, B)) [label="K", layers=offset]
ak1 = segment(A, K1) [color=gray, layers=offset]
km1 = segment(K1, M1) [color=purple, layers=offset]
m1 = mark_right(K1, M1, C) [color=purple, layers=offset]
u1 = circumcircle(A, B, J1) [color=blue, layers=offset]
v1 = circumcircle(A, C, K1) [color=teal, layers=offset]
O1 = intersect(u1, v1, other(A)) [label="O", layers=offset]

bo = segment(B, O) [color=blue, layers=one]
a1 = mark_angle(B, A, C) [color=orange, layers=one]
a2 = mark_angle(B, O, J) [color=blue, layers=one]

co = segment(C, O) [color=teal, layers=two]
a3 = mark_angle(C, O, K) [color=teal, layers=two]

b1 = mark_segment(B, M) [color=orange, layers=equal]
b2 = mark_segment(M, C) [color=orange, layers=equal]

mirror = line(J, K) [color=purple, dash=dashed, layers=axis]
