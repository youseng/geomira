@version 2
@writeup "## ISL 2006 G6\n\nCircles $\\omega_1$ and $\\omega_2$ with centres $O_1$ and $O_2$ are externally tangent at point $D$ and internally tangent to a circle $\\omega$ at points $E$ and $F$, respectively. Line $t$ is the common tangent of $\\omega_1$ and $\\omega_2$ at $D$. Let $AB$ be the diameter of $\\omega$ perpendicular to $t$, so that $A$, $E$ and $O_1$ are on the same side of $t$.\n\nProve that lines $AO_1$, $BO_2$, $EF$ and $t$ are concurrent.\n"
@title "ISL 2006 G6 · Build an orthocentre, then use Pappus"
@layer rays [visible=false]
@layer top [visible=false]
@layer small [visible=false]
@layer meet [visible=false]
@layer strips [visible=false]
@layer finish [visible=false]
@view pair [layers=main,-rays,-top,-small,-meet,-strips,-finish] [ask="Internal tangency gives a dilation centred at E. Where does it take D on the small circle?"] [note="First suppose D lies on AB. Both centres then lie on AB and E = A, F = B. All three lines AO₁, BO₂ and EF are AB, which meets t at D. Otherwise E ≠ A and F ≠ B. It sends O₁ to O and preserves the direction of the radius O₁D. That radius points towards the B end of the diameter, so D maps to B. Thus E,D,B are collinear."]
@view cross [layers=main,rays,-top,-small,-meet,-strips,-finish] [ask="The dilation at F similarly gives F,D,A collinear. How can a diameter turn these two lines into altitudes?"] [note="If AE ∥ BF, the perpendiculars BE and AF through D would coincide, putting D on AB. Draw C = AE ∩ BF. Angles AEB and AFB are right, so BE and AF are altitudes of ABC. Their meeting point D is the orthocentre. Hence CD is perpendicular to AB and its line is t."]
@view center [layers=main,rays,top,-small,-meet,-strips,-finish] [ask="Which circle through D contains E and F? Place its centre M and compare it to O₁."] [note="Since ∠CED and ∠CFD are right, this is the circle of diameter CD with centre M. This circle and ω₁ share the chord DE. Their line of centres is perpendicular to DE."]
@view parallel [layers=main,rays,top,small,-meet,-strips,-finish] [ask="Why does MO₁ run parallel to AC? Repeat for MO₂ and compare the two triangles."] [note="DE lies on BE, so MO₁ and AC are both perpendicular to DE. Similarly MO₂ is parallel to BC. Also O₁O₂ is parallel to AB. The triangles ABC and O₁O₂M are related by a dilation."]
@view scale [layers=main,-rays,-top,small,meet,-strips,-finish] [ask="Why is this a genuine dilation with a finite centre Q? Which three lines must pass through Q?"] [note="O₁O₂ is the sum of the two small radii and is shorter than AB. Indeed, if their sum were 2R both would coincide with the large circle. Thus the ratio differs from one. The joins AO₁, BO₂, CM = t all pass through Q."]
@view six [layers=main,rays,-top,-small,meet,strips,-finish] [ask="To put Q on EF, try Pappus on A,O,B and O₂,D,O₁. Match each of the three pairs of cross joins to a point."] [note="For A,O against O₂,D we get AD ∩ OO₂ = F. For O,B against D,O₁ we get OO₁ ∩ BD = E. For A,B against O₂,O₁ we get AO₁ ∩ BO₂ = Q. Pappus gives E,F,Q collinear."]
@view result [layers=main,-rays,-top,-small,meet,-strips,finish] [ask="What was the purpose of the extra triangle if Pappus was available from the start?"] [note="Pappus locates AO₁ ∩ BO₂ on EF. To put that same point on the fourth line t we needed the orthocentre and the dilation, which supplied a third pair of corresponding vertices."]
# Three tangent circles and a diameter

O_1 = (-3, 0)
O_2 = (2, 0)
D = on(segment(O_1, O_2), 3/5)
ω_1 = circle(O_1, D) [color=blue]
ω_2 = circle(O_2, D) [color=teal]
R = 7
O = intersect(circle(O_1, R-dist(O_1, D)), circle(O_2, R-dist(O_2, D)), orient(+)) [layers=rays]
ω = circle(O, R) [color=gray, label="ω"]
E = intersect(line(O, O_1), ω, near(O_1))
F = intersect(line(O, O_2), ω, near(O_2))
t = tangent(D, ω_1) [color=purple, label="t"]
m = perp(O, t) [color=gray]
A = intersect(m, ω, same_side(O_1, t))
B = intersect(m, ω, other(A))
a = line(A, O_1) [color=blue, layers=meet]
b = line(B, O_2) [color=teal, layers=meet]
v = line(E, F) [color=purple, layers=finish]

be = segment(B, E) [color=blue, layers=rays]
af = segment(A, F) [color=teal, layers=rays]

C = intersect(line(A, E), line(B, F)) [color=orange, layers=top]
ca = segment(C, A) [color=orange, layers=top]
cb = segment(C, B) [color=orange, layers=top]
aux = diameter_circle(C, D) [color=orange, dash=dashed, layers=top]

M = midpoint(C, D) [color=orange, layers=small]
small = polygon(O_1, O_2, M) [color=purple, layers=small]

Q = intersect(a, b) [color=purple, layers=meet]

oe = segment(O, E) [color=blue, layers=strips]
of = segment(O, F) [color=teal, layers=strips]
od = line(O_1, O_2) [color=purple, dash=dashed, layers=strips]

claim collinear(B, D, E)
claim collinear(A, D, F)
claim on(C, t)
claim on(Q, t)
claim on(Q, v)
