@version 2
@writeup "## USA TSTST 2024 P4\n\nLet $ABCD$ be a quadrilateral inscribed in a circle with center $O$ and $E$ be the intersection of segments $AC$ and $BD$. Let $\\omega_1$ be the circumcircle of $ADE$ and $\\omega_2$ be the circumcircle of $BCE$. The tangent to $\\omega_1$ at $A$ and the tangent to $\\omega_2$ at $C$ meet at $P$. The tangent to $\\omega_1$ at $D$ and the tangent to $\\omega_2$ at $B$ meet at $Q$. Show that $OP = OQ$.\n"
@title "USA TSTST 2024 P4 · Reflect two intersections onto the same point"
@layer first [visible=true]
@layer second [visible=true]
@layer left [visible=false]
@layer right [visible=false]
@layer r [visible=false]
@layer links [visible=false]
@view read [layers=main,first,second,-left,-right,-r,-links] [ask="A reflection through O preserves distances from O. Which axis interchanges the contact points A and C?"] [note="Use the perpendicular bisector of AC. Its reflection fixes O and exchanges A with C. The test for two lines to correspond is that they make opposite directed angles with AC, taken modulo 180°."]
@view ac [layers=main,first,-second,left,-right,-r,-links] [ask="The AC bisector sends A to C. Use the tangent at A and then the outer circle. Which line through C is the image of AP?"] [note="∠PAC=∠PAE=∠ADE by the tangent–chord theorem. Now ∠ADE=∠ADB=∠ACB by cyclicity. Reflection reverses the angle, so AP maps to CB."]
@view meet [layers=main,first,-second,left,-right,r,-links] [ask="AP reflects to CB. Does CP reflect to AD? Where does that put the image R of P?"] [note="The second tangent gives ∠PCA=∠CBE=∠CBD=∠CAD, so CP maps to AD. Consequently R is BC∩AD. The intersection exists because the two original tangents meet at P."]
@view bd [layers=main,-first,second,-left,right,r,-links] [ask="So OP=OR. Now reflect across the BD bisector. Which two outer chords determine the image of Q?"] [note="At D we have ∠QDB=∠DAE=∠DAC=∠DBC, so DQ maps to BC. At B we have ∠QBD=∠BCE=∠BCA=∠BDA, so BQ maps to AD. Thus Q also maps to R."]
@view join [layers=main,-first,-second,-left,-right,r,links] [ask="Both axes fix O and both images are R. What equality follows, and what motion takes P directly to Q?"] [note="We have OP=OR=OQ. The composition of reflection first across the AC bisector and then across the BD bisector is a rotation about O through twice the directed angle between those axes."]
# Two pairs of tangents in a cyclic quadrilateral
# Source: https://web.evanchen.cc/exams/TSTST-2024.pdf

O = (0, 0)
w = circle(O, 4) [color=gray]
A = on(w, 91)
B = on(w, 137)
C = on(w, 213)
D = on(w, 357)
q = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
E = intersect(ac, bd)
ω_1 = circumcircle(A, D, E) [color=blue, label="ω_1"]
ω_2 = circumcircle(B, C, E) [color=teal]
name = text(on(ω_2, 146), "ω_2") [color=teal, label_angle=146, label_dist=18]
P = intersect(tangent(A, ω_1), tangent(C, ω_2))
Q = intersect(tangent(D, ω_1), tangent(B, ω_2))
ap = segment(A, P) [color=blue, layers=first]
cp = segment(C, P) [color=teal, layers=first]
dq = segment(D, Q) [color=blue, layers=second]
bq = segment(B, Q) [color=teal, layers=second]
op = segment(O, P) [color=purple, layers=links]
oq = segment(O, Q) [color=purple, layers=links]

m = perp_bisector(A, C) [color=orange, dash=dashed, layers=left]

n = perp_bisector(B, D) [color=orange, dash=dashed, layers=right]

R = intersect(line(A, D), line(B, C)) [color=orange, layers=r]
ra = segment(R, A) [color=orange, layers=r]
rb = segment(R, B) [color=orange, layers=r]
claim AP = CR
claim CP = AR
claim DQ = BR
claim BQ = DR

orr = segment(O, R) [color=orange, layers=links]
claim OP = OR
claim OR = OQ
