@version 2
@writeup "## USA TST 2026 P5\n\nLet $ABC$ be an acute scalene triangle with circumcircle $\\Gamma$, and let $M$ the midpoint of $BC$. Let $\\omega$ be the circumcircle of triangle formed by $BC$ and the two common external tangents of the circumcircles $ABM$ and $ACM$. Prove that the internal bisector of $\\angle BAC$ and the perpendicular bisector of $AM$ intersect on the radical axis of $\\omega$ and $\\Gamma$.\n"
@title "USA TST 2026 P5 · A second midpoint and two secants"
@layer names [visible=false]
@layer contacts [visible=false]
@layer mid [visible=false]
@layer pair [visible=false]
@layer ring [visible=false]
@layer final [visible=false]
@view step_1 [layers=main,-names,-contacts,-mid,-pair,-ring,-final] [ask="Name the tangent intersection T and their cuts on BC Y,Z. Which two pairs of points would compare powers at the required K?"] [note="Let U,V be the centres of ABM,ACM. Both lie on the perpendicular bisector g of AM. Tangency puts T on g as the external centre of similarity. Let W be the second cut of g with ω, and N the second cut of the A-bisector with Γ. With K the intersection of these lines, our target is KA·KN = KT·KW in directed lengths. Seek a circle through A,N,T,W."]
@view step_2 [layers=main,names,-contacts,-mid,-pair,-ring,-final] [ask="M bisects BC. Could it also bisect YZ? Let the contacts on TY have coordinates −d,d and let Y have coordinate x."] [note="Use signed coordinates on BC with M at 0, B at −1 and C at 1. Write y for the coordinate of Y there. Tangent powers give (x+d)² = y(y+1) and (x−d)² = y(y−1). The contacts are distinct because the circles cross. The half-separation d is the same for the other tangent by reflection in g."]
@view step_3 [layers=main,names,contacts,-mid,-pair,-ring,-final] [ask="Adding and subtracting gives x² + d² = y² and 2dx = y. What follows when we repeat this for Z?"] [note="Elimination gives y²(1 − 1/(4d²)) = d². Thus Y and Z have the same squared coordinate. They differ, so M bisects YZ. Since g bisects the tangent directions at T, its other cut W with ω bisects an arc YZ. Hence W and N lie on the perpendicular bisector of BC. Also T is off that line since its projection on BC lies outside the projections of U,V, the midpoints of BM,CM. This ensures W differs from T."]
@view step_4 [layers=main,names,-contacts,mid,-pair,-ring,-final] [ask="We have ∠TWN = (AM,BC) modulo 180°. For ∠TAN, why is there a rotation and scaling about A taking B,C to U,V?"] [note="The sine rule gives AU/AB = 1/(2 sin ∠AMB) and AV/AC = 1/(2 sin ∠AMC), equal since these angles are supplementary. The turns (AB,AU) and (AC,AV) agree modulo 180° by the tangent–chord theorem at A in the two circles and MB,MC collinear. Both turns are acute in magnitude since U,V project onto the midpoints of AB,AC respectively, so they agree as rotations."]
@view step_5 [layers=main,names,-contacts,-mid,pair,-ring,-final] [ask="The map takes BC to g. Where does it send the intersection D of the external bisector at A with BC?"] [note="The external bisector theorem gives DB/DC = AB/AC. Also TU/TV = AU/AV = AB/AC by common tangency. The radii differ since AB ≠ AC. These ratios specify the unique external division points, so D maps to T. In particular the turn (AD,AT) equals (BC,g)."]
@view step_6 [layers=main,names,-contacts,mid,pair,-ring,-final] [ask="Since AD ⟂ AN, how does (AD,AT) = (BC,g) give ∠TAN = ∠TWN?"] [note="In directed angles modulo 180°, (AT,AN) = 90° − (BC,g) = (AM,BC) since g ⟂ AM. This equals (WT,WN). Thus A,N,T,W are cyclic. If W = N, then K = W is already on both given circles."]
@view step_7 [layers=main,-names,-contacts,mid,-pair,ring,-final] [ask="A,N,T,W are cyclic. How do the two secants at K prove equality of powers to Γ and ω?"] [note="K exists since the median and internal bisector at A make an angle less than 90°, so AN cannot be parallel to g. Secants give KA·KN = KT·KW. The left side is power to Γ, the right to ω. This puts K on their radical axis whenever the circles are distinct."]
@view step_8 [layers=main,-names,-contacts,-mid,-pair,-ring,final] [ask="What happens to the power argument if ω and Γ happen to coincide?"] [note="Equal powers still hold, although there is then no unique radical axis. For example B=(−1,0), C=(1,0), A=(2√6/5,√6/5) gives the external tangents through B,C meeting at T=(√6/3,−√6/6). This follows by checking the distances of their lines to the two centres (±1/2,√6/2 ∓ 1). Since T also lies on Γ, the circles coincide. The invariant here is equality of powers."]
# Two common external tangents and a radical axis
# Source: https://github.com/usa-tst-public/USA-TST-Archive/blob/bc728288790e62c16a0026a11ab4cc1b034519ac/IMOTST2026Problems.pdf

A = (-4.3, -3.4) [label_angle=155, label_dist=20]
B = (0, -4) [label_angle=335, label_dist=8]
C = (0, 4) [label_angle=25]
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ"]
M = midpoint(B, C) [label_angle=115, label_dist=11]
am = segment(A, M) [color=gray]
u = circumcircle(A, B, M) [color=gray, dash=dashed]
v = circumcircle(A, C, M) [color=gray, dash=dashed]
l = tangent(u, v, along(-), orient(+)) [color=teal]
m = tangent(u, v, along(-), orient(-)) [color=teal]
T = intersect(l, m)
Y = intersect(l, line(B, C))
Z = intersect(m, line(B, C))
yz = segment(Y, Z) [color=teal]
ω = circumcircle(T, Y, Z) [color=blue, label="ω"]
b = bisector(B, A, C) [color=purple]
p = perp_bisector(A, M) [color=purple]
K = intersect(b, p) [color=purple, layers=ring,final]
r = radical_axis(ω, Γ) [color=purple, dash=dashed, layers=final]

U = center(u) [color=teal, layers=names]
V = center(v) [color=teal, layers=names]

J = foot(U, T, Y) [label="", layers=contacts]
L = foot(V, T, Y) [label="", layers=contacts]
t_UJ = segment(U, J) [color=orange, layers=contacts]
t_VL = segment(V, L) [color=orange, layers=contacts]
t_JL = segment(J, L) [color=orange, layers=contacts]

N = intersect(Γ, b, other(A)) [color=orange, layers=mid]
W = intersect(ω, p, other(T)) [color=orange, label_angle=160, label_dist=8, layers=mid]
axis = perp_bisector(B, C) [color=orange, dash=dashed, layers=mid]
sec_AN = segment(A, N) [color=orange, layers=mid]
sec_TW = segment(T, W) [color=orange, layers=mid]

D = intersect(ext_bisector(B, A, C), line(B, C)) [color=purple, layers=pair]
sim_AB = segment(A, B) [color=purple, layers=pair]
sim_AC = segment(A, C) [color=purple, layers=pair]
sim_AU = segment(A, U) [color=purple, layers=pair]
sim_AV = segment(A, V) [color=purple, layers=pair]
sim_AD = segment(A, D) [color=purple, layers=pair]
sim_AT = segment(A, T) [color=purple, layers=pair]

through = circumcircle(A, T, W) [color=purple, layers=ring]
