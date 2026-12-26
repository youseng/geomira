@version 2
@writeup "## ISL 2010 G7\n\nThree circular arcs $\\gamma_1$, $\\gamma_2$, and $\\gamma_3$ connect the points $A$ and $C$. These arcs lie in the same half-plane defined by line $AC$ in such a way that arc $\\gamma_2$ lies between the arcs $\\gamma_1$ and $\\gamma_3$. Point $B$ lies on the segment $AC$. Let $h_1$, $h_2$, and $h_3$ be three rays starting at $B$, lying in the same half-plane, $h_2$ being between $h_1$ and $h_3$. For $i,j=1,2,3$, denote by $V_{ij}$ the point of intersection of $h_i$ and $\\gamma_j$ (see the Figure below).\n\nDenote by $\\widehat{V_{ij}V_{kj}}\\widehat{V_{k\\ell}V_{i\\ell}}$ the curved quadrilateral, whose sides are the segments $V_{ij}V_{i\\ell}$, $V_{kj}V_{k\\ell}$ and arcs $V_{ij}V_{kj}$ and $V_{i\\ell}V_{k\\ell}$. We say that this quadrilateral is circumscribed if there exists a circle touching these two segments and two arcs.\n\nProve that if the curved quadrilaterals $\\widehat{V_{11}V_{21}}\\widehat{V_{22}V_{12}}$, $\\widehat{V_{12}V_{22}}\\widehat{V_{23}V_{13}}$, $\\widehat{V_{21}V_{31}}\\widehat{V_{32}V_{22}}$ are circumscribed, then the curved quadrilateral $\\widehat{V_{22}V_{32}}\\widehat{V_{33}V_{23}}$ is circumscribed, too.\n"
@title "ISL 2010 G7 · Separate the wedge from the pair of arcs"
@layer left [visible=true]
@layer lower [visible=true]
@layer upper [visible=true]
@layer bis [visible=false]
@layer search [visible=false]
@layer goal [visible=false]
@view read [layers=main,left,lower,upper,-bis,-search,-goal] [viewport=0,3,44] [frame=660,450] [ask="Keep the three placed circles fixed. We know three cells of a two-by-two table. Which data belong to a row and which to a column?"] [note="Index by two adjacent rays and two adjacent arcs. Seek a condition u = v where u depends only on the rays and v only on the arcs. The three given equalities would then force the fourth."]
@view wedge [layers=main,left,-lower,-upper,bis,-search,-goal] [viewport=0,3,44] [frame=660,450] [ask="For a circle tangent to both rays, let d be its centre’s height above AC. Why is radius divided by d constant throughout this wedge?"] [note="Every such centre lies on the internal bisector ray. Dilations about B carry one tangent circle to the others and multiply both r and the height d by the same factor. Call their ratio u. The circle fits inside the half-plane, so 0 < u < 1."]
@view band [layers=main,left,lower,-upper,-bis,-search,-goal] [viewport=0,3,44] [frame=660,450] [ask="Now compare two circles between the same arcs. How might the common chord AC make r/d independent of the centre’s position?"] [note="Call the lower and upper supporting circles i,j, with centres U,V and radii R,S. Their centres lie on the normal to AC with V higher than U. For a point P above AC, subtract its two powers. Both powers vanish at A and C, and the difference increases linearly with height."]
@view power [layers=main,-left,lower,upper,-bis,-search,-goal] [viewport=0,3,44] [frame=660,450] [ask="The difference of powers is 2·UV·d. Write the distances from a fitting centre to U and V. What happens to the r² terms?"] [note="Use a vertical coordinate. The two powers differ by 2(Vᵧ − Uᵧ)d since the constant difference is zero on AC. At positive heights the lower disk lies inside the upper one, by this power difference. The fitting disk lies above AC so cannot contain either support disk. The upper contact excludes lying inside the lower disk, and the lower contact excludes external contact with the upper disk. External contact gives PU = R + r and internal contact gives PV = S − r. Thus the difference is also 2(R + S)r. Hence r/d = UV/(R + S) = v."]
@view exist [layers=main,-left,-lower,-upper,-bis,search,-goal] [viewport=0,3,44] [frame=660,450] [ask="Equality u = v is necessary. Why is it sufficient? Move along the missing wedge’s bisector from the lower arc to the upper one."] [note="At the first crossing the gap to the lower circle is zero, and at the last crossing the gap to the upper one is zero. Between them PU − R and S − PV are positive and continuous. Somewhere they agree. This gives a circle of radius r with both arc contacts."]
@view contacts [layers=main,-left,-lower,-upper,-bis,search,goal] [viewport=0,3,44] [frame=660,450] [ask="At the equal-gap centre we know r/d = v. If u = v, why do the four contacts lie on the required segments and arcs?"] [note="The ratio makes the same disk tangent to both rays. It fits inside the wedge and above AC, outside the lower disk and inside the upper disk. Consequently each contact belongs to the required part of its supporting line or circle."]
@view finish [layers=main,left,lower,upper,-bis,-search,goal] [viewport=0,3,44] [frame=660,450] [ask="Name the wedge constants u₁,u₂ and band constants v₁,v₂. Complete the chain. Which step ruled out a false converse?"] [note="The known cells give u₂ = v₁ = u₁ = v₂. The equal-gap construction turns u₂ = v₂ into the final circle. The numerical drawing illustrates existence. Subtraction alone proved only necessity."]
# Three rays and three circular arcs

