@version 2
@writeup "## EGMO 2026 P5\n\nLet $ABC$ be an acute triangle with $AC > AB$. Denote by $\\omega$ its circumcircle and by $O$ its circumcentre. Let $K$ be the intersection of the tangents to $\\omega$ at $B$ and $C$. Circle $ABK$ intersects line $BC$ again at $Z \\neq B$. Let $L$ be the midpoint of $KZ$. Let $X$ be the intersection of lines $KZ$ and $AB$. Let $V$ be the point on circle $ABL$ on the same side of $BC$ as $A$ such that $OV$ is perpendicular to $KZ$. Prove that $LV$ is perpendicular to $CX$.\n"
@title "EGMO 2026 P5 · Two matching projections"
@layer base [visible=false]
@layer foot [visible=false]
@layer secant [visible=false]
@layer span [visible=false]
@layer half [visible=false]
@layer target [visible=false]
@view step_1 [layers=main,-base,-foot,-secant,-span,-half,-target] [ask="Let N be the midpoint of BC. Where is K relative to BC, and why must Z lie beyond C?"] [note="Write α,β,γ for the angles at A,B,C. Since ABC is acute, K is across BC from A on its perpendicular bisector. The tangent angle is ∠CBK = α. Thus ∠ABK = β + α < 180°, with C and K on the same side of AB. Now ∠AKB = γ − ∠BAK < ∠ACB. So C is inside circle ABK, and ray BC exits it at Z beyond C."]
@view step_2 [layers=main,base,-foot,-secant,-span,-half,-target] [ask="Measure along KZ with K at 0 and Z at 1. How do the powers of K and Z in ω add to 1?"] [note="Use KZ as unit. The tangent gives power KB² = KN² + NB². At Z the power is ZB·ZC = ZN² − NB² by symmetry. The sum is KN² + ZN² = KZ² = 1. Write h = KB², so both h and 1 − h are positive."]
@view step_3 [layers=main,base,foot,-secant,-span,-half,-target] [ask="Let H be the foot from O to KZ. What does the power of a moving point at coordinate t tell us about H?"] [note="If H has coordinate u, the power in ω is (t − u)² + OH² − OB² = t² − 2ut + h. At t = 1 this gives 1 − 2u + h = 1 − h. Hence u = h and H lies strictly between K and Z, below BC."]
@view step_4 [layers=main,-base,foot,secant,-span,-half,-target] [ask="X has coordinate x. It has equal powers in ω and (ABK). Which equation in x and h follows?"] [note="The two circles share the secant AB. Their powers at X are x² − 2hx + h and x(x − 1), so (2h − 1)x = h. In particular h and x both differ from 1/2. Since L has coordinate 1/2, look for a factorization using x − 1/2."]
@view step_5 [layers=main,-base,foot,secant,span,-half,-target] [ask="Why does (x − 1/2)(x − h) = x(x − 1) put H on (ABL)? Which diameter now appears?"] [note="The factorization follows by expanding and using (2h − 1)x = h. The right side is XA·XB in directed lengths. Thus H is the second intersection of XL with (ABL). The line OV is the perpendicular through H, and V is different from H by the side condition. Therefore ∠LHV is right, making LV a diameter."]
@view step_6 [layers=main,-base,foot,-secant,span,half,-target] [ask="LV is a diameter. Why does the power of Z put the midpoint D of ZC on the same circle?"] [note="We have ZL·ZH = (1 − h)/2 = ZB·ZC/2. So on the ray from Z through B, the second intersection of (ABL) is D with ZD = ZC/2. Hence ∠LDV is right. Also LD is the midline of triangle ZKC, so vector LD is half of vector KC."]
@view step_7 [layers=main,-base,foot,-secant,span,half,target] [ask="Project LV onto KC and KX using dot products. Why do the two products both equal h/2?"] [note="As DV ⟂ LD, we have LV·KC = 2 LV·LD = 2LD² = KC²/2 = h/2 in vectors. The projection of LV on the oriented unit line KZ is h − 1/2, since V projects to H. Thus LV·KX = x(h − 1/2) = h/2. Subtracting yields LV·CX = 0, exactly LV ⟂ CX. The midpoint L supplied the same factor 1/2 in both calculations."]
# Paired tangents and a midpoint on a secant

A = (-3.3, 6.7)
B = (-4, 0)
C = (4, 0) [label_angle=270]
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = circumcenter(A, B, C)
K = intersect(perp(B, line(O, B)), perp(C, line(O, C)))
u = circumcircle(A, B, K) [color=teal]
Z = intersect(u, line(B, C), other(B))
L = midpoint(K, Z) [label_angle=90]
X = intersect(line(K, Z), line(A, B))
v = circumcircle(A, B, L) [color=purple]
V = intersect(v, perp(O, line(K, Z)), same_side(A, line(B, C))) [label_angle=15, label_dist=15]
s = segment(B, K)
t = segment(C, K)
a = segment(X, Z) [color=gray]
b = segment(B, Z) [color=gray]
c = segment(X, A) [color=gray]
h = segment(O, V) [color=gray, dash=dashed]
p = segment(L, V) [color=orange, layers=target]
q = segment(C, X) [color=orange, layers=target]

N = midpoint(B, C) [color=orange, layers=base]
c_KN = segment(K, N) [color=orange, layers=base]
c_NZ = segment(N, Z) [color=orange, layers=base]

H = foot(O, K, Z) [color=teal, layers=foot]
c_OH = segment(O, H) [color=teal, layers=foot]
r_OHZ = mark_right(O, H, Z) [color=teal, layers=foot]

ex_XA = segment(X, A) [color=orange, layers=secant]
ex_XZ = segment(X, Z) [color=orange, layers=secant]

c_LV = segment(L, V) [color=purple, layers=span]
c_VH = segment(V, H) [color=purple, layers=span]

D = midpoint(Z, C) [color=blue, layers=half]
c_LD = segment(L, D) [color=blue, layers=half]
c_DV = segment(D, V) [color=blue, layers=half]
c_KC = segment(K, C) [color=blue, layers=half]
r_LDV = mark_right(L, D, V) [color=blue, layers=half]
