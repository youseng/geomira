@version 2
@writeup "## IMO 2020 P1\n\nConsider the convex quadrilateral $ABCD$. The point $P$ is in the interior of $ABCD$. The following ratio equalities hold:\n\n$$\n\\begin{aligned}\n\\angle PAD : \\angle PBA : \\angle DPA &= 1 : 2 : 3 \\\\\n&= \\angle CBP : \\angle BAP : \\angle BPC.\n\\end{aligned}\n$$\n\nProve that the following three lines meet in a point: the internal bisectors of angles $\\angle ADP$ and $\\angle PCB$ and the perpendicular bisector of segment $AB$.\n"
@title "IMO 2020 P1 · Turning angle bisectors into chord bisectors"
@layer axes [visible=false]
@layer left [visible=false]
@layer leftAxis [visible=false]
@layer ring [visible=false]
@layer right [visible=false]
@layer center [visible=false]
@view step_1 [layers=main,-axes,-left,-leftAxis,-ring,-right,-center] [ask="Call ∠PAD = α. Split ∠DPA = 3α by drawing PX to AD with ∠XPA = α. Which two distances from X agree?"] [note="The new ray is strictly inside ∠DPA, so X is between A and D. Now ∠PAX = ∠XPA = α gives XA = XP. Constructing this isosceles triangle reserves 2α at P, the same angle that the problem gives us at B."]
@view step_2 [layers=main,-axes,left,-leftAxis,-ring,-right,-center] [ask="Since XA = XP, the exterior angle PXD is 2α. How does the remaining angle at P identify the bisector from D?"] [note="We have ∠DPX = 3α − α = 2α = ∠PXD. Thus DP = DX. In isosceles DPX the internal bisector at D is the perpendicular bisector of XP. It is also the given internal bisector of ADP since X is on AD. A circle through X and P would have its center on this line."]
@view step_3 [layers=main,-axes,left,leftAxis,-ring,-right,-center] [ask="The bisector at D bisects XP perpendicularly. What does ∠PXD = ∠PBA tell us about the circle through A, P and B?"] [note="Since XA and XD are opposite rays, ∠AXP = 180° − 2α = 180° − ∠PBA. The points X and B are on opposite sides of AP, so A,X,P,B are cyclic. The circumcenter of APB therefore lies on the bisector from D."]
@view step_4 [layers=main,-axes,left,leftAxis,ring,right,-center] [ask="X lies on (APB). Put β = ∠CBP. With Y on BC and ∠BPY = β, what are ∠PYC and ∠CPY?"] [note="The ray PY lies strictly inside angle BPC since ∠BPC = 3β. Triangle BPY has two base angles β. Its exterior angle PYC is 2β, while ∠CPY = 3β − β = 2β. Thus CP = CY, making the internal bisector at C the perpendicular bisector of PY."]
@view step_5 [layers=main,axes,left,-leftAxis,ring,right,-center] [ask="CP = CY. Show Y lies on the same circle as X. Where must the two internal bisectors meet?"] [note="We have ∠BYP = 180° − 2β = 180° − ∠BAP. As before, Y and A lie on opposite sides of BP, so Y belongs to (APB). The two bisectors are perpendicular bisectors of the distinct chords XP and YP of this circle. They meet at its center Q."]
@view step_6 [layers=main,axes,left,-leftAxis,ring,right,center] [ask="Q is the center of (APB). Why does the perpendicular bisector of AB pass through Q?"] [note="Both QA and QB are radii. Therefore Q is on the perpendicular bisector of AB as required. Each angle ratio was used twice, first for a pair of equal angles and then for cyclicity."]
# Bisectors in a quadrilateral

A = (-4, 0)
B = (4, 0)
P = (-3/4, 19/4)
α = angle(P, B, A) / 2
β = angle(B, A, P) / 2
D = intersect(rotate(ray(A, P), A, α), rotate(ray(P, A), P, -3 * α))
C = intersect(rotate(ray(B, P), B, -β), rotate(ray(P, B), P, 3 * β))
q = polygon(A, B, C, D)
ap = segment(A, P) [color=gray]
bp = segment(B, P) [color=gray]
cp = segment(C, P) [color=gray]
dp = segment(D, P) [color=gray]
d = bisector(A, D, P) [color=blue, layers=axes]
c = bisector(P, C, B) [color=teal, layers=axes]
m = perp_bisector(A, B) [color=purple, layers=center]

X = intersect(line(A, D), perp_bisector(P, A)) [color=blue, layers=left]
px = segment(P, X) [color=blue, layers=left]
xa = segment(X, A) [color=blue, layers=left]

axisD = bisector(A, D, P) [color=blue, layers=leftAxis]
m_DPX = mark_angle(D, P, X) [color=orange, layers=leftAxis]
m_PXD = mark_angle(P, X, D) [color=orange, layers=leftAxis]

w = circumcircle(A, P, B) [color=purple, layers=ring]

Y = intersect(line(B, C), perp_bisector(P, B)) [color=teal, layers=right]
py = segment(P, Y) [color=teal, layers=right]
yb = segment(Y, B) [color=teal, layers=right]

Q = intersect(c, d) [color=purple, layers=center]
c_QA = segment(Q, A) [color=purple, layers=center]
c_QB = segment(Q, B) [color=purple, layers=center]
c_QX = segment(Q, X) [color=orange, layers=center]
c_QP = segment(Q, P) [color=orange, layers=center]
c_QY = segment(Q, Y) [color=orange, layers=center]
