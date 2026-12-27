@version 2
@writeup "## China TST 2018 P21\n\nIn isosceles $\\triangle ABC$, $AB=AC$, points $D,E,F$ lie on segments $BC,AC,AB$ such that $DE\\parallel AB$, $DF\\parallel AC$. The circumcircle of $\\triangle ABC$ $\\omega_1$ and the circumcircle of $\\triangle AEF$ $\\omega_2$ intersect at $A,G$. Let $DE$ meet $\\omega_2$ at $K\\neq E$. Points $L,M$ lie on $\\omega_1,\\omega_2$ respectively such that $LG\\perp KG, MG\\perp CG$. Let $P,Q$ be the circumcenters of $\\triangle DGL$ and $\\triangle DGM$ respectively. Prove that $A,G,P,Q$ are concyclic.\n"
@title "China TST 2018 P21 · Two centres reflected across the same axis"
@layer chords [visible=true]
@layer axes [visible=false]
@layer bisectors [visible=false]
@layer links [visible=false]
@layer left [visible=false]
@layer rightPair [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,chords,-axes,-bisectors,-links,-left,-rightPair,-goal] [ask="Put the vector origin at A. If AE = t·AC, what are E,F,D? Why might EF be parallel to the common chord AG?"] [note="The parallels give E = tC, F = (1−t)B and D = E+F. Put s = AB² = AC² and let O,I be the centres of the two circles. For any point Z on either circle through the origin we have |Z|² = 2O·Z or 2I·Z respectively. Compare these equations along the vector E−F."]
@view step_2 [layers=main,-chords,axes,-bisectors,-links,-left,-rightPair,-goal] [ask="Why do D,2O and 2I have equal dot products with E−F? What do we get by projecting all three vectors onto EF’s direction?"] [note="D·(E−F) = |E|²−|F|² = (2t−1)s. The same value follows for 2O from 2O·B = 2O·C = s and for 2I from its circle equation. The common projection is on both circles, hence is G. Indeed t = 1/2 would make EF perpendicular to AO and the circles tangent at A by symmetry. Thus AG ∥ EF and DG ⟂ AG."]
@view step_3 [layers=main,-chords,-axes,bisectors,-links,-left,-rightPair,-goal] [ask="Why must P and Q lie on EF? Reset coordinates with G = (0,0), A = (1,0), D = (0,2h). Where are E,F,O,I?"] [note="The midpoints of EF and AD coincide. Since DG ⟂ AG and EF ∥ AG, EF bisects DG perpendicularly. Thus P = (p,h) and Q = (q,h). Write E = (x,h), F = (1−x,h), O = (1/2,o), I = (1/2,j). The common target is p+q = 1, making A,G and P,Q symmetric pairs across the same line."]
@view step_4 [layers=main,-chords,axes,-bisectors,links,-left,-rightPair,-goal] [ask="How do LG ⟂ KG and MG ⟂ CG express p−1/2 and q−1/2 using the directions GK and GC?"] [note="O and P are on the perpendicular bisector of GL, and I and Q on that of GM. Thus P−O is parallel to GK and Q−I to GC, allowing zero vectors. We get p−1/2 = (h−o)Kₓ/Kᵧ and q−1/2 = (h−j)Cₓ/Cᵧ. Next we calculate those two ratios."]
@view step_5 [layers=main,-chords,axes,-bisectors,-links,left,-rightPair,-goal] [ask="Write K = (vx,(2−v)h) on DE. The circle through A,E,F,G has equation X²+Y² = X+2jY. How does its root v = 1 help?"] [note="The product of the two roots after substitution is 4h(h−j)/(x²+h²), so this is v for K. The equation at E gives 2jh = x²−x+h². Hence Kᵧ = 2hx(2x−1)/(x²+h²) and Kₓ/Kᵧ = 2(h−j)/(2x−1). Here x = 0 would force K = G, and 2x−1 = (1−2t)s ≠ 0 follows by subtracting AE² from AF² with s in the new scale."]
@view step_6 [layers=main,-chords,axes,-bisectors,-links,-left,rightPair,-goal] [ask="We have C = (1+(x−1)/t,h/t). How does the circle through A,B,C,G give Cₓ/Cᵧ = −2(h−o)/(2x−1)?"] [note="Substitute C into X²+Y² = X+2oY. Since (1−x)²+h² = t²s, this gives 2oh = x−1+ts. Thus 2h(h−o) = 2t²s−2(1−x)²−x+1−ts = (2x−1)(1−x−t), using (1−2t)s = 2x−1. Divide by h(2x−1) and use Cₓ/Cᵧ = (x+t−1)/h."]
@view step_7 [layers=main,-chords,axes,bisectors,links,-left,-rightPair,goal] [ask="What cancels when we add p−1/2 and q−1/2? How does the resulting reflection place all four points on one circle?"] [note="The terms are 2(h−o)(h−j)/(2x−1) and its negative. So p+q = 1. The circle through A,G,P has its centre on their common symmetry axis x = 1/2. Reflection therefore puts Q on it as well. Here h is nonzero because D lies strictly inside the chord BC while G lies on the circle."]
@view step_8 [layers=main,chords,-axes,bisectors,-links,-left,-rightPair,goal] [ask="As a check, what could coincide if ∠BAC were a right angle?"] [note="Then AEDF is a rectangle, so K = D and L = A since GL is perpendicular to GD. The second circle contains D,A,G,M, hence P = Q = I. The incidence conclusion still holds with the two labels at the same point. The argument never needed to divide by PQ."]
# Two circles in an isosceles triangle and two circumcenters
# Source: https://artofproblemsolving.com/community/c6h1615910p10101783
# Test 4, Day 1, Problem 3.

