@version 2
@writeup "## ISL 2018 G7\n\nLet $O$ be the circumcentre, and $\\Omega$ be the circumcircle of an acute-angled triangle $ABC$. Let $P$ be an arbitrary point on $\\Omega$, distinct from $A$, $B$, $C$, and their antipodes in $\\Omega$. Denote the circumcentres of the triangles $AOP$, $BOP$, and $COP$ by $O_A$, $O_B$, and $O_C$, respectively. The lines $\\ell_A$, $\\ell_B$, and $\\ell_C$ perpendicular to $BC$, $CA$, and $AB$ pass through $O_A$, $O_B$, and $O_C$, respectively.\n\nProve that the circumcircle of the triangle formed by $\\ell_A$, $\\ell_B$, and $\\ell_C$ is tangent to the line $OP$.\n"
@title "ISL 2018 G7 · Guess the tangent point before chasing angles"
@layer axis [visible=false]
@layer small [visible=false]
@layer chain [visible=false]
@layer rays [visible=false]
@layer align [visible=false]
@layer tangent [visible=false]
@view read [layers=main,-axis,-small,-chain,-rays,-align,-tangent] [ask="Call the new corners X, Y, Z opposite A, B, C. Which point on OP might be the contact? Where are the three small circumcentres?"] [note="Let X be the intersection of the perpendiculars through O_B and O_C, with Y and Z defined cyclically. Test P. The three centres are all equidistant from O and P, so they lie on the perpendicular bisector of OP."]
@view mirror [layers=main,axis,-small,-chain,-rays,-align,-tangent] [ask="Reflect P to O in the line of centres. How does this turn the angle between PO_A and PO_B into one between two original chords?"] [note="Use directed line angles modulo 180°. Reflection reverses the order, so (PO_A,PO_B) = (OO_B,OO_A). Since OO_B is perpendicular to PB and OO_A to PA, the last angle is (PB,PA)."]
@view circles [layers=main,axis,small,-chain,-rays,-align,-tangent] [ask="(PB,PA) = (CB,CA) = (ZO_A,ZO_B). Which four points are cyclic? Repeat for Y."] [note="The angle at P equals that at Z, so P,Z,O_A,O_B are cyclic. Likewise P,Y,O_A,O_C are cyclic. These two small circles let us transfer information between two corners of the large triangle."]
@view transfer [layers=main,axis,small,chain,-rays,-align,-tangent] [ask="Compare (ZX,ZP) and (YX,YP). Transfer both to O_A. Why are the two resulting angles identical?"] [note="The first becomes (O_AO_B,O_AP) and the second (O_AO_C,O_AP). The centres are collinear, so the angles agree. Thus X,Y,Z,P are cyclic. To prove tangency, compare (OP,PX) and (ZP,ZX)."]
@view ray [layers=main,axis,small,-chain,rays,-align,-tangent] [ask="Turn (ZP,ZX) into (PO_A,O_AO_B). Why is this (PA,AO)? Which original vertex must lie on ZP?"] [note="The line O_AO_B is perpendicular to OP and PO_A is normal to the tangent at P of circle AOP. Tangent–chord gives (PO_A,O_AO_B) = (PA,AO). Now AO is normal to the tangent of Ω at A, so (PA,AO) = (CP,ZX) since ZX ⟂ CA and ∠(PA,tangent at A) = ∠(CP,CA). Thus ZP is CP."]
@view cycle [layers=main,-axis,-small,-chain,rays,align,-tangent] [ask="Cycling gives X, P, A collinear. Since OA = OP, how does this identify the tangent at P?"] [note="We have (OP,PX) = (OP,PA) = (PA,AO) = (ZP,ZX). These are exactly the tangent–chord angles for chord PX on circle XYZ. These are directed line angles. On this drawing the two ordinary marked angles add to 180°."]
@view finish [layers=main,-axis,-small,-chain,-rays,align,tangent] [ask="OP is tangent at P. Which part of the proof needed all three circumcentres on a single line?"] [note="Two cyclic quadrilaterals initially gave different angles at O_A. The single line made those angles equal. Without it we would have had no reason for P to lie on the target circle. Approach a coincident auxiliary through nearby positions of P, provided the three lines still form a nondegenerate triangle. Three concurrent lines would give no target circumcircle."]
# Circumcentres around a point on a circle

A = (-1, 8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
O = center(Ω)
P = on(Ω, 200)
s_1 = segment(P, A) [color=gray, dash=dashed]
s_2 = segment(P, B) [color=gray, dash=dashed]
s_3 = segment(P, C) [color=gray, dash=dashed]
O_A = circumcenter(A, O, P)
O_B = circumcenter(B, O, P)
O_C = circumcenter(C, O, P)
a = perp(O_A, line(B, C)) [color=teal]
b = perp(O_B, line(C, A)) [color=teal]
c = perp(O_C, line(A, B)) [color=teal]
X = intersect(b, c)
Y = intersect(c, a)
Z = intersect(a, b)
u = circumcircle(X, Y, Z) [color=purple]
m = line(O, P) [color=blue]

midline = line(O_A, O_B) [color=orange, layers=axis]
ap = segment(O_A, P) [color=orange, layers=axis]
bp = segment(O_B, P) [color=orange, layers=axis]
ao = segment(O_A, O) [color=purple, layers=axis]
bo = segment(O_B, O) [color=purple, layers=axis]

zsmall = circumcircle(O_A, O_B, P) [color=orange, dash=dashed, layers=small]
ysmall = circumcircle(O_A, O_C, P) [color=purple, dash=dashed, layers=small]

zp = segment(Z, P) [color=orange, layers=chain]
yp = segment(Y, P) [color=purple, layers=chain]
yz = segment(Y, Z) [color=blue, layers=chain]

helper = circle(O_A, P) [color=orange, dash=dashed, layers=rays]
rad = segment(A, O) [color=orange, layers=rays]
paz = line(P, C) [color=purple, layers=rays]

pax = line(P, A) [color=orange, layers=align]
pby = line(P, B) [color=orange, layers=align]
pcz = line(P, C) [color=orange, layers=align]

pzx = mark_angle(P, Z, X) [color=purple, layers=tangent]
opx = mark_angle(O, P, X) [color=purple, layers=tangent]

claim concyclic(P, Z, O_A, O_B)
claim concyclic(P, Y, O_A, O_C)
claim on(P, u)
claim collinear(C, P, Z)
claim collinear(A, P, X)
claim tangent(u, OP)
