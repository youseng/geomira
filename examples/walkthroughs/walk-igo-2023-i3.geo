@version 2
@writeup "## IGO 2023 Intermediate P3\n\nLet $\\omega$ be the circumcircle of the triangle $ABC$ with $\\angle B = 3\\angle C$. The internal angle bisector of $\\angle A$, intersects $\\omega$ and $BC$ at $M$ and $D$, respectively. Point $E$ lies on the extension of the line $MC$ from $M$ such that $ME$ is equal to the radius of $\\omega$. Prove that circumcircles of triangles $ACE$ and $BDM$ are tangent.\n"
@title "IGO 2023 Intermediate P3 · Locating a contact on a side extension"
@layer factor [visible=false]
@layer contact [visible=false]
@layer axis [visible=false]
@layer parallel [visible=false]
@layer circle [visible=false]
@layer line [visible=false]
@layer common [visible=false]
@view start [layers=main,-factor,-contact,-axis,-parallel,-circle,-line,-common] [ask="Extend AB to meet the teal circle again at F. Which product gives AB·AF, and which triangles could relate it to AC?"] [note="The bisector cuts BC at D before reaching M. The power of A to (BDM) is AD·AM > 0, also AB·AF with F on ray AB. To see that F exists beyond B, compare AD·AM with AB² before drawing the second crossing."]
@view match [layers=main,factor,-contact,-axis,-parallel,-circle,-line,-common] [ask="∠BAD = ∠MAC and ∠ABD = ∠AMC. What does similarity give for AD·AM? Which of AB and AC is longer?"] [note="The second equality uses chord AC on the original circle. Thus ABD and AMC are similar, giving AB/AM = AD/AC. Therefore AD·AM = AB·AC. Since B > C, we have AC > AB. The second intersection is indeed beyond B and AF = AC."]
@view base [layers=main,-factor,contact,-axis,-parallel,-circle,-line,-common] [ask="Write ∠C = t, so ∠A = 180° − 4t. What are ∠ACF and ∠ACM? What direction would help locate E?"] [note="The isosceles triangle ACF has base angles 2t. The point M bisects the arc BC away from A, so ∠BCM = ∠BAM = 90° − 2t. Thus ∠ACM = 90° − t. To compare the angle FCE with FAE, try to show AE perpendicular to BC."]
@view radius [layers=main,-factor,-contact,axis,-parallel,-circle,-line,-common] [ask="Let O be the centre. Why are ∠AOM and ∠OME both 180° − 2t? How do OA = ME and these angles locate AE?"] [note="The chord MC subtends 90° − 2t at A, so ∠MOC = 180° − 4t and ∠OMC = 2t. Thus ∠OME = 180° − 2t. Chord AM subtends ∠ACM = 90° − t, giving ∠AOM = 180° − 2t. The equal segments OA and ME point to the same side of OM, since A is on B’s side of the perpendicular bisector of BC by AB < AC, and E lies beyond M away from C. They have equal perpendicular projections across OM. Therefore AE ∥ OM and AE ⟂ BC."]
@view angles [layers=main,-factor,contact,axis,parallel,-circle,-line,-common] [ask="AE ⟂ BC. With B left of C and A above BC, compare the directed angles FAE and FCE. What if t exceeds 30°?"] [note="Read turns modulo 180°. From AF along AB to the downward vertical AE the turn is 90° − 3t. From CA to CE the turn is 90° − t. Subtract ∠ACF = 2t to get ∠FCE = 90° − 3t as well. This works even if the turn is negative. Thus F lies on (ACE). If t = 30°, AB and AE coincide and F lies on CE by the equal angles, hence F = E and the incidence is immediate."]
@view second [layers=main,-factor,contact,-axis,-parallel,circle,line,-common] [ask="We have F on both circles. Why is ∠BDF = 2t? Compare ∠BFD with ∠BMD and use the order A,B,F."] [note="The points M and F are both below BC, so on (BDM) we get ∠BFD = ∠BMD = ∠BMA = ∠BCA = t. The angle DBF is 180° − 3t, which leaves ∠BDF = 2t. Its directed turn agrees with ∠ACF since the ray DF points below the leftward ray DB."]
@view finish [layers=main,-factor,contact,-axis,-parallel,circle,line,common] [ask="∠BDF = ∠ACF and A,B,F are collinear. Why does the orange tangent work for both circles?"] [note="The tangent–chord theorem gives the turn from FB to the teal tangent as ∠BDF, and from FA to the blue tangent as ∠ACF. The initial lines and the turns agree. The circles are distinct since they cut AB in different pairs A,F and B,F. Thus they are tangent at F. Ask which condition produced AF = AC. Only the angle bisector was needed for that step."]
# A triple angle and a radius on an extended chord
# Use 0° < γ < 45°. Both endpoints collapse the triangle.

B = (-4, 0)
C = (4, 0)
γ = param(0, 45, 21)
A = intersect(rotate(ray(B, C), B, 3 * γ), rotate(ray(C, B), C, -γ))
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω"]
a = bisector(B, A, C) [hidden]
M = intersect(a, ω, other(A))
D = intersect(a, segment(B, C))
am = segment(A, M) [color=purple]
E = divide(M, C, -radius(ω) / dist(M, C))
ce = segment(C, E) [color=gray]
u = circumcircle(A, C, E) [color=blue]
v = circumcircle(B, D, M) [color=teal]

abm = segment(B, M) [color=teal, layers=factor]
abd = polygon(A, B, D) [color=orange, layers=factor]
amc = polygon(A, M, C) [color=purple, layers=factor]

F = intersect(line(A, B), v, other(B)) [color=purple, layers=contact]
bf = segment(B, F) [color=purple, width=2, layers=contact]
fc = segment(F, C) [color=orange, width=2, layers=contact]

O = center(ω) [color=teal, layers=axis]
om = segment(O, M) [color=teal, width=2, layers=axis]
oa = segment(O, A) [color=teal, layers=axis]
me = segment(M, E) [color=teal, width=2, layers=axis]

ae = segment(A, E) [color=orange, width=2, layers=parallel]
bc = segment(B, C) [color=orange, width=2, layers=parallel]

acf = mark_angle(A, C, F) [color=orange, layers=circle]
af = segment(A, F) [color=purple, layers=circle]

fd = segment(F, D) [color=teal, width=2, layers=line]
bm = segment(B, M) [color=teal, layers=line]
bdf = mark_angle(B, D, F) [color=teal, layers=line]

t = tangent(F, v) [color=orange, width=2, layers=common]
