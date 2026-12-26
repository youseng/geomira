@version 2
@writeup "## ISL 2017 G5\n\nLet $ABCC_1B_1A_1$ be a convex hexagon such that $AB=BC$, and suppose that the line segments $AA_1$, $BB_1$, and $CC_1$ have the same perpendicular bisector. Let the diagonals $AC_1$ and $A_1C$ meet at $D$, and denote by $\\omega$ the circle $ABC$. Let $\\omega$ intersect the circle $A_1BC_1$ again at $E\\ne B$.\n\nProve that the lines $BB_1$ and $DE$ intersect on $\\omega$.\n"
@title "ISL 2017 G5 · Using the symmetry axis for two powers"
@layer axis [visible=false]
@layer auxiliary [visible=false]
@layer pivot [visible=false]
@layer power [visible=false]
@layer bridge [visible=false]
@layer answer [visible=false]
@view start [layers=main,-axis,-auxiliary,-pivot,-power,-bridge,-answer] [ask="Call the mirror line m. Can AC be parallel to m? If it meets m at R, which other line through A₁ also passes through R?"] [note="By convexity A,B,C are strictly on the same side of m, with B between the parallel supporting lines AA₁ and CC₁. If AC ∥ m then AB = BC makes BB₁ an axis of both circles. They would coincide or be tangent at B, so a unique second intersection E would not exist. Thus R exists outside AC and reflection gives R on A₁C₁. It also fixes D."]
@view powers [layers=main,axis,-auxiliary,-pivot,-power,-bridge,-answer] [ask="RA·RC = RA₁·RC₁. Why must R lie on BE, and which power would help us bring D into the picture?"] [note="The product equality places R on the radical axis BE of the two given circles. Hence RB·RE = RA·RC. We can also compute this last product on the circle through A,C,D, using the mirror axis as a secant."]
@view bisect [layers=main,axis,auxiliary,pivot,-power,-bridge,-answer] [ask="Let m meet (ACD) again at F. Why is FA = FC, and what does this say about the line BF?"] [note="The mirror line bisects the exterior angle of ADC. Its intersections with (ACD) therefore give equal angles at D up to supplements, hence equal chords FA and FC. Equivalently F is the midpoint of the arc AC through D. It differs from D since DA ≠ DC by the unequal distances of A and C from m and the reflected rays. Now AB = BC puts B on the same perpendicular bisector of AC as F."]
@view circle [layers=main,axis,auxiliary,pivot,power,-bridge,-answer] [ask="RF·RD = RA·RC = RB·RE. Which circle can we add, and how will its angle DEB transfer to the axis?"] [note="R lies outside segment AC, so both secant products are positive using directed lengths. The converse power theorem yields D,F,B,E cyclic. Hence ∠DEB = ∠DFB in directed angles modulo 180°. One arm is along m and the other along the perpendicular bisector of AC."]
@view antipode [layers=main,-axis,-auxiliary,pivot,power,bridge,-answer] [ask="Let M be the antipode of B on ω and X the other point of BB₁ on ω. Why are F,B,M collinear and XM parallel to m?"] [note="The center of ω belongs to the perpendicular bisector BF of AC, so the diameter BM lies along BF. Since AC meets m and is not perpendicular to it, this diameter neither coincides with nor is perpendicular to BB₁. Thus X exists and differs from M. Thales gives XM ⟂ XB, so XM ∥ m."]
@view finish [layers=main,-axis,-auxiliary,pivot,-power,bridge,answer] [ask="∠DEB = ∠DFB = ∠XMB. Which angle on ω now puts X on DE?"] [note="Because E and X are on ω, ∠XMB = ∠XEB. Thus ED and EX make equal directed angles with EB and must be the same line. Here E ≠ X because BE meets m at R outside the strip bounded by AA₁ and CC₁, while BB₁ lies in that strip. Hence DE meets BB₁ at X on ω."]
@view check [layers=main,-axis,auxiliary,pivot,-power,bridge,answer] [ask="If we keep the reflection but drop AB = BC, which step linking the two circles is lost?"] [note="Provided AC still meets m at a finite R, reflection places R on A₁C₁ and makes F equidistant from A and C. The circle through D,F,B,E still comes from powers. Without AB = BC, the line FB need not be the diameter line BM, so ∠DFB no longer transfers to ∠XMB."]
# A hexagon with a common perpendicular bisector

A = (-4, 1.7) [label_angle=250, label_dist=11]
B = (-1, 5.9)
turning = param(104, 120, 109)
C = rotate(A, B, turning)
m = line((-5, 0), (5, 0)) [color=gray, dash=dashed]
A_1 = reflect(A, m)
B_1 = reflect(B, m)
C_1 = reflect(C, m)
q = polygon(A, B, C, C_1, B_1, A_1)
D = intersect(line(A, C_1), line(A_1, C))
s_1 = segment(A, C_1) [color=gray]
s_2 = segment(A_1, C) [color=gray]
ω = circumcircle(A, B, C) [color=blue, label="ω"]
u = circumcircle(A_1, B, C_1) [color=teal]
E = intersect(ω, u, other(B))
x = line(B, B_1) [color=purple]
y = line(D, E) [color=purple, layers=answer]

R = intersect(m, line(A, C)) [layers=axis]
rac = segment(R, C) [color=orange, layers=axis]
rac1 = segment(R, C_1) [color=orange, layers=axis]
rb = segment(R, B) [color=orange, layers=axis]

aux = circle(A, C, D) [color=purple, dash=dashed, layers=auxiliary]

F = intersect(m, aux, other(D)) [color=purple, layers=pivot]
fa = segment(F, A) [color=purple, layers=pivot]
fc = segment(F, C) [color=purple, layers=pivot]

extra = circle(B, D, F) [color=orange, dash=dashed, layers=power]
fb = segment(F, B) [color=orange, layers=power]

M = reflect(B, center(ω)) [layers=bridge]
X = intersect(x, ω, other(B)) [color=purple, layers=bridge]
bm = segment(B, M) [color=teal, layers=bridge]
xm = segment(X, M) [color=teal, layers=bridge]
