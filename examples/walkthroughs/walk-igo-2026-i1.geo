@version 2
@writeup "## IGO 2026 Intermediate P1\n\nLet $\\omega$ be a circle with center $O$ and $C$ be a point on $\\omega$. Let a circle passing through $O$ intersect $\\omega$ at two distinct points $A$ and $B$. Prove that if the line $BC$ meets the circumcircle of triangle $OAB$ again at $E$, and $AB$ meets the line $OE$ at $P$, then the circumcircle of triangle $EPC$ is tangent to the line $OC$.\n"
@title "IGO 2026 Intermediate P1 · Move the power calculation from P to O"
@layer radii [visible=false]
@layer secant [visible=false]
@layer goal [visible=false]
@layer normal [visible=false]
@view read [layers=main,-radii,-secant,-goal,-normal] [ask="P lies on the common chord line AB. Which two powers at P must be equal?"] [note="For both original circles, the power at P is the signed product PA·PB. A common chord gives us a way to move between a formula using the centre O and one using the two intersections O and E."]
@view compare [layers=main,radii,-secant,-goal,-normal] [ask="Write R=OC and use coordinates p,e for P,E on the line from O. How does the secant compare with the power p²−R² for ω?"] [note="Use directed lengths on OE, measuring coordinates from O. If P and E have coordinates p and e, the signed product along POE is (−p)(e−p). This works even when a secant product is negative."]
@view cancel [layers=main,-radii,secant,-goal,-normal] [ask="At P we get p²−R²=(−p)(e−p). What cancels, and whose power could the remaining product be?"] [note="Cancelling p² gives pe=R². The points E and P now appear as intersections on a line from O. So the power of O with respect to the target circle through E,P,C is R²."]
@view shift [layers=main,-radii,secant,goal,-normal] [ask="The power of O for (EPC) equals OC². If line OC meets that circle again at Z, where must Z lie?"] [note="Orient OC towards C. We have OC·OZ=OC², so OZ=OC in directed lengths. The two intersections are the same point. Thus line OC is tangent to the circle at C."]
@view check [layers=main,radii,-secant,goal,normal] [ask="Why does this prove tangency even if we do not know which of P and E lies closer to O?"] [note="All secant products were directed. The conclusion pe>0 forces P and E to lie on the same side of O, but either order works. Another check is that the centre of (EPC) lies on the perpendicular to OC at C."]
# A circle through the center and a secant through B

O = (0, 0)
ω = circle(O, 5) [color=blue, label="ω"]
C = on(ω, 346)
A = on(ω, 57)
B = on(ω, 308)
u = circumcircle(O, A, B) [color=teal]
E = intersect(u, line(B, C), other(B))
b = segment(B, E)
a = segment(A, B)
e = segment(O, E)
P = intersect(line(A, B), line(O, E))
v = circumcircle(E, P, C) [color=purple, layers=goal]
l = line(O, C) [color=gray]

oa = segment(O, A) [color=orange, layers=radii]
oc = segment(O, C) [color=orange, layers=radii]
claim OA = OC

op = line(O, P) [color=orange, layers=secant]
ab = line(A, B) [color=teal, layers=secant]
claim collinear(O, E, P)

claim tangent(OC, v)

J = center(v) [color=purple, layers=normal]
jc = segment(J, C) [color=purple, layers=normal]
claim perpendicular(JC, OC)
