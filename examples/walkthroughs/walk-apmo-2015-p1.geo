@version 2
@writeup "## APMO 2015 P1\n\nLet $ABC$ be a triangle, and let $D$ be a point on side $BC$. A line through $D$ intersects side $AB$ at $X$ and ray $AC$ at $Y$. The circumcircle of triangle $BXD$ intersects the circumcircle $\\omega$ of triangle $ABC$ again at point $Z \\neq B$. The lines $ZD$ and $ZY$ intersect $\\omega$ again at $V$ and $W$, respectively. Prove that $AB=VW$.\n"
@title "APMO 2015 P1 · Read one chord on a third circle"
@layer chords [visible=false]
@layer transfer [visible=false]
@layer third [visible=false]
@layer goal [visible=false]
@view goal [layers=main,-chords,-transfer,-third,-goal] [ask="Which angle at Z sees VW? Express its sides using the two given intersections D and Y."] [note="Throughout, use directed angles between lines modulo 180°. The turn (ZV,ZW) equals (ZD,ZY). We want to compare it to (CB,CA), which sees the chord BA on ω."]
@view find [layers=main,chords,-transfer,-third,-goal] [ask="Because B,C,D are aligned and A,C,Y are aligned, what extra circle would do the entire transfer?"] [note="It would suffice to put C,D,Y,Z on one circle. Then (ZD,ZY) would equal (CD,CY). Use the transversal through D and Y to search for that circle."]
@view transversal [layers=main,-chords,transfer,-third,-goal] [ask="Replace DY by DX in (DZ,DY). Which angle on the smaller circle equals (DZ,DX)?"] [note="As B,X,D,Z are cyclic, the chord ZX gives (DZ,DX) = (BZ,BX). Replace BX by BA and move the angle onto the large circle."]
@view join [layers=main,-chords,transfer,third,-goal] [ask="On ω we have (BZ,BA) = (CZ,CA). Which collinearity completes the cyclicity criterion?"] [note="Since CA and CY lie on the same line, (DZ,DY) = (CZ,CY). Hence C,D,Y,Z are concyclic. This is the Miquel point of the three triangles cut by the transversal."]
@view return [layers=main,chords,-transfer,third,goal] [ask="Now (ZV,ZW) = (CD,CY) = (CB,CA). Why does this give a length equality even when ordinary angles are supplementary?"] [note="All four chord endpoints belong to ω. The chord lengths are twice its radius times the absolute sine of the corresponding angle. Supplementary angles have equal sine, giving VW = AB."]
# Two circumcircles and a transversal

A = (-1, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = on(segment(B, C), 39/50)
X = on(segment(A, B), 13/25)
Y = intersect(line(D, X), ray(A, C))
s_1 = segment(X, Y) [color=teal]
s_2 = segment(C, Y)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
u = circumcircle(B, X, D) [color=teal]
Z = intersect(u, ω, other(B))
V = intersect(line(Z, D), ω, other(Z))
W = intersect(line(Z, Y), ω, other(Z))
s_3 = segment(Z, V) [color=gray]
s_4 = segment(Z, Y) [color=gray]
s_5 = segment(V, W) [color=purple, layers=goal]

ab = segment(A, B) [color=orange, layers=chords]
zv = segment(Z, V) [color=teal, layers=chords]
zw = segment(Z, W) [color=teal, layers=chords]

bz = segment(B, Z) [color=orange, layers=transfer]
cz = segment(C, Z) [color=orange, layers=transfer]
zd = segment(Z, D) [color=teal, layers=transfer]

newRing = circumcircle(C, D, Z) [color=orange, dash=dashed, layers=third]

claim on(Y, newRing)
claim AB = VW
