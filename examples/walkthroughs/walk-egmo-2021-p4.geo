@version 2
@writeup "## EGMO 2021 P4\n\nLet $ABC$ be a triangle with incentre $I$ and let $D$ be an arbitrary point on the side $BC$. Let the line through $D$ perpendicular to $BI$ intersect $CI$ at $E$. Let the line through $D$ perpendicular to $CI$ intersect $BI$ at $F$. Prove that the reflection of $A$ in the line $EF$ lies on the line $BC$.\n"
@title "EGMO 2021 P4 · Matching two shifts along the base"
@layer images [visible=false]
@layer feet [visible=false]
@layer start [visible=false]
@layer shifts [visible=false]
@layer finish [visible=false]
@view step_1 [layers=main,-images,-feet,-start,-shifts,-finish] [ask="Reflect A in BI and CI to get U and V. Where are U,V, and what distances from E and F do we know?"] [note="The bisectors reflect BA onto BC and CA onto CB, so U and V lie on the base line. F lies on BI and E on CI, giving FA = FU and EA = EV. We can find other points at these same distances by reflecting U and V along BC."]
@view step_2 [layers=main,images,-feet,-start,-shifts,-finish] [ask="Use BC as an oriented axis and let x(Z) be the coordinate of the foot of Z. Which point on BC is as far from F as A?"] [note="Reflect U in the perpendicular to BC through F. The result has coordinate 2x(F) − x(U) and is at distance FA from F. Likewise 2x(E) − x(V) works for E. If the coordinates agree, their common point is the desired reflection since it lies on BC and differs from A."]
@view step_3 [layers=main,images,feet,-start,-shifts,-finish] [ask="We want 2x(F) − x(U) = 2x(E) − x(V). Why try the auxiliary choice D = B first?"] [note="For this choice F becomes B. Let J be the corresponding position of E, where CI meets the perpendicular to BI at B. The latter line is the external bisector at B, so reflecting A across BJ gives the point on BC opposite U in B. Its coordinate is 2x(B) − x(U)."]
@view step_4 [layers=main,images,-feet,start,-shifts,-finish] [ask="Reflection in BJ sends A opposite U in B. Why is the resulting coordinate also 2x(J) − x(V)?"] [note="J lies on CI, so JV = JA. The reflected point on BC is distinct from V, since its distance from C is BC + AB > AC = CV. It is therefore the reflection of V across the perpendicular to BC through J. This gives 2x(B) − x(U) = 2x(J) − x(V)."]
@view step_5 [layers=main,-images,-feet,start,shifts,-finish] [ask="It remains to show x(E) − x(J) = x(F) − x(B). Put u,v along BI,CI with unit length. What do the two perpendiculars give?"] [note="Write the vectors JE = s v and BF = t u. As DE and BJ are perpendicular to u, taking dot products with u gives s(u·v) = BD·u, where BD is a vector. Likewise DF ⟂ v gives t(u·v) = BD·v. Here u·v is nonzero since ∠BIC = 90° + A/2."]
@view step_6 [layers=main,-images,feet,start,shifts,-finish] [ask="For a unit vector w along BC, why do s(v·w) and t(u·w) agree?"] [note="Write BD = d w. Then both projections equal d(u·w)(v·w)/(u·v). These are precisely x(E) − x(J) and x(F) − x(B). Thus the coordinates that agreed at D = B have shifted by the same amount and still agree."]
@view step_7 [layers=main,images,feet,-start,-shifts,finish] [ask="The common point on BC is as far from E and F as A is. Why does that make EF the mirror line?"] [note="Each of E and F lies on the perpendicular bisector of the segment joining A to that point. They are distinct since coincidence would force E = F = I and DI perpendicular to two different lines, impossible. This identifies the mirror line even when one projected shift is zero."]
# Perpendiculars to the bisectors through a variable point

A = (1, 8.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
base = segment(B, C)
D = on(base, 1/5)
b = line(B, I) [color=gray]
c = line(C, I) [color=gray]
E = intersect(perp(D, b), c)
F = intersect(perp(D, c), b)
u = segment(D, E) [color=teal]
v = segment(D, F) [color=teal]
a = line(E, F) [color=blue]
A' = reflect(A, a) [color=purple, layers=finish]
s = segment(A, A') [color=purple, dash=dashed, layers=finish]
l = line(B, C) [color=gray, dash=dashed]

U = reflect(A, b) [color=purple, layers=images]
V = reflect(A, c) [color=teal, layers=images]
c_AU = segment(A, U) [color=gray, layers=images]
c_AV = segment(A, V) [color=gray, layers=images]

K = foot(E, B, C) [color=teal, layers=feet]
L = foot(F, B, C) [color=purple, layers=feet]
c_EK = segment(E, K) [color=orange, layers=feet]
c_FL = segment(F, L) [color=orange, layers=feet]

J = intersect(c, perp(B, b)) [color=orange, layers=start]
c_BJ = segment(B, J) [color=orange, layers=start]

sh_JE = segment(J, E) [color=orange, layers=shifts]
sh_BF = segment(B, F) [color=orange, layers=shifts]

end_EX = segment(E, A') [color=teal, layers=finish]
end_FX = segment(F, A') [color=teal, layers=finish]
