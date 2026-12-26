@version 2
@writeup "## ISL 2006 G7\n\nIn a triangle $ABC$, let $M_a,M_b,M_c$ be respectively the midpoints of the sides $BC$, $CA$, $AB$ and $T_a,T_b,T_c$ be the midpoints of the arcs $BC$, $CA$, $AB$ of the circumcircle of $ABC$, not containing the opposite vertices. For $i\\in\\{a,b,c\\}$, let $\\omega_i$ be the circle with $M_iT_i$ as diameter. Let $p_i$ be the common external tangent to $\\omega_j$, $\\omega_k$ ($\\{i,j,k\\}=\\{a,b,c\\}$) such that $\\omega_i$ lies on the opposite side of $p_i$ than $\\omega_j$, $\\omega_k$ do.\n\nProve that the lines $p_a,p_b,p_c$ form a triangle similar to $ABC$ and find the ratio of similitude.\n"
@title "ISL 2006 G7 · The height of a supporting line"
@layer preview [visible=true]
@layer support [visible=false]
@layer heights [visible=false]
@layer probe [visible=false]
@layer mid [visible=false]
@layer result [visible=false]
@view direction [layers=main,preview,-support,-heights,-probe,-mid,-result] [ask="The tangent p_a looks parallel to BC. How would you test that guess by measuring just one number on each of ω_b and ω_c?"] [note="Measure signed height above BC, positive towards A. Look for the lowest height attained on each of the two circles. A shared minimum would give a horizontal supporting line. Call the altitude from A by h and the circumradius R."]
@view measure [layers=main,-preview,support,-heights,-probe,-mid,-result] [ask="M_b has height h/2. How do we compute the lowest height on ω_b from M_b, T_b and the length M_bT_b?"] [note="The centre is halfway between the endpoints. Subtract the radius to obtain h/4 + (height(T_b) − M_bT_b)/2. The task is to simplify the difference in parentheses."]
@view normal [layers=main,-preview,support,heights,-probe,-mid,-result] [ask="Draw the outward radius OT_b perpendicular to AC. How much height does it add to the height of O?"] [note="The outward normal to AC makes angle C with the inward normal to BC, so the increase is R cos C. The signed height of O is R cos A by the chord BC. Similarly its signed distance from CA towards B is R cos B. These signed formulas include obtuse angles."]
@view trig [layers=main,-preview,-support,heights,-probe,-mid,-result] [ask="Now M_bT_b = R(1 − cos B). Which symmetric expression is left in the difference?"] [note="It is d = R(cos A + cos B + cos C − 1). The same d works for the other circle and all three sides. To see d > 0, write the cosine sum minus one as 4 sin(A/2) sin(B/2) sin(C/2) by sum-to-product."]
@view separate [layers=main,-preview,-support,-heights,probe,-mid,-result] [ask="Both minima equal h/4 + d/2. Why is this the required tangent, and where is the medial side M_bM_c?"] [note="The shared line lies strictly above BC, while the whole of ω_a is on or below BC. This proves it is p_a. The medial side is at height h/2, so p_a runs halfway between that side and the parallel at height d."]
@view center [layers=main,-preview,-support,-heights,probe,mid,-result] [ask="Which point lies at that same height d above each side? Try r = area divided by semiperimeter."] [note="The inradius r equals d. From a = 2R sin A and its cyclic partners, r/R = 2 sin A sin B sin C/(sin A + sin B + sin C). The denominator is 4 cos(A/2) cos(B/2) cos(C/2), giving the half-angle product above."]
@view scale [layers=main,-preview,-support,-heights,-probe,mid,result] [ask="Every p_i is halfway from the incentre I to the corresponding medial side. Which two scale factors now multiply?"] [note="A dilation of ratio 1/2 about I takes the medial triangle to the three tangents. The medial triangle itself has half the side lengths of ABC. Therefore the requested triangle is similar to ABC with side ratio 1/4."]
# Three small diameter circles and their outer tangents

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
M_a = midpoint(B, C)
T_a = intersect(perp_bisector(B, C), w, opposite_side(A, line(B, C)))
ω_a = diameter_circle(M_a, T_a) [color=blue]
M_b = midpoint(C, A) [label_angle=105]
T_b = intersect(perp_bisector(C, A), w, opposite_side(B, line(C, A)))
ω_b = diameter_circle(M_b, T_b) [color=teal]
M_c = midpoint(A, B)
T_c = intersect(perp_bisector(A, B), w, opposite_side(C, line(A, B)))
ω_c = diameter_circle(M_c, T_c) [color=purple]
p_a = tangent(ω_b, ω_c, along(-), orient(+)) [color=blue, layers=result]
p_b = tangent(ω_c, ω_a, along(-), orient(+)) [color=teal, layers=result]
p_c = tangent(ω_a, ω_b, along(-), orient(+)) [color=purple, layers=result]

trial = tangent(ω_b, ω_c, along(-), orient(+)) [color=blue, layers=preview]

N = center(ω_b) [color=orange, layers=support]
X = foot(N, p_a) [color=orange, layers=support]
nx = segment(N, X) [color=orange, layers=support]
lr = segment(M_b, T_b) [color=teal, layers=support]

O = center(w) [layers=heights]
om = segment(O, M_a) [color=gray, layers=heights]
ot = segment(O, T_b) [color=purple, layers=heights]

x = foot(center(ω_b), p_a) [color=orange, layers=probe]
y = foot(center(ω_c), p_a) [color=orange, layers=probe]
m = segment(M_b, M_c) [color=teal, layers=probe]
p = line(x, y) [color=blue, layers=probe]

I = incenter(A, B, C) [color=orange, layers=mid]
m_1 = polygon(M_a, M_b, M_c) [color=teal, layers=mid]
pa = parallel(I, line(B, C)) [color=gray, dash=dashed, layers=mid]

L = intersect(p_b, p_c) [color=blue, layers=result]
J = intersect(p_c, p_a) [color=blue, layers=result]
K = intersect(p_a, p_b) [color=blue, layers=result]
ij = segment(I, M_b) [color=purple, layers=result]
ik = segment(I, M_c) [color=purple, layers=result]

claim parallel(p_a, BC)
claim on(x, ω_b)
claim on(y, ω_c)
claim on(midpoint(I, M_b), p_a)
claim IJ = dist(J, M_b)
claim similar(LJK, ABC)
