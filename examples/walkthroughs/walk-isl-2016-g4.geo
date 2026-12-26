@version 2
@writeup "## ISL 2016 G4\n\nLet $ABC$ be a triangle with $AB=AC\\ne BC$ and let $I$ be its incentre. The line $BI$ meets $AC$ at $D$, and the line through $D$ perpendicular to $AC$ meets $AI$ at $E$.\n\nProve that the reflection of $I$ in $AC$ lies on the circumcircle of triangle $BDE$.\n"
@title "ISL 2016 G4 · A half-turn and two mirrors"
@layer outer [visible=false]
@layer inner [visible=false]
@layer half [visible=false]
@layer mirrors [visible=false]
@layer bisectors [visible=false]
@layer finish [visible=false]
@view step_1 [layers=main,-outer,-inner,-half,-mirrors,-bisectors,-finish] [ask="Let J be the reflection of I in AC. Since E lies on the symmetry axis of ABC, which two distances from E agree?"] [note="We have EB = EC. Try the circle Γ centered at E through B,C. Reflection across DE preserves Γ, and AC ⟂ DE. If Γ contains J, then EB = EJ, a useful condition because DE already bisects the two lines DB and DJ."]
@view step_2 [layers=main,outer,-inner,-half,-mirrors,-bisectors,-finish] [ask="D is the foot from E to AC. What is the power of D in Γ, and what product on line BI could match it?"] [note="In right triangle EDC, ED² − EC² = −DC². Thus D is inside Γ and the unsigned chord product through D is DC². To express DC² in terms of DB and DI, look for another circle tangent to DC at C."]
@view step_3 [layers=main,-outer,inner,-half,-mirrors,-bisectors,-finish] [ask="Why is DC tangent to the circle through B,I,C? Which equality comes from power at D?"] [note="Since ABC is isosceles, ∠DCI = ∠ICB = ∠CBI. By the tangent–chord criterion DC is tangent to (BIC). Power at D gives DC² = DI·DB. This is exactly the chord product needed for Γ."]
@view step_4 [layers=main,outer,-inner,half,-mirrors,-bisectors,-finish] [ask="Reflect I in the point D to get K. How do we know K lies on Γ?"] [note="The order is B,I,D,K. Since DK = DI, the product DB·DK equals DC². The second intersection of BD with Γ lies on ray DK and has this same product, hence it is K. We have produced a point on Γ by a half-turn."]
@view step_5 [layers=main,outer,-inner,half,mirrors,-bisectors,-finish] [ask="We have K on Γ. Reflect K in DE. Why is its image J?"] [note="The half-turn about D is the composition of reflections in AC and DE, two perpendicular lines through D. Thus the reflection of K in DE equals the reflection of I in AC, which is J. Since E is fixed, EJ = EK = EB."]
@view step_6 [layers=main,outer,-inner,-half,-mirrors,bisectors,-finish] [ask="EB = EJ and DE is an angle bisector of the lines DB,DJ. Why does this place E on (BDJ)?"] [note="Reflection in AC sends ray DB to DJ, so DE is the other angle bisector. On (BDJ) the two arc midpoints of BJ lie one on each bisector at D by equal inscribed angles. Thus one lies on DE. Both arc midpoints lie on the perpendicular bisector of BJ. Since DB > DI = DJ, D is off this last line. Thus DE meets it at exactly one point, which must be E."]
@view step_7 [layers=main,-outer,-inner,-half,-mirrors,bisectors,finish] [ask="E belongs to (BDJ). Which circle was used only to find EJ, and where did the isosceles condition matter?"] [note="Now B,D,E,J are cyclic, giving J on (BDE). The auxiliary circle with center E turned a chord product into EJ = EB. The equal sides ensured both that E is equidistant from B,C and that the half angles at B,C agree in the tangent argument."]
# A reflected incentre in an isosceles triangle

B = (-4, 0)
C = (4, 0)
axisABC = perp_bisector(B, C) [color=gray, dash=dashed]
A = on(axisABC, 1/2)
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=125, label_dist=6]
D = intersect(line(B, I), line(A, C))
E = intersect(perp(D, line(A, C)), line(A, I)) [label_angle=160, label_dist=9]
s_1 = segment(B, D) [color=gray]
s_2 = segment(D, E) [color=gray]
s_3 = segment(A, E) [color=gray]
J = reflect(I, line(A, C))
s_4 = segment(I, J) [color=teal]
w = circumcircle(B, D, E) [color=blue, layers=finish]

gamma = circle(E, B) [color=orange, layers=outer]
eb = segment(E, B) [color=orange, layers=outer]
ec = segment(E, C) [color=orange, layers=outer]

inside = circumcircle(B, I, C) [color=teal, layers=inner]
ic = segment(I, C) [color=teal, layers=inner]
dc = line(D, C) [color=teal, layers=inner]
m_DCI = mark_angle(D, C, I) [color=orange, layers=inner]
m_CBI = mark_angle(C, B, I) [color=orange, layers=inner]

K = reflect(I, D) [color=purple, layers=half]
dk = segment(D, K) [color=purple, layers=half]
ek = segment(E, K) [color=orange, layers=half]

c_KJ = segment(K, J) [color=teal, layers=mirrors]
c_EJ = segment(E, J) [color=teal, layers=mirrors]
c_DJ = segment(D, J) [color=teal, layers=mirrors]
axis = line(D, E) [color=purple, layers=mirrors]

perpBJ = perp_bisector(B, J) [color=purple, layers=bisectors]
ed = line(E, D) [color=orange, layers=bisectors]
jd = segment(J, D) [color=teal, layers=bisectors]
ej = segment(E, J) [color=teal, layers=bisectors]
