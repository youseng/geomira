@version 2
@writeup "## ISL 2018 G2\n\nLet $ABC$ be a triangle with $AB=AC$, and let $M$ be the midpoint of $BC$. Let $P$ be a point such that $PB<PC$ and $PA$ is parallel to $BC$. Let $X$ and $Y$ be points on the lines $PB$ and $PC$, respectively, so that $B$ lies on the segment $PX$, $C$ lies on the segment $PY$, and $\\angle PXM=\\angle PYM$.\n\nProve that the quadrilateral $APXY$ is cyclic.\n"
@title "ISL 2018 G2 · Design a common diameter"
@layer right [visible=false]
@layer small [visible=false]
@layer mirror [visible=false]
@layer both [visible=false]
@view read [layers=main,-right,-small,-mirror,-both] [ask="PA ∥ BC and AB = AC give a right angle at A. If the target circle has diameter PZ, where must Z lie?"] [note="AM is the perpendicular bisector of BC. Thus Z must lie on AM. To choose a single Z, first insist that Y lie on this diameter circle. What is the needed line through Y?"]
@view choose [layers=main,right,-small,-mirror,-both] [ask="Take YZ ⟂ PY with Z on AM. Why is Z past M? What smaller circle has also appeared?"] [note="Y lies beyond C. The horizontal displacement from P to C points right and C is below P. The perpendicular from Y meets the axis below M. Since ∠CYZ = ∠CMZ = 90°, C, Y, Z, M are on the circle with diameter CZ."]
@view shift [layers=main,right,small,-mirror,-both] [ask="The chord CM gives ∠CYM = ∠CZM. What does reflection across the axis do to this last angle?"] [note="Y and Z lie on the same side of CM. Since C and B reflect in AM, ∠CZM = ∠BZM. The given equality now allows that angle at Z to return to the point X."]
@view pair [layers=main,right,-small,mirror,-both] [ask="∠BZM = ∠BXM. Why does this force X onto the circle with diameter BZ?"] [note="X and Z are on the same side of BM, so the equal angles give BXZM cyclic. Now ∠BMZ = 90°, whence ∠BXZ = 90°. Thus XZ is perpendicular to PX."]
@view diameter [layers=main,right,-small,mirror,both] [ask="At which three points do you now see PZ under a right angle? Which of those right angles did we earn?"] [note="At A by the isosceles triangle and PA ∥ BC, at Y by construction, and at X by transferring the given angle through the two smaller circles. Thus A, P, X, Y lie on the circle of diameter PZ."]
@view finish [layers=main,right,-small,-mirror,both] [ask="Could you have started at X? Describe how to find a useful diameter in a different cyclicity problem."] [note="Yes. Intersect the perpendicular to PX at X with AM. Use the small circle on the left first. The general idea is to use two easy right angles to name a diameter and make the last right angle the whole task."]
# Equal angles beyond the base of an isosceles triangle

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 4/5)
abc = polygon(A, B, C)
M = midpoint(B, C)
P = on(parallel(A, line(B, C)), -2/5)
X = on(ray(P, B), 5/2)
Y on ray PC such that angle PYM = angle PXM, closest to C
s_1 = segment(A, P) [color=blue]
s_2 = segment(P, X) [color=blue]
s_3 = segment(P, Y) [color=blue]
s_4 = segment(X, M) [color=teal]
s_5 = segment(Y, M) [color=teal]

Z = intersect(line(A, M), perp(Y, line(P, C))) [color=orange, layers=right]
mz = segment(A, Z) [color=orange, layers=right]
zy = segment(Z, Y) [color=orange, layers=right]
ay = mark_angle(P, Y, Z) [color=orange, layers=right]
aa = mark_angle(P, A, Z) [color=orange, layers=right]

g = circumcircle(C, M, Z) [color=purple, dash=dashed, layers=small]
zc = segment(Z, C) [color=purple, layers=small]

f = circumcircle(B, M, Z) [color=teal, dash=dashed, layers=mirror]
zb = segment(Z, B) [color=teal, layers=mirror]
zx = segment(Z, X) [color=teal, layers=mirror]

pzc = circumcircle(P, A, Y) [color=orange, layers=both]
pz = segment(P, Z) [color=orange, dash=dashed, layers=both]
zx2 = segment(Z, X) [color=orange, layers=both]
ax = mark_angle(P, X, Z) [color=orange, layers=both]

claim concyclic(C, M, Z, Y)
claim concyclic(B, M, Z, X)
claim on(X, pzc)
claim APXY cyclic