A = (-6, 0)
C = (6, 0)
B = on(segment(A, C), 2/5)
ac = segment(A, C)
γ_1 = arc(A, (0, 1.5), C) [color=blue]
h_1 = ray(B, (-4.5, 5.6)) [color=gray]
γ_2 = arc(A, (0, 3), C) [color=blue]
h_2 = ray(B, (-0.45, 5.6)) [color=gray]
γ_3 = arc(A, (0, 6), C) [color=blue]
h_3 = ray(B, (3.975, 5.6)) [color=gray]
V_11 = intersect(h_1, γ_1, near(B)) [label=""]
V_12 = intersect(h_1, γ_2, near(B)) [label=""]
V_13 = intersect(h_1, γ_3, near(B)) [label=""]
V_21 = intersect(h_2, γ_1, near(B)) [label=""]
V_22 = intersect(h_2, γ_2, near(B)) [label=""]
V_23 = intersect(h_2, γ_3, near(B)) [label=""]
V_31 = intersect(h_3, γ_1, near(B)) [label=""]
V_32 = intersect(h_3, γ_2, near(B)) [label=""]
V_33 = intersect(h_3, γ_3, near(B)) [label=""]
# The three centres are numerical placements. Recheck the contacts after dragging.
# Guided lesson for isl-2010-g7
# Move O_1 such that dist(O_1, h_1) = dist(O_1, h_2) and dist(O_1, center(γ_1)) = radius(γ_1) + radius(w_1) and dist(O_1, center(γ_2)) = radius(γ_2) - radius(w_1)
O_1 = (-1.62543324760171, 2.10214075285549) [hidden]
w_1 = circle(O_1, dist(O_1, h_1)) [color=teal, layers=left]
# Move O_2 such that dist(O_2, h_2) = dist(O_2, h_3) and dist(O_2, center(γ_1)) = radius(γ_1) + radius(w_2) and dist(O_2, center(γ_2)) = radius(γ_2) - radius(w_2)
O_2 = (-0.14249476363148, 2.24887189506218) [hidden]
w_2 = circle(O_2, dist(O_2, h_2)) [color=teal, layers=lower]
# Move O_3 such that dist(O_3, h_1) = dist(O_3, h_2) and dist(O_3, center(γ_2)) = radius(γ_2) + radius(w_3) and dist(O_3, center(γ_3)) = radius(γ_3) - radius(w_3)
O_3 = (-2.03871951714394, 4.14426114353476) [hidden]
w_3 = circle(O_3, dist(O_3, h_1)) [color=teal, layers=upper]

P = center(w_1) [label_angle=166, layers=bis]
bp = line(B, P) [color=orange, dash=dashed, layers=bis]
ph = segment(P, foot(P, A, C)) [color=orange, layers=bis]
pr = segment(P, foot(P, B, V_21)) [color=purple, layers=bis]

search = bisector(V_21, B, V_31) [color=orange, dash=dashed, layers=search]
start = intersect(search, γ_2, near(B)) [label="", color=orange, layers=search]
end = intersect(search, γ_3, near(B)) [label="", color=orange, layers=search]

rootd = dist(end, h_2) [layers=goal]
dist2 = dist(B, end) * dist(B, end) [layers=goal]
sq = radius(γ_3) * radius(γ_3) - dist(B, center(γ_3)) * dist(B, center(γ_3)) [layers=goal]
p = dist2 - rootd * rootd [layers=goal]
q = sq - dist2 + 2 * rootd * radius(γ_3) [layers=goal]
t = 2 * sq / (q + sqrt(q * q + 4 * p * sq)) [layers=goal]
Z = on(segment(B, end), t) [layers=goal]
w_4 = circle(Z, dist(Z, h_2)) [color=purple, layers=goal]
height = segment(Z, foot(Z, A, C)) [color=orange, layers=goal]
radius4 = segment(Z, foot(Z, B, V_21)) [color=purple, layers=goal]

claim tangent(w_4, circle(center(γ_3), radius(γ_3)))
claim tangent(w_4, circle(center(γ_2), radius(γ_2)))
