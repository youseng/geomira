@version 2
@writeup "## ISL 2020 G2\n\nLet $ABCD$ be a convex quadrilateral. Suppose that $P$ is a point in the interior of $ABCD$ such that $\\angle PAD:\\angle PBA:\\angle DPA$ $=1:2:3$ $=\\angle CBP:\\angle BAP:\\angle BPC$. The internal bisectors of angles $ADP$ and $PCB$ meet at a point $Q$ inside the triangle $ABP$.\n\nProve that $AQ=BQ$.\n"
@title "ISL 2020 G2 · Turning angle bisectors into chord bisectors"
@layer axes [visible=true]
@layer left [visible=false]
@layer leftAxis [visible=false]
@layer ring [visible=false]
@layer right [visible=false]
@layer center [visible=false]
@view step_1 [layers=main,axes,-left,-leftAxis,-ring,-right,-center] [ask="Call ∠PAD = α. Split ∠DPA = 3α by drawing PX to AD with ∠XPA = α. Which two distances from X agree?"] [note="The new ray is strictly inside ∠DPA, so X is between A and D. Now ∠PAX = ∠XPA = α gives XA = XP. Constructing this isosceles triangle reserves 2α at P, the same angle that the problem gives us at B."]
@view step_2 [layers=main,-axes,left,-leftAxis,-ring,-right,-center] [ask="Since XA = XP, the exterior angle PXD is 2α. How does the remaining angle at P identify the bisector from D?"] [note="We have ∠DPX = 3α − α = 2α = ∠PXD. Thus DP = DX. In isosceles DPX the internal bisector at D is the perpendicular bisector of XP. It is also the given internal bisector of ADP since X is on AD. A circle through X and P would have its center on this line."]
@view step_3 [layers=main,-axes,left,leftAxis,-ring,-right,-center] [ask="The bisector at D bisects XP perpendicularly. What does ∠PXD = ∠PBA tell us about the circle through A, P and B?"] [note="Since XA and XD are opposite rays, ∠AXP = 180° − 2α = 180° − ∠PBA. The points X and B are on opposite sides of AP, so A,X,P,B are cyclic. The circumcenter of APB therefore lies on the bisector from D."]
@view step_4 [layers=main,-axes,left,leftAxis,ring,right,-center] [ask="X lies on (APB). Put β = ∠CBP. With Y on BC and ∠BPY = β, what are ∠PYC and ∠CPY?"] [note="The ray PY lies strictly inside angle BPC since ∠BPC = 3β. Triangle BPY has two base angles β. Its exterior angle PYC is 2β, while ∠CPY = 3β − β = 2β. Thus CP = CY, making the internal bisector at C the perpendicular bisector of PY."]
@view step_5 [layers=main,axes,left,-leftAxis,ring,right,-center] [ask="CP = CY. Show Y lies on the same circle as X. Where must the two internal bisectors meet?"] [note="We have ∠BYP = 180° − 2β = 180° − ∠BAP. As before, Y and A lie on opposite sides of BP, so Y belongs to (APB). The two bisectors are perpendicular bisectors of the distinct chords XP and YP of this circle. They meet at its center Q."]
@view step_6 [layers=main,axes,left,-leftAxis,ring,right,center] [ask="Q is the center of (APB). Why is AQ = BQ? Did we use that Q was inside ABP?"] [note="QA and QB are radii, hence equal. The construction identifies Q as the circumcenter without using its given position inside triangle ABP. The same argument establishes concurrence with the perpendicular bisector of AB even when that position is left unspecified."]
# Two angle ratios inside a quadrilateral

A = (-4, 0)
B = (4, 0)
P = (-3/4, 19/4)
α = angle(P, B, A)/2
β = angle(B, A, P)/2
D = intersect(rotate(ray(A, P), A, α), rotate(ray(P, A), P, -3*α))
C = intersect(rotate(ray(B, P), B, -β), rotate(ray(P, B), P, 3*β))
q = polygon(A, B, C, D)
s_1 = segment(A, P) [color=gray]
s_2 = segment(B, P) [color=gray]
s_3 = segment(C, P) [color=gray]
s_4 = segment(D, P) [color=gray]
Q = intersect(bisector(A, D, P), bisector(P, C, B)) [layers=axes]
s_5 = segment(D, Q) [color=blue, layers=axes]
s_6 = segment(C, Q) [color=teal, layers=axes]
s_7 = segment(A, Q) [color=purple, layers=center]
s_8 = segment(B, Q) [color=purple, layers=center]

X = intersect(line(A, D), perp_bisector(P, A)) [color=blue, layers=left]
px = segment(P, X) [color=blue, layers=left]
xa = segment(X, A) [color=blue, layers=left]

axisD = line(D, Q) [color=blue, layers=leftAxis]
m_DPX = mark_angle(D, P, X) [color=orange, layers=leftAxis]
m_PXD = mark_angle(P, X, D) [color=orange, layers=leftAxis]

w = circumcircle(A, P, B) [color=purple, layers=ring]

Y = intersect(line(B, C), perp_bisector(P, B)) [color=teal, layers=right]
py = segment(P, Y) [color=teal, layers=right]
yb = segment(Y, B) [color=teal, layers=right]

m = perp_bisector(A, B) [color=purple, layers=center]
c_QX = segment(Q, X) [color=orange, layers=center]
c_QP = segment(Q, P) [color=orange, layers=center]
c_QY = segment(Q, Y) [color=orange, layers=center]
