@version 2
@writeup "## ISL 2017 G4\n\nIn triangle $ABC$, let $\\omega$ be the excircle opposite $A$. Let $D$, $E$, and $F$ be the points where $\\omega$ is tangent to lines $BC$, $CA$, and $AB$, respectively. The circle $AEF$ intersects line $BC$ at $P$ and $Q$. Let $M$ be the midpoint of $AD$.\n\nProve that the circle $MPQ$ is tangent to $\\omega$.\n"
@title "ISL 2017 G4 · A chord midpoint and a dilation"
@layer mark [visible=false]
@layer radius [visible=false]
@layer diameter [visible=false]
@layer chord [visible=false]
@layer mid [visible=false]
@layer scale [visible=false]
@layer later [visible=false]
@view start [layers=main,-mark,-radius,-diameter,-chord,-mid,-scale,-later] [ask="Name the excenter J. Which two right angles identify a diameter of (AEF), and why is that useful for line AD?"] [note="Contact radii give ∠AEJ = ∠AFJ = 90°. Hence AJ is a diameter of (AEF). This lets us add a point on AD to that circle just by projecting J."]
@view projection [layers=main,mark,radius,diameter,chord,-mid,-scale,-later] [ask="Drop JN perpendicular to AD. Since N is on (AEF), what does N tell us about the second point T of AD on ω?"] [note="The projection of a center onto a chord bisects the chord, so N is the midpoint of DT. Since A lies on the opposite side of BC from the interior of ω, T is beyond D on ray AD. If AD passes through J then N = J, already an endpoint of the diameter."]
@view secants [layers=main,mark,-radius,diameter,chord,-mid,-scale,-later] [ask="N bisects DT and M bisects AD. Compare DP·DQ with DM·DT using the circle with diameter AJ."] [note="The secants of (AEF) through D give DP·DQ = DA·DN = (2DM)(DT/2) = DM·DT. D is between A and N, so it is between P and Q too. Since M and T straddle D, the converse power theorem gives P,Q,M,T cyclic."]
@view centers [layers=main,mark,-radius,-diameter,chord,mid,-scale,later] [ask="T lies on both circles. Let X be the midpoint of PQ. Why is MX parallel to DJ?"] [note="The center O of (AEF) is halfway between A and J. Its perpendicular projection onto BC is X. Project A,D,J onto BC. Both D and J project to D. Since orthogonal projection preserves midpoints, the midpoints M of AD and O of AJ project to the same X. Thus MX ∥ DJ."]
@view dilate [layers=main,mark,-radius,-diameter,chord,mid,scale,later] [ask="The center of (MPQ) lies on MX. Enlarge triangle TDJ about T until D reaches M. Where does J land?"] [note="Call its image K. Then K lies on TJ and MK ∥ DJ, so K lies on MX. From JD = JT we get KM = KT. Thus K is on the perpendicular bisectors of PQ and MT, making it the center of the new circle whenever AD is not perpendicular to BC. Its radius TK has the same direction as TJ, giving tangency at T."]
@view check [layers=main,mark,-radius,-diameter,chord,-mid,scale,later] [ask="If AD is perpendicular to BC, what happens to the dilation? How can we still locate the center?"] [note="In this case AD contains J and T, and the perpendicular bisector of PQ is AD itself. The perpendicular bisector of MT is parallel to BC, so these bisectors still meet uniquely. The triangle in the dilation has collapsed, but the midpoint of MT lies on AD. The two circles again have collinear centers with T."]
# Three excontacts and two circles

A = (-2, 4.6)
B = (-4, 0) [label_angle=210, label_dist=8]
C = (4, 0)
abc = polygon(A, B, C)
ω = excircle(A, B, C) [color=blue, label="ω", label_angle=285, label_dist=6]
J = center(ω) [layers=mark]
D = foot(J, B, C) [label_angle=85, label_dist=5]
E = foot(J, C, A) [label_angle=355, label_dist=6]
F = foot(J, A, B)
s_1 = segment(A, D) [color=gray]
s_2 = segment(A, E) [color=gray]
s_3 = segment(A, F) [color=gray]
u = circumcircle(A, E, F) [color=gray]
m = line(B, C) [color=gray]
P = intersect(m, u, along(-))
Q = intersect(m, u, other(P)) [label_angle=25, label_dist=9]
M = midpoint(A, D) [label_angle=50, label_dist=13]
v = circumcircle(M, P, Q) [color=teal, layers=later]

je = segment(J, E) [color=orange, layers=radius]
jf = segment(J, F) [color=orange, layers=radius]

aj = segment(A, J) [color=orange, dash=dashed, layers=diameter]

T = intersect(ω, line(A, D), other(D)) [color=purple, layers=chord]
N = foot(J, D, A) [layers=chord]
jn = segment(J, N) [color=purple, layers=chord]
dt = segment(D, T) [color=purple, layers=chord]

O = midpoint(A, J) [label_angle=218, label_dist=9, layers=mid]
X = midpoint(P, Q) [label_angle=155, label_dist=7, layers=mid]
mx = line(M, X) [color=orange, dash=dashed, layers=mid]

K = center(v) [color=teal, layers=scale]
tk = segment(T, K) [color=teal, width=2, layers=scale]
mk = segment(M, K) [color=teal, layers=scale]
jd = segment(J, D) [color=orange, layers=scale]
