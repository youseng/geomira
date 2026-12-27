@version 2
@writeup "## EGMO 2020 P3\n\nLet $ABCDEF$ be a convex hexagon such that $\\angle A = \\angle C = \\angle E$ and $\\angle B = \\angle D = \\angle F$ and the (interior) angle bisectors of $\\angle A, ~\\angle C,$ and $\\angle E$ are concurrent.\n\nProve that the (interior) angle bisectors of $\\angle B, ~\\angle D,$ and $\\angle F$ must also be concurrent.\n\nNote that $\\angle A = \\angle FAB$. The other interior angles of the hexagon are similarly described.\n"
@title "EGMO 2020 P3 · Six signed distances in balance"
@layer odd [visible=false]
@layer even [visible=false]
@layer oldfeet [visible=false]
@layer two [visible=false]
@layer third [visible=false]
@view step_1 [layers=main,-odd,-even,-oldfeet,-two,-third] [ask="Call the two interior angles α and β. What is the turn from AB to CD as we walk round the hexagon?"] [note="The interior sum is 720°, so α + β = 240°. Turning at B and C contributes (180° − β) + (180° − α) = 120°. The same turn separates CD from EF and EF from AB. The other three sides form another such triple."]
@view step_2 [layers=main,odd,-even,-oldfeet,-two,-third] [ask="Each side has a unit normal pointing inward. Why do the three normals to AB, CD and EF add to zero?"] [note="They are unit vectors separated by 120° turns. Placing them head to tail closes an equilateral triangle. The inward normals to BC, DE and FA also add to zero. These two identities control sums of signed distances."]
@view step_3 [layers=main,odd,even,-oldfeet,-two,-third] [ask="Let d_AB(X) be signed distance to AB, positive inward. As X moves by a vector v, how does d_AB + d_CD + d_EF change?"] [note="For one side, the change is v dotted with its inward unit normal. Summing gives v dotted with zero. Thus the sum is constant on the whole plane. Likewise d_BC + d_DE + d_FA is constant. To compare the two constants, use the given concurrence."]
@view step_4 [layers=main,-odd,-even,oldfeet,-two,-third] [ask="At U on the bisectors at A,C,E, which distances are equal in pairs? What identity follows at every X?"] [note="Each internal bisector line is the locus of equal signed distances to its two sides. Equality holds in the interior angle and along its continuation, since both signs then reverse. At U, d_FA = d_AB, d_BC = d_CD and d_DE = d_EF. The two constant sums therefore agree everywhere."]
@view step_5 [layers=main,-odd,-even,-oldfeet,two,-third] [ask="Intersect the bisectors at B and D at V. Why is V defined? Which terms cancel in the identity there?"] [note="These two bisector directions differ by 120° because their pairs of sides do. They are not parallel. At V we have d_AB = d_BC and d_CD = d_DE, so cancellation gives d_EF = d_FA. This is exactly the internal bisector line at F."]
@view step_6 [layers=main,-odd,-even,-oldfeet,two,third] [ask="The last equality puts V on the third bisector. Why did we use signed distances throughout?"] [note="Unsigned distances would include the external bisector as well and would cease to vary linearly after crossing a side. Signed distances select precisely the line of the internal bisector. The concurrence is for these lines, which may extend beyond the vertices. The cancellation also works with the two triples exchanged."]
# Two triples of alternate angle bisectors

U = (0, 0) [color=blue]
E = (6.6, 0)
p_0 = on(line(U,E),4/5) [label="", color=orange]
q_0 = on(line(U,E),7/10) [label="", color=teal]
A = rotate(p_0,U,120)
C = rotate(q_0,U,240)
α = param(30,90,59)
j_A = ray(A,translate(A,rotate(E,U,120),U)) [hidden]
j_C = ray(C,translate(C,rotate(E,U,240),U)) [hidden]
j_E = ray(E,U) [hidden]
B = intersect(rotate(j_A, A, -α), rotate(j_C, C, α))
D = intersect(rotate(j_C, C, -α), rotate(j_E, E, α))
F = intersect(rotate(j_E, E, -α), rotate(j_A, A, α))
p = polygon(A, B, C, D, E, F)
a = line(U, rotate(E,U,120)) [color=blue]
c = line(U,rotate(E,U,240)) [color=blue]
e = line(E,U) [color=blue]
b = bisector(A, B, C) [color=teal, dash=dashed, layers=two]
d = bisector(C, D, E) [color=teal, dash=dashed, layers=two]
f = bisector(E, F, A) [color=teal, dash=dashed, layers=third]
V = intersect(b, d) [color=teal, layers=two]

c_AB = segment(A, B) [color=orange, layers=odd]
c_CD = segment(C, D) [color=orange, layers=odd]
c_EF = segment(E, F) [color=orange, layers=odd]

ev_BC = segment(B, C) [color=purple, layers=even]
ev_DE = segment(D, E) [color=purple, layers=even]
ev_FA = segment(F, A) [color=purple, layers=even]

K = foot(U, A, B) [label="", layers=oldfeet]
L = foot(U, A, F) [label="", layers=oldfeet]
rad_UK = segment(U, K) [color=orange, layers=oldfeet]
rad_UL = segment(U, L) [color=orange, layers=oldfeet]
r_UKA = mark_right(U, K, A) [color=teal, layers=oldfeet]
r_ULA = mark_right(U, L, A) [color=teal, layers=oldfeet]

K_1 = foot(V, B, C) [label="", layers=two]
L_1 = foot(V, B, A) [label="", layers=two]
c2_VK_1 = segment(V, K_1) [color=orange, layers=two]
c2_VL_1 = segment(V, L_1) [color=orange, layers=two]

N_1 = foot(V, F, A) [label="", layers=third]
N_2 = foot(V, F, E) [label="", layers=third]
c3_VN_1 = segment(V, N_1) [color=purple, layers=third]
c3_VN_2 = segment(V, N_2) [color=purple, layers=third]
