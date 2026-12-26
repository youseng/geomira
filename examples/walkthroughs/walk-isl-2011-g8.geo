@version 2
@writeup "## ISL 2011 G8\n\nLet $ABC$ be an acute triangle with circumcircle $\\omega$. Let $t$ be a tangent line to $\\omega$. Let $t_a$, $t_b$, and $t_c$ be the lines obtained by reflecting $t$ in the lines $BC$, $CA$, and $AB$, respectively.\n\nShow that the circumcircle of the triangle determined by the lines $t_a$, $t_b$, and $t_c$ is tangent to the circle $\\omega$.\n"
@title "ISL 2011 G8 · Finding the centre of a dilation with complex coordinates"
@layer tangency [visible=true]
@layer originPt [visible=false]
@layer tImage [visible=false]
@layer normal [visible=false]
@layer corner [visible=false]
@layer squares [visible=false]
@layer altitude [visible=false]
@layer links [visible=false]
@layer finish [visible=false]
@view unit [layers=main,tangency,-originPt,-tImage,-normal,-corner,-squares,-altitude,-links,-finish] [ask="Put ω on the complex unit circle, T = 1, and write z* for the conjugate. Which reflection fixes b and c, the coordinates of B and C?"] [note="The reflection is z ↦ b + c − bc z*. It reverses orientation and preserves distances since |bc| = 1. Substitution fixes b and c because b* = 1/b and c* = 1/c. Apply the same pattern to each side."]
@view lines [layers=main,tangency,originPt,tImage,normal,-corner,-squares,-altitude,-links,-finish] [ask="On t, z + z* = 2. For its reflection in AB, substitute a + b − ab z* for z. What equation results after multiplying by ab?"] [note="A reflection is its own inverse. Substitution yields z + a²b² z* = (a + b)(1 + ab) − 2ab. The reflected line passes through T′, the image of T. The reflection in AC passes through T″ and uses c in place of b. The lines meet at X."]
@view intersect [layers=main,tangency,-originPt,tImage,-normal,corner,-squares,-altitude,-links,-finish] [ask="At X we get x + a²b² x* = (a + b)(1 + ab) − 2ab. Subtract the version with c in place of b. Can you solve for x?"] [note="The subtraction gives a²(b + c)x* = (1 − a)² + a(b + c). Conjugating then gives x = a + bc(1 − a)²/(b + c). Acuteness rules out b + c = 0, since BC is no diameter. We will turn this asymmetric expression into a common affine map."]
@view factor [layers=main,tangency,-originPt,tImage,-normal,corner,-squares,-altitude,-links,-finish] [ask="x = a + bc(1 − a)²/(b + c). Put s = a + b + c, q = ab + bc + ca, p = abc and D = (a + b)(b + c)(c + a). How does Dx factor?"] [note="In the expression for x, multiply by b + c first. We get a(b + c) + bc(1 − a)² = q − 2p + ap. The remaining factor (a + b)(a + c) equals a² + q. In the expansion replace a³ + qa by sa² + p from the cubic with roots a,b,c."]
@view affine [layers=main,tangency,originPt,-tImage,-normal,-corner,squares,-altitude,-links,-finish] [ask="Dx = (a² + q)(q − 2p + ap). Use a³ + qa = sa² + p, q = p s* and D = sq − p. Why is x a real multiple of a² plus a constant?"] [note="Expanding gives Dx = (q − 2p + ps)a² + (q − p)². Divide by D to get the real multiplier λ = (2 Re s − 2)/(|s|² − 1). By cycling the letters the same map takes a², b², c² to x, y, z. The squared unit numbers represent the reflections of T in OA, OB, OC. Here O is the origin."]
@view scale [layers=main,tangency,originPt,-tImage,-normal,-corner,squares,altitude,-links,-finish] [ask="The multiplier is λ = (2 Re s − 2)/(|s|² − 1). Why does the orthocentre s give 1 − λ = |s − 1|²/(|s|² − 1) < 0?"] [note="Since s − a = b + c is perpendicular to the chord BC and likewise for the other vertices, s is the orthocentre. It lies strictly inside the circumcircle by acuteness. Thus |s| < 1 and the displayed difference is negative, so λ > 1."]
@view fixed [layers=main,tangency,originPt,-tImage,-normal,-corner,squares,-altitude,links,-finish] [ask="With λ > 1, u ↦ λu + (q − p)²/D sends a²,b²,c² to x,y,z. What is its fixed point k? Why is |k| = 1?"] [note="The triangle is acute, so no two vertices are antipodal. Hence a²,b²,c² are three distinct points of the unit circle. Use D = p(|s|² − 1) and q − p = p(s* − 1). The fixed point is k = p(s* − 1)/(s − 1), of modulus 1. Thus this map is a dilation of factor λ about K on the unit circle."]
@view check [layers=main,-tangency,originPt,-tImage,-normal,-corner,-squares,-altitude,links,finish] [ask="We get k = p(s* − 1)/(s − 1) on ω. The dilation sends this circle to the circumcircle of XYZ. Why is contact internal?"] [note="The centres are O and its image O′ on the same ray from K, at distances 1 and λ. Since λ > 1, the distance between the centres is λ − 1, exactly the difference of the radii. They are distinct and internally tangent at K."]
# Reflections of a tangent in three sidelines

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω", label_angle=195, label_dist=9]
T = on(ω, 44) [layers=tangency]
t = tangent(T, ω) [color=gray, label="t", label_dist=10, layers=tangency]
t_a = reflect(t, line(B, C)) [color=teal]
t_b = reflect(t, line(C, A)) [color=teal]
t_c = reflect(t, line(A, B)) [color=teal]
X = intersect(t_b, t_c)
Y = intersect(t_c, t_a)
Z = intersect(t_a, t_b)
w = circumcircle(X, Y, Z) [color=purple, layers=finish]

O = center(ω) [label_angle=202.5, label_dist=14, layers=originPt]

T_1 = reflect(T, line(A, B)) [label="T′", layers=tImage]

ot = segment(O, T) [color=orange, layers=normal]
ab = segment(A, B) [color=orange, layers=normal]
tt = segment(T, T_1) [color=purple, layers=normal]

T_2 = reflect(T, line(A, C)) [label="T″", layers=corner]
tac = segment(T, T_2) [color=purple, dash=dashed, layers=corner]
tab = segment(T, T_1) [color=purple, dash=dashed, layers=corner]
xy = segment(X, Y) [color=orange, layers=corner]
xz = segment(X, Z) [color=orange, layers=corner]

U = reflect(T, line(O, A)) [label="a²", layers=squares]
V = reflect(T, line(O, B)) [label="b²", layers=squares]
W = reflect(T, line(O, C)) [label="c²", layers=squares]
uvw = polygon(U, V, W) [color=orange, layers=squares]

H = orthocenter(A, B, C) [layers=altitude]
ha = segment(A, H) [color=gray, layers=altitude]
hb = segment(B, H) [color=gray, layers=altitude]
hc = segment(C, H) [color=gray, layers=altitude]

K = intersect(line(X, U), line(Y, V)) [layers=links]
kx = segment(K, X) [color=orange, layers=links]
ky = segment(K, Y) [color=orange, layers=links]
kz = segment(K, Z) [color=orange, layers=links]

O_1 = center(w) [label="O′", label_angle=335, label_dist=9, layers=finish]
ko = segment(K, O_1) [color=gray, dash=dashed, layers=finish]
