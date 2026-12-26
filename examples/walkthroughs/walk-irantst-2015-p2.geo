@version 2
@writeup "## Iran TST 2015 P2\n\nPoint $I_b$ is the $B$-excenter of triangle $ABC$. If we denote by $M$ the midpoint of arc $BC$ of the circumcircle of triangle $ABC$ (the one that does not contain vertex $A$), and $MI_b$ intersects the circumcircle of triangle $ABC$ at $T$, prove that $TI_b^2=TB\\times TC$.\n"
@title "Iran TST 2015 P2 · Replace an excentre by the centre of a fixed circle"
@layer target [visible=true]
@layer arc [visible=false]
@layer foot [visible=false]
@layer split [visible=false]
@layer height [visible=false]
@layer similar [visible=false]
@view aim [layers=main,target,-arc,-foot,-split,-height,-similar] [ask="If BC and its circumcircle stay fixed while A moves along its arc, what angle at the excentre stays fixed?"] [note="Write J for the B-excentre I_b. In BJC the angles at B and C are B/2 and 90°+C/2 because of the internal and external bisectors. Thus ∠BJC = A/2. J lies on the same side of BC as A."]
@view other [layers=main,-target,arc,-foot,-split,-height,-similar] [ask="Let N be the antipode of M. Why does the angle calculation give NJ = NB = NC?"] [note="N is the other arc midpoint, with NB = NC and ∠BNC = A by the original circle. So on the circle centred at N through B,C, the arc on N’s side of BC sees BC under A/2. J is on that arc by the converse inscribed-angle theorem."]
@view foot [layers=main,-target,arc,foot,-split,-height,-similar] [ask="Can the desired square be viewed as a power? Which line through N is perpendicular to MT?"] [note="Since MN is a diameter, NT ⟂ MT. Thus TJ² = NJ²−NT² = NB²−NT². The right side is minus the power of T to the circle centred at N."]
@view order [layers=main,-target,arc,foot,split,-height,-similar] [ask="Where does MT cross BC? Use the common chord BC to justify the order instead of trusting the sketch."] [note="J differs from T since the two circles meet only at B,C. Thus NT < NB. On the original circle this puts T on the N side of the common chord, opposite M. So U = MT ∩ BC lies between M,T and between B,C."]
@view identity [layers=main,-target,arc,foot,split,height,-similar] [ask="Why is NB²−NT² exactly MN times the perpendicular distance from T to BC?"] [note="Subtract the powers of T in the two circles. Their difference is affine, vanishes on BC and has slope twice the distance of the centres along MN, namely MN. Equivalently expand the squares using BC as horizontal axis and the original centre as origin."]
@view length [layers=main,-target,-arc,-foot,split,height,-similar] [ask="Relate that same height to TU. Can we remove N from the expression?"] [note="The projection of TU onto MN has length TU·MT/MN by right triangle MTN. Hence TJ² = TU·MT. The remaining product involves only the original circle."]
@view similar [layers=main,-target,-arc,-foot,split,-height,similar] [ask="Find two similar triangles to convert TU·MT into TB·TC. Which angle uses MB = MC?"] [note="Triangles TBU and TMC are similar. At T the angles agree because TM bisects ∠BTC, and ∠TBU = ∠TMC by chord TC. Therefore TB/TM = TU/TC, as needed."]
@view finish [layers=main,target,arc,-foot,split,-height,similar] [ask="How could you reuse the first half of this argument if the excentre were replaced by a different point?"] [note="Only NJ = NB and the collinearity M,T,J mattered after the first step. Any such J with the same nondegenerate intersections gives the same product. The fixed angle was the clue to introduce N."]
# An arc midpoint and an excenter
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 1, problem 2.

# 2015 Team Selection Test, p. 20.

B = (-4, 0)
C = (4, 0)
A = (-2.6, 8.5)
abc = polygon(A, B, C)

w = circumcircle(A, B, C) [color=gray]
I_b = excenter(B, C, A)
bi = segment(B, I_b) [color=gray, dash=dashed]
M = intersect(perp_bisector(B, C), w, opposite_side(A, line(B, C)))
T = intersect(line(M, I_b), w, other(M))
mi = segment(M, I_b) [color=teal]
bt = segment(B, T) [color=blue, layers=target]
ct = segment(C, T) [color=purple, layers=target]

N = reflect(M, center(w)) [color=orange, layers=arc]
mn = segment(M, N) [color=orange, dash=dashed, layers=arc]
nj = segment(N, I_b) [color=teal, width=2, layers=arc]
nb = segment(N, B) [color=orange, layers=arc]
nc = segment(N, C) [color=orange, layers=arc]
other = circle(N, B) [color=orange, dash=dashed, layers=arc]

nt = segment(N, T) [color=blue, layers=foot]
right = mark_right(N, T, M) [color=blue, layers=foot]

U = intersect(line(M, T), line(B, C)) [color=purple, layers=split]
tu = segment(T, U) [color=purple, width=2, layers=split]

th = segment(T, foot(T, B, C)) [color=orange, width=2, layers=height]
axis = line(M, N) [color=orange, dash=dashed, layers=height]

one = polygon(T, B, U) [color=blue, layers=similar]
two = polygon(T, M, C) [color=teal, layers=similar]

claim dist(T, I_b)*dist(T, I_b) = dist(T, B)*dist(T, C)
claim dist(N, I_b) = dist(N, B)
claim TU·MT = TB·TC
