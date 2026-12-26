@version 2
@writeup "## APMO 2017 P2\n\nLet $ABC$ be a triangle with $AB<AC$. Let $D$ be the intersection point of the internal bisector of angle $BAC$ and the circumcircle of $ABC$. Let $Z$ be the intersection point of the perpendicular bisector of $AC$ with the external bisector of angle $\\angle BAC$. Prove that the midpoint of the segment $AB$ lies on the circumcircle of triangle $ADZ$.\n"
@title "APMO 2017 P2 · Take the two bisectors as axes"
@layer legs [visible=false]
@layer equal [visible=false]
@layer other [visible=false]
@layer goal [visible=false]
@view right [layers=main,-legs,-equal,-other,-goal] [ask="How does the right angle DAZ change the task? What would put M on the same circle?"] [note="The circle has diameter DZ. It is enough to show that the vectors MD and MZ have dot product zero. The internal and external bisectors at A give perpendicular coordinate axes."]
@view directions [layers=main,legs,-equal,-other,-goal] [ask="Place A at the origin, with the positive x-axis along AD and B above it. Put θ = A/2. How should we write B and C?"] [note="Set b = AB, c = AC, u = cos θ and v = sin θ. Then B = (bu,bv), C = (cu,−cv) and M = (bu/2,bv/2). The unknowns are D = (d,0) and Z = (0,z)."]
@view arc [layers=main,-legs,equal,-other,-goal] [ask="The bisector hits Γ at the midpoint of arc BC away from A. What does DB² = DC² give after cancellation?"] [note="We get b²−2dbu = c²−2dcu. Since b ≠ c we can divide by b−c to get 2du = b+c. The strict side inequality just earned its place."]
@view external [layers=main,-legs,-equal,other,-goal] [ask="Z is on the perpendicular bisector of AC. How can we find 2zv without taking a square root?"] [note="ZA² = ZC² gives z² = c² + 2czv + z². Thus 2zv = −c. The negative sign is essential as C lies below the x-axis."]
@view dot [layers=main,legs,-equal,-other,goal] [ask="In the dot product MD · MZ the mixed term D · Z is zero. What happens to the terms involving c?"] [note="With position vectors at A we get |M|² − M·(D+Z) = b²/4 − b(du+zv)/2 = b²/4 − b²/4 = 0. Therefore ∠DMZ is right and M belongs to the circle."]
@view role [layers=main,-legs,equal,other,goal] [ask="Would the equation DB² = DC² locate D if b = c? Which of the two conditions would still make sense?"] [note="That equation becomes an identity on the entire bisector. The condition ZA = ZC still fixes z. When b = c the given circumcircle would be needed to locate D and the division used above would be invalid."]
# The internal and external bisectors at a vertex

A = (-2, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
D = intersect(bisector(B, A, C), ω, other(A))
s_1 = segment(A, D) [color=teal]
h = perp_bisector(A, C) [color=gray, dash=dashed]
g = ext_bisector(B, A, C) [color=teal]
Z = intersect(h, g)
M = midpoint(A, B)
u = circumcircle(A, D, Z) [color=purple]

az = segment(A, Z) [color=blue, layers=legs]
am = segment(A, M) [color=orange, layers=legs]

db = segment(D, B) [color=orange, layers=equal]
dc = segment(D, C) [color=orange, layers=equal]

za = segment(Z, A) [color=blue, layers=other]
zc = segment(Z, C) [color=blue, layers=other]

dm = segment(D, M) [color=purple, layers=goal]
zm = segment(Z, M) [color=purple, layers=goal]

claim DB = DC
claim ZA = ZC
claim perpendicular(DM, MZ)
claim on(M, u)
