@version 2
@writeup "## IMO 2025 P2\n\nLet $\\Omega$ and $\\Gamma$ be circles with centres $M$ and $N$, respectively, such that the radius of $\\Omega$ is less than the radius of $\\Gamma$. Suppose circles $\\Omega$ and $\\Gamma$ intersect at two distinct points $A$ and $B$. Line $MN$ intersects $\\Omega$ at $C$ and $\\Gamma$ at $D$, such that points $C$, $M$, $N$ and $D$ lie on the line in that order. Let $P$ be the circumcentre of triangle $ACD$. Line $AP$ intersects $\\Omega$ again at $E \\ne A$. Line $AP$ intersects $\\Gamma$ again at $F \\ne A$. Let $H$ be the orthocentre of triangle $PMN$.\n\nProve that the line through $H$ parallel to $AP$ is tangent to the circumcircle of triangle $BEF$.\n\n(The orthocentre of a triangle is the point of intersection of its altitudes.)\n"
@title "IMO 2025 P2 · Locating the contact by a half-turn"
@layer base [visible=false]
@layer turn [visible=false]
@layer radii [visible=false]
@layer chords [visible=false]
@layer anchor [visible=false]
@layer powers [visible=false]
@layer shrink [visible=false]
@layer finish [visible=false]
@view start [layers=main,-base,-turn,-radii,-chords,-anchor,-powers,-shrink,-finish] [ask="A tangent parallel to EF would touch at a point equally far from E and F. What do the common chords AC and AD tell us?"] [note="The radius to such a contact must be perpendicular to EF, so it meets EF at its midpoint. Seek an isosceles triangle on EF. The circles with centers M and P share chord AC. Reflection in MP swaps A and C. In the same way, reflection in NP swaps A and D."]
@view bisector [layers=main,base,-turn,-radii,-chords,-anchor,-powers,-shrink,-finish] [ask="MP swaps A and C by reflection, and NP swaps A and D. Why does AP bisect ∠MAN?"] [note="Reflection gives ∠MAP = ∠MCP and ∠NAP = ∠NDP. The angles on CD coincide since PC = PD, and they are acute. Hence AP makes equal acute angles with AM and AN. As M,A,N are noncollinear, this is the internal bisector."]
@view contact [layers=main,-base,turn,radii,-chords,-anchor,-powers,-shrink,-finish] [ask="AP bisects ∠MAN. Complete parallelogram AMTN. How do AM = ME and AN = NF help compare TE and TF?"] [note="Reflection of the vector AM across AP gives ME. Indeed the chord midpoint of AE is the projection of M onto AP. Thus ME points along AN and has length AM. Likewise NF points along AM with length AN. Since MT = AN and NT = AM, E lies between M and T, and T between N and F. Both TE and TF equal AN − AM."]
@view circle [layers=main,-base,turn,-radii,chords,-anchor,-powers,-shrink,-finish] [ask="TE = TF makes T a candidate. Since A reflects to B across MN, why is ∠ETB = ∠EFB?"] [note="T is the half-turn image of A about the midpoint of MN. Thus BT ∥ MN, and TE ∥ AN. In directed angles modulo 180°, ∠ETB is the turn from NA to MN. It equals twice the turn from DA to DN by NA = ND, hence the turn from DA to DB by symmetry across MN. That is ∠ADB = ∠AFB = ∠EFB on Γ. Consequently B, E, T, F lie on one circle."]
@view powers [layers=main,base,-turn,-radii,-chords,anchor,powers,-shrink,-finish] [ask="T lies on (BEF). To link it to H, set Q = AP ∩ MN. Which two circles give QM·QD = QA·QP = QN·QC?"] [note="The angle equality ∠PAM = ∠PDM puts P,A,M,D on a circle. Similarly ∠PAN = ∠PCN puts P,A,N,C on a circle. Use power from Q on each. As Q lies inside MN, the products yield QM/QC = QN/QD. This common ratio suggests a dilation about Q."]
@view shrink [layers=main,-base,-turn,-radii,-chords,anchor,-powers,shrink,-finish] [ask="The dilation about Q sends C to M and D to N. If A maps to L, why is LMHN a parallelogram?"] [note="Take QL/QA = QM/QC on ray QA. Then LM ∥ AC and LN ∥ AD. Since H is the orthocenter, NH ⟂ PM and MH ⟂ PN. The common chords give AC ⟂ PM and AD ⟂ PN, so NH ∥ LM and MH ∥ LN."]
@view halfturn [layers=main,-base,turn,-radii,-chords,-anchor,-powers,shrink,-finish] [ask="AMTN and LMHN have the same diagonal MN. Which two points does the same half-turn send to T and H?"] [note="A maps to T and L maps to H. The image of AL is TH, so TH ∥ AP ∥ EF. This explains why those two parallelograms were useful. They transport a known direction to the candidate contact."]
@view check [layers=main,-base,turn,-radii,-chords,-anchor,-powers,-shrink,finish] [ask="TH ∥ EF and TE = TF. Why is this the required tangent, and where did the unequal radii matter?"] [note="The center of (BEF) and T are on the perpendicular bisector of EF. Its radius to T is therefore normal to TH, so the required parallel through H is tangent at T. The positive radius difference gave distinct points T,E,F on this nondegenerate circle."]
# Two intersecting circles and an orthocentre