B = (-4, 0)
C = (4, 0)
A = on(ray(midpoint(B, C), rotate(C, midpoint(B, C), 90)), 61/40) [label_angle=65]
abc = polygon(A, B, C)
D = on(segment(B, C), 11/50)
E = intersect(line(A, C), parallel(D, line(A, B)))
F = intersect(line(A, B), parallel(D, line(A, C))) [label_angle=205, label_dist=17]
de = segment(D, E)
df = segment(D, F)
ω_1 = circumcircle(A, B, C) [color=blue, label="ω_1"]
ω_2 = circumcircle(A, E, F) [color=teal, label="ω_2", label_angle=50, label_dist=17]
G = intersect(ω_1, ω_2, other(A)) [label_angle=225]
K = intersect(ω_2, line(D, E), other(E)) [color=teal]
L = intersect(ω_1, perp(G, line(K, G)), other(G)) [color=blue, label_angle=90]
M = intersect(ω_2, perp(G, line(C, G)), other(G)) [color=teal]
lg = segment(L, G) [color=blue]
mg = segment(M, G) [color=teal]
kg = segment(K, G)
cg = segment(C, G)
dg = segment(D, G) [color=gray, dash=dashed, layers=chords]
dl = segment(D, L) [color=blue, dash=dashed, layers=chords]
dm = segment(D, M) [color=teal, dash=dashed, layers=chords]
P = circumcenter(D, G, L) [color=purple, label_angle=270]
Q = circumcenter(D, G, M) [color=purple, label_angle=145]

O = circumcenter(A, B, C) [color=blue, layers=axes]
I = circumcenter(A, E, F) [color=teal, layers=axes]
axes_AG = segment(A, G) [color=orange, layers=axes]
axes_EF = segment(E, F) [color=orange, layers=axes]
axes_OI = segment(O, I) [color=orange, layers=axes]

fixed_AG = segment(A, G) [color=orange, layers=bisectors]
fixed_DG = segment(D, G) [color=orange, layers=bisectors]
fixed_EF = segment(E, F) [color=orange, layers=bisectors]
r_AGD = mark_right(A, G, D) [color=teal, layers=bisectors]

pa_OP = segment(O, P) [color=blue, layers=links]
pa_GK = segment(G, K) [color=blue, layers=links]
pb_IQ = segment(I, Q) [color=teal, layers=links]
pb_GC = segment(G, C) [color=teal, layers=links]

first_GK = segment(G, K) [color=blue, layers=left]
first_ED = segment(E, D) [color=blue, layers=left]
first_OP = segment(O, P) [color=blue, layers=left]

second_GC = segment(G, C) [color=teal, layers=rightPair]
second_AC = segment(A, C) [color=teal, layers=rightPair]
second_IQ = segment(I, Q) [color=teal, layers=rightPair]

sym = perp_bisector(A, G) [color=gray, dash=dashed, layers=goal]
final = circumcircle(A, P, G) [color=purple, layers=goal]
