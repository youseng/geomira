@version 2
@writeup "## APMO 2020 P1\n\nLet $\\Gamma$ be the circumcircle of $\\triangle ABC$. Let $D$ be a point on the side $BC$. The tangent to $\\Gamma$ at $A$ intersects the parallel line to $BA$ through $D$ at point $E$. The segment $CE$ intersects $\\Gamma$ again at $F$. Suppose $B, D, F, E$ are concyclic. Prove that $AC, BF, DE$ are concurrent.\n"
@title "APMO 2020 P1 · Use the tangent twice"
@layer chase [visible=false]
@layer base [visible=false]
@layer circle [visible=false]
@layer name [visible=false]
@layer end [visible=false]
@view force [layers=main,-chase,-base,-circle,-name,-end] [ask="The same angle at F can be read on two different circles. Which angles at A and D represent the turn from FB to FC?"] [note="Use directed line angles modulo 180°. Since E,F,C lie on a line and the two circles share B and F, we have (FB,FC) = (AB,AC) and (FB,FE) = (DB,DE)."]
@view equal [layers=main,chase,-base,-circle,-name,-end] [ask="Parallelism gives (DB,DE) = (BC,BA). What does (AB,AC) = (BC,BA) say about the original triangle?"] [note="The ordinary interior angles CAB and CBA are equal, so CA = CB. This is a consequence of the hypotheses. We can now use the tangent at A."]
@view target [layers=main,-chase,base,-circle,name,-end] [ask="Set T = AC ∩ DE. Which pair of angles in triangle ATE might be equal because TE is parallel to AB?"] [note="By the tangent–chord theorem (AT,AE) = (BC,BA). Meanwhile (TE,TA) = (AB,AC). They agree by the first step. Thus triangle ATE has equal base angles at A and T and EA = ET."]
@view power [layers=main,-chase,base,circle,name,-end] [ask="Since ET² = EA² = EC · EF, what is the role of ET for circle CFT?"] [note="The converse tangent–secant theorem tells us that ET is tangent at T. This is a second circle from which to read the direction of TF."]
@view close [layers=main,-chase,-base,circle,name,end] [ask="Read (TF, FC) using the tangent at T. Where have we already met that angle?"] [note="The tangent–chord theorem gives (FT,FC) = (TE,TC) = (AB,AC) = (FB,FC). Thus B,F,T are collinear. The target T was already on both AC and DE, so the three lines concur."]
# A tangent and a parallel through the base

B = (-4, 0)
C = (4, 0)
A = on(circle(C, B), 137)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ", label_angle=0, label_dist=8]
D = on(segment(B, C), 2/5)
t = tangent(A, Γ) [color=gray]
u = parallel(D, line(B, A)) [color=teal]
E = intersect(t, u) [label_angle=340, label_dist=11]
s_1 = segment(C, E)
F = intersect(s_1, Γ, other(C))
w = circumcircle(B, D, E) [color=teal, dash=dashed]
g = line(A, C) [color=purple, layers=end]
h = line(B, F) [color=purple, layers=end]
T = intersect(line(A, C), u) [layers=name]

fb = segment(F, B) [color=orange, layers=chase]
ac = segment(A, C) [color=orange, layers=chase]

ea = segment(E, A) [color=orange, layers=base]
et = segment(E, T) [color=orange, layers=base]
at = segment(A, T) [color=teal, layers=base]

otherRing = circumcircle(C, F, T) [color=purple, layers=circle]
tf = segment(T, F) [color=purple, layers=circle]

claim AC = BC
claim EA = ET
claim tangent(otherRing, u)
claim collinear(B, F, T)
claim g, h, u concurrent