M = (-2, 0)
N = (2, 0)
# Choose A off MN with 0 < MA < NA. Both circles then share A.
A = (-1.755, 2.9899790969169)
Ω = circle(M, A) [color=blue, label="Ω"]
Γ = circle(N, A) [color=teal, label="Γ"]
B = reflect(A, line(M, N))
m = line(M, N) [color=gray]
C = intersect(m, Ω, far_from(N))
D = intersect(m, Γ, far_from(M))
P = circumcenter(A, C, D)
p = line(A, P) [color=gray]
E = intersect(p, Ω, other(A)) [label_angle=20, label_dist=9]
F = intersect(p, Γ, other(A))
H = orthocenter(P, M, N) [label_angle=140, label_dist=8]
pm = segment(P, M) [color=gray, dash=dashed]
pn = segment(P, N) [color=gray, dash=dashed]
h = parallel(H, p) [color=purple, layers=finish]
w = circumcircle(B, E, F) [color=purple, layers=finish]

ac = segment(A, C) [color=orange, layers=base]
ad = segment(A, D) [color=orange, layers=base]
pc = segment(P, C) [color=teal, layers=base]
pd = segment(P, D) [color=teal, layers=base]
am = segment(A, M) [color=blue, layers=base]
an = segment(A, N) [color=blue, layers=base]

T = reflect(A, midpoint(M, N)) [color=orange, layers=turn]
frame = polygon(A, M, T, N) [color=orange, width=2, layers=turn]
te = segment(T, E) [color=purple, layers=turn]
tf = segment(T, F) [color=purple, layers=turn]

me = segment(M, E) [color=blue, layers=radii]
nf = segment(N, F) [color=teal, layers=radii]

tb = segment(T, B) [color=purple, layers=chords]
bf = segment(B, F) [color=teal, layers=chords]
bd = segment(B, D) [color=teal, dash=dashed, layers=chords]
adLink = segment(A, D) [color=teal, layers=chords]

Q = intersect(p, m) [color=orange, label_angle=30, label_dist=6, layers=anchor]

powerM = circle(A, M, D) [color=blue, dash=dashed, layers=powers]
powerN = circle(A, N, C) [color=teal, dash=dashed, layers=powers]

L = intersect(p, parallel(M, line(A, C))) [color=purple, layers=shrink]
small = polygon(L, M, H, N) [color=purple, width=2, layers=shrink]
acLink = segment(A, C) [color=gray, dash=dashed, layers=shrink]
adAlt = segment(A, D) [color=gray, dash=dashed, layers=shrink]

teMark = mark_segment(T, E) [color=orange, layers=finish]
tfMark = mark_segment(T, F) [color=orange, layers=finish]
