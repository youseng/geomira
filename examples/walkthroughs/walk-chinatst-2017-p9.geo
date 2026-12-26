@version 2
@writeup "## China TST 2017 P9\n\nLet $ABCD$ be a quadrilateral and let $l$ be a line. Let $l$ intersect the lines $AB,CD,BC,DA,AC,BD$ at points $X,X',Y,Y',Z,Z'$ respectively. Given that these six points on $l$ are in the order $X,Y,Z,X',Y',Z'$, show that the circles with diameter $XX',YY',ZZ'$ are coaxal.\n"
@title "China TST 2017 P9 · One area identity for three diameter circles"
@layer extensions [visible=true]
@layer tpoint [visible=false]
@layer pair [visible=false]
@layer split [visible=false]
@layer diagonal [visible=false]
@layer three [visible=false]
@layer common [visible=false]
@view step_1 [layers=main,extensions,-tpoint,-pair,-split,-diagonal,-three,-common] [ask="Make ℓ the horizontal axis and let T = (t,0) move along it. How does the signed double area [TAB] depend on t?"] [note="Use [TAB] = det(A−T,B−T). It is affine in t with coefficient Aᵧ−Bᵧ and vanishes at X. Thus [TAB] = (Aᵧ−Bᵧ)(t−x) where x is the abscissa of X. The coefficient is nonzero since AB has a unique intersection with the transversal. Apply this observation to each of the six lines."]
@view step_2 [layers=main,extensions,tpoint,pair,-split,-diagonal,-three,-common] [ask="Write [AB] for [TAB]. Why should we group [AB][CD], [BC][AD] and [CA][BD]?"] [note="The roots in each product are a pair of opposite side or diagonal intercepts. Put f(t) = (t−x)(t−x′), g(t) = (t−y)(t−y′), h(t) = (t−z)(t−z′). The products are λf(t), μg(t), νh(t) for nonzero constants obtained from the height differences. These quadratics are exactly powers on the transversal."]
@view step_3 [layers=main,extensions,tpoint,-pair,split,-diagonal,-three,-common] [ask="How does the vector identity [BC](A−T)+[CA](B−T)+[AB](C−T) = 0 link the three products?"] [note="The vector identity follows on expanding either coordinate and cancelling pairs. Take the determinant with D−T. This yields [BC][AD]+[CA][BD]+[AB][CD] = 0, so λf+μg+νh vanishes identically."]
@view step_4 [layers=main,extensions,tpoint,-pair,split,diagonal,-three,-common] [ask="What does the coefficient of t² tell us? Which single term converts each power on ℓ to the power at (t,v)?"] [note="The leading coefficient gives λ+μ+ν = 0. The power of (t,v) with respect to the circle of diameter XX′ is (t−x)(t−x′)+v² by the midpoint formula. Thus adding v² to each polynomial preserves the weighted identity. It now holds for powers everywhere in the plane."]
@view step_5 [layers=main,extensions,-tpoint,-pair,-split,-diagonal,three,-common] [ask="Why does the order give two intersections of the first two circles? What is their power for the third circle?"] [note="Y lies strictly inside the first diameter circle and Y′ outside it. Each open semicircle from Y to Y′ therefore meets the first circle. The resulting points U,V have zero power for the first two circles. Since ν is nonzero the identity gives zero power for the third as well."]
@view step_6 [layers=main,extensions,-tpoint,-pair,-split,-diagonal,three,common] [ask="All three circles contain U,V. Where is the common radical axis? Could the algebra work in another ordering?"] [note="It is the line UV, perpendicular to ℓ since the three centres lie on ℓ. The signed area identity makes no order assumption. The order is used to ensure distinct real intersections and hence a visible common chord."]
# Three diameters on a transversal of a quadrilateral
# Source: https://artofproblemsolving.com/community/c6h1402014p7841502
# Test 2, Day 1, Problem 3.

A = (-2, 6)
B = (-5, 3.3)
C = (0.1, -4.8)
D = (1.5, 1.8)
p = polygon(A, B, C, D)
E = (-8, 0) [hidden]
F = (8, 0) [hidden]
l = line(E, F) [color=gray, label="l"]
X = intersect(l, line(A, B)) [color=blue]
X' = intersect(l, line(C, D)) [color=blue, label_angle=295]
Y = intersect(l, line(B, C)) [color=teal]
Y' = intersect(l, line(D, A)) [color=teal, label_angle=320]
Z = intersect(l, line(A, C)) [color=purple]
Z' = intersect(l, line(B, D)) [color=purple]
ac = segment(A, C)
bd = segment(B, D)
bx = segment(B, X) [dash=dashed, layers=extensions]
dy = segment(D, Y') [dash=dashed, layers=extensions]
dz = segment(D, Z') [dash=dashed, layers=extensions]
u = diameter_circle(X, X') [color=blue, layers=three]
v = diameter_circle(Y, Y') [color=teal, layers=three]
w = diameter_circle(Z, Z') [color=purple, layers=three]
U = intersect(u, v, same_side(A, l)) [color=orange, layers=common]
V = intersect(u, v, other(U)) [color=orange, layers=common]

T = divide(X, X', 2/5) [color=orange, layers=tpoint]

areas_TA = segment(T, A) [color=orange, layers=pair]
areas_TB = segment(T, B) [color=orange, layers=pair]
areas_TC = segment(T, C) [color=orange, layers=pair]
areas_TD = segment(T, D) [color=orange, layers=pair]
areas_AB = segment(A, B) [color=orange, layers=pair]
areas_CD = segment(C, D) [color=orange, layers=pair]

tri_TA = segment(T, A) [color=orange, layers=split]
tri_TB = segment(T, B) [color=orange, layers=split]
tri_TC = segment(T, C) [color=orange, layers=split]

diag_TD = segment(T, D) [color=purple, layers=diagonal]

axis = line(U, V) [color=orange, width=2, layers=common]
