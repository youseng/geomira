@version 2
@writeup "## ISL 2009 G6\n\nLet the sides $AD$ and $BC$ of the quadrilateral $ABCD$ (such that $AB$ is not parallel to $CD$) intersect at point $P$. Points $O_1$ and $O_2$ are the circumcenters and points $H_1$ and $H_2$ are the orthocenters of triangles $ABP$ and $DCP$, respectively. Denote the midpoints of segments $O_1H_1$ and $O_2H_2$ by $E_1$ and $E_2$, respectively.\n\nProve that the perpendicular from $E_1$ on $CD$, the perpendicular from $E_2$ on $AB$ and the line $H_1H_2$ are concurrent.\n"
@title "ISL 2009 G6 · Projecting from the midpoint of the orthocenters"
@layer heights [visible=false]
@layer translate [visible=false]
@layer midpoint [visible=false]
@layer direction [visible=false]
@layer result [visible=false]
@view start [layers=main,-heights,-translate,-midpoint,-direction,-result] [ask="Take P as origin. Write A = au, D = du, B = bv, C = cv with unit directions u,v and signed lengths. What are O₁·u and O₁·v?"] [note="Equal distances from O₁ to P and A put its projection halfway along PA. Thus O₁·u = a/2 and similarly O₁·v = b/2. In the second triangle O₂·u = d/2 and O₂·v = c/2. Signed lengths cover points on either extension."]
@view altitudes [layers=main,heights,-translate,-midpoint,-direction,-result] [ask="Put k = u·v. How do the altitudes from B and A give the two projections of H₁? Repeat for H₂."] [note="BH₁ ⟂ PA gives H₁·u = B·u = bk. Likewise AH₁ ⟂ PB gives H₁·v = ak. For the other triangle H₂·u = ck and H₂·v = dk. The altitude from P gives a further simplification for each orthocenter."]
@view difference [layers=main,heights,translate,-midpoint,-direction,-result] [ask="Set x = B − A, y = C − D and T = D + x. Why is CT, with vector x − y, perpendicular to H₁H₂?"] [note="We have H₁·x = H₂·y = 0 from the altitudes through P. Also H₁·y = (ac − bd)k and H₂·x = (bd − ac)k by the projections. Therefore (H₁ − H₂)·(x − y) = 0. We can test a proposed point by comparing its projections onto x and y."]
@view middle [layers=main,-heights,translate,midpoint,-direction,-result] [ask="Let M be the midpoint of H₁H₂ and S the intersection of the two given perpendiculars. Why use M as a reference point?"] [note="Because E₁ and E₂ are midpoints too, subtracting M cancels one orthocenter at a time. We obtain 2(E₁ − M) = O₁ − H₂ and 2(E₂ − M) = O₂ − H₁. Each remaining orthocenter disappears after taking a suitable dot product."]
@view project [layers=main,-heights,-translate,midpoint,direction,-result] [ask="(S − E₁)·y = 0 and H₂·y = 0. Find (S − M)·y. What is its counterpart with x?"] [note="Doubling and subtracting M gives 2(S − M)·y = (O₁ − H₂)·y = O₁·y = (bc − ad)/2. Likewise 2(S − M)·x = O₂·x = (bc − ad)/2. The two projections in dot-product form agree."]
@view finish [layers=main,-heights,translate,midpoint,-direction,result] [ask="(S − M)·(x − y) = 0. Why must S be on H₁H₂, and what role did AB not parallel to CD play?"] [note="H₁H₂ is the unique line through M perpendicular to the nonzero vector x − y. The dot product places S on it, including S = M. Nonparallel sides give a unique S and ensure x ≠ y. The named line H₁H₂ presupposes distinct orthocenters. In particular if PA ⟂ PB both would equal P and no such line would be specified."]
# Two Euler lines and their midpoints

A = (-4, 0)
B = (4, 0) [label_angle=301, label_dist=9]
P = (3.15, 5.6)
pa = line(A, P) [color=gray, dash=dashed]
D = on(pa, 0.14)
pb = line(B, P) [color=gray, dash=dashed]
C = on(pb, 0.77)
abc = polygon(A, B, P)
dc = segment(D, C)
O_1 = circumcenter(A, B, P)
O_2 = circumcenter(D, C, P)
H_1 = orthocenter(A, B, P)
H_2 = orthocenter(D, C, P)
E_1 = midpoint(O_1, H_1)
E_2 = midpoint(O_2, H_2)
s_1 = segment(O_1, H_1) [color=gray, dash=dashed]
s_2 = segment(O_2, H_2) [color=gray, dash=dashed]
u = perp(E_1, dc) [color=blue, layers=midpoint]
v = perp(E_2, line(A, B)) [color=teal, layers=midpoint]
l = line(H_1, H_2) [color=purple, layers=result]

ph = segment(P, H_1) [color=orange, layers=heights]
pk = segment(P, H_2) [color=purple, layers=heights]

T = translate(D, A, B) [color=orange, layers=translate]
dt = segment(D, T) [color=orange, layers=translate]
ct = segment(C, T) [color=purple, width=2, layers=translate]

M = midpoint(H_1, H_2) [color=purple, label_angle=127, label_dist=8, layers=midpoint]
S = intersect(u, v) [color=teal, layers=midpoint]

ms = segment(M, S) [color=purple, layers=direction]
