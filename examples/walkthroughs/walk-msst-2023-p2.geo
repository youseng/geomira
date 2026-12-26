@version 2
@writeup "## Malaysian Squad Selection Test 2023 P2\n\nLet $ABC$ be a triangle with orthocenter $H$. Let $\\ell_b, \\ell_c$ be the reflection of lines $AB$ and $AC$ about $AH$ respectively. Suppose $\\ell_b$ intersect $CH$ at $P$, and $\\ell_c$ intersect $BH$ at $Q$. Prove that $AH, PQ, BC$ are concurrent.\n"
@title "Malaysian Squad Selection Test 2023 P2 · Look for a common slope from the foot"
@layer foot [visible=false]
@layer images [visible=false]
@layer guides [visible=false]
@layer focus [visible=false]
@layer compare [visible=false]
@layer result [visible=false]
@view read [layers=main,-foot,-images,-guides,-focus,-compare,-result] [ask="Where must the three lines meet? Let M be the foot of A on BC. Why use M as the origin and MA as a unit?"] [note="AH and BC already meet at M, so the task is to prove M,P,Q collinear. Take M=(0,0) and A=(0,1). The altitude is now the vertical axis, so reflection changes only the first coordinate."]
@view mirror [layers=main,foot,images,-guides,-focus,-compare,-result] [ask="Write B=(b,0) and C=(c,0), allowing signed b,c. How does reflection in AH give the equations of AP and AQ?"] [note="The reflections B′=(−b,0) and C′=(−c,0) lie on AP and AQ. The line from A to B′ has equation x=b(y−1). Similarly AQ has equation x=c(y−1). These forms work on either side of M."]
@view heights [layers=main,foot,-images,guides,-focus,-compare,-result] [ask="We have x=b(y−1) on AP. What equation comes from CH⊥AB? Which two equations for Q come from swapping b and c?"] [note="A direction of AB is (b,−1), so CH through C has equation y=b(x−c). Thus P satisfies x=b(y−1), y=b(x−c). For Q the equations are x=c(y−1), y=c(x−b)."]
@view eliminate [layers=main,foot,-images,-guides,focus,-compare,-result] [ask="At P, substitute y=b(x−c) into x=b(y−1). Can you factor the same scalar out of both coordinates?"] [note="Collecting gives (1−b²)x=−b(1+bc) and (1−b²)y=−b(b+c). Therefore P is the vector (1+bc,b+c) multiplied by −b/(1−b²). A zero denominator would mean the two defining lines have the same direction and no unique intersection."]
@view other [layers=main,foot,-images,-guides,focus,compare,-result] [ask="P is a multiple of (1+bc,b+c). What happens to that vector when b and c are interchanged? Where must Q be?"] [note="The vector is unchanged. In fact Q=−c(1+bc,b+c)/(1−c²). Thus both position vectors are parallel to one direction through M, and their line passes through M as required."]
@view check [layers=main,foot,-images,-guides,-focus,compare,result] [ask="Why did we keep a direction vector instead of dividing to find a slope? What would happen for b+c=0?"] [note="A vector avoids division by a coordinate. If b+c=0, the common direction is horizontal and PQ coincides with BC, so M is still common to all three lines. If 1+bc=0 the triangle is right at A, giving H=A and no defined reflection line AH."]
# Two reflections in an altitude
# Source: https://artofproblemsolving.com/community/c6h3145959p28561392

# Day 1, August 26, 2023.

A = (-0.75, 5.875)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
ah = line(A, H) [color=gray, dash=dashed]
l_b = reflect(line(A, B), ah) [label="ℓ_b", color=blue, label_angle=70, label_dist=15]
l_c = reflect(line(A, C), ah) [label="ℓ_c", color=teal, label_angle=115, label_dist=7]
P = intersect(l_b, line(C, H))
Q = intersect(l_c, line(B, H))
ch = segment(C, H) [color=blue]
bh = segment(B, H) [color=teal]
bq = segment(B, Q) [color=teal]
pq = line(P, Q) [color=purple, layers=result]

M = foot(A, B, C) [color=orange, layers=foot]
r = mark_right(A, M, C) [layers=foot]
claim collinear(A, H, M)

B' = reflect(B, ah) [color=blue, layers=images]
C' = reflect(C, ah) [color=teal, layers=images]
amb = segment(A, B') [color=blue, layers=images]
amc = segment(A, C') [color=teal, layers=images]
claim collinear(A, P, B')
claim collinear(A, Q, C')

hc = line(H, C) [color=blue, layers=guides]
hb = line(H, B) [color=teal, layers=guides]
claim perpendicular(HC, AB)
claim perpendicular(HB, AC)

ap = segment(A, P) [color=blue, width=2, layers=focus]
cp = segment(C, P) [color=blue, width=2, layers=focus]

aq = segment(A, Q) [color=teal, width=2, layers=compare]

claim collinear(M, P, Q)
claim concurrent(ah, pq, line(B, C))
