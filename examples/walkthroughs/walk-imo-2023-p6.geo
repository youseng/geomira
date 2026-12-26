@version 2
@writeup "## IMO 2023 P6\n\nLet $ABC$ be an equilateral triangle. Let $A_1$, $B_1$, $C_1$ be interior points of $ABC$ such that $BA_1=A_1C$, $CB_1=B_1A$, $AC_1=C_1B$, and $\\angle BA_1C + \\angle CB_1A + \\angle AC_1B = 480^\\circ$.\n\nLet $BC_1$ and $CB_1$ meet at $A_2$, let $CA_1$ and $AC_1$ meet at $B_2$, and let $AB_1$ and $BA_1$ meet at $C_2$.\n\nProve that if triangle $A_1B_1C_1$ is scalene, then the three circumcircles of triangles $AA_1A_2$, $BB_1B_2$ and $CC_1C_2$ all pass through two common points.\n\n(Note: a scalene triangle is one where no two sides have equal length.)\n"
@title "IMO 2023 P6 · Comparing three circle equations"
@layer details [visible=true]
@layer pairPts [visible=true]
@layer tripPts [visible=true]
@layer connectors [visible=true]
@layer medians [visible=false]
@layer bases [visible=false]
@layer diagonals [visible=false]
@layer outer [visible=false]
@layer first [visible=false]
@layer rest [visible=false]
@layer roots [visible=false]
@view angles [layers=main,details,pairPts,tripPts,connectors,-medians,-bases,-diagonals,-outer,-first,-rest,-roots] [viewport=0,3.45,34] [frame=370,450] [ask="Set α = ∠A₁BC, β = ∠B₁CA and γ = ∠C₁AB. What does 480° tell us about their sum?"] [note="The three isosceles triangles have apex angles 180° − 2α, 180° − 2β and 180° − 2γ. Adding gives α + β + γ = 30°. All three base angles are positive, hence individually smaller than 30°."]
@view weights [layers=main,details,pairPts,tripPts,connectors,medians,bases,-diagonals,-outer,-first,-rest,-roots] [viewport=0,3.45,34] [frame=370,450] [ask="Their sum is 30°. Write A₁ = (x : 1 : 1) in barycentric coordinates. How does α determine x?"] [note="The weights mean A₁ = (xA + B + C)/(x + 2) in position vectors. Equal weights of B and C express the median condition. Take BC = 2, so A has height √3 and A₁ has height √3 x/(x + 2). The horizontal run from B is 1, giving tan α = √3 x/(x + 2), with 0 < x < 1."]
@view sum [layers=main,details,pairPts,tripPts,connectors,-medians,bases,-diagonals,-outer,-first,-rest,-roots] [viewport=0,3.45,34] [frame=370,450] [ask="Write tan α = √3 x/(x + 2), and use y, z cyclically. Which symmetric identity follows by taking tan 30°?"] [note="Put p = tan α, q = tan β and t = tan γ. Expand √3(p + q + t − pqt) = 1 − pq − qt − tp. Clearing (x + 2)(y + 2)(z + 2) gives 8xyz + 16(xy + yz + zx) + 8(x + y + z) = 8."]
@view intersection [layers=main,details,pairPts,tripPts,connectors,-medians,-bases,diagonals,-outer,-first,-rest,-roots] [viewport=0,3.45,34] [frame=370,450] [ask="Keep xyz + 2(xy + yz + zx) + x + y + z = 1. If B₁ = (1 : y : 1) and C₁ = (1 : 1 : z), what is A₂?"] [note="On BC₁ the first and third weights stay in ratio 1 to z. On CB₁ the first and second stay in ratio 1 to y. Thus A₂ = (1 : y : z). Also x, y, z are distinct. For instance y = z would make the median from A a symmetry of A₁B₁C₁, contrary to scaleneness."]
@view circle [layers=main,-details,-pairPts,-tripPts,-connectors,-medians,-bases,-diagonals,outer,-first,-rest,-roots] [viewport=0,2.31,26.5] [frame=350,450] [ask="A₂ = (1 : y : z). For P = (u,v,w), u + v + w = 1, set F = uv + vw + wu. How is F related to OP² for circumcentre O?"] [note="With O the centre and s the side of ABC, expand OP² using P = uA + vB + wC. Since all vertex radii are equal, OA² − OP² = uv·AB² + vw·BC² + wu·CA² = s²F. Thus F plus an affine expression gives a circle by completing the square, provided it has distinct real zeros."]
@view test [layers=main,details,pairPts,-tripPts,-connectors,-medians,-bases,diagonals,-outer,first,-rest,-roots] [viewport=2.35,3.74,23.6] [frame=410,450] [ask="F = (OA² − OP²)/AB². Set f₁ = (F + xu)/(1 + x + x²) and cycle. Why do A and A₂ both satisfy f₂ = f₃?"] [note="At A both sides vanish. At A₂ normalize by h = 1 + y + z. Then h²(F + yv) = y + z + yz + y²h = (y + z)(1 + y + y²). This explains the denominator. Both f_B and f_C equal (y + z)/h². Since y ≠ z, the coefficient of F in their difference is nonzero."]
@view identify [layers=main,details,-pairPts,-tripPts,-connectors,-medians,-bases,-diagonals,-outer,first,rest,-roots] [ask="The equation f₂ = f₃ gives a circle through A and A₂. Why does A₁ lie on it? What does cyclic repetition give?"] [note="At A₁, multiply by (x + 2)². The equality becomes (1 + 2x + y(x + 2))/(1 + y + y²) and its z analogue being equal. After cancelling y − z this is (1 + 2x)(1 + y + z) = (x + 2)(1 − yz), the identity from 30°. As y ≠ z, A₂ lies off AA₁. Thus the three circles express the three pairwise equalities. Any two imply the third."]
@view crossings [layers=main,details,-pairPts,-tripPts,-connectors,-medians,-bases,-diagonals,-outer,first,rest,roots] [ask="Any two equalities imply the third. On circle AA₁A₂, f₁ − f₂ changes sign from A to A₁. Why are there two common points?"] [note="At A the difference is x/(1 + x + x²). At A₁ it is (y − 1)(xy + x + y)/((x + 2)²(1 + y + y²)), negative since 0 < y < 1. Continuity gives a zero on each open arc between A and A₁. Both zeros satisfy all three equations. The circles are distinct since A satisfies only the first equation."]
# Three points on the medians

B = (-4, 0) [label_dist=10]
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)

A_1 = on(segment(midpoint(B, C), A), 2/25) [label_angle=63, label_dist=8, layers=details]
B_1 = on(segment(midpoint(C, A), B), 1/5) [label_angle=65, label_dist=10, layers=pairPts]
apex = 480 - angle(B, A_1, C) - angle(C, B_1, A)
C_1 = divide(midpoint(A, B), C, tan((180 - apex)/2)/sqrt(3)) [label_angle=166, label_dist=14, layers=pairPts]

A_2 = intersect(line(B, C_1), line(C, B_1)) [label_angle=158, label_dist=17, layers=details]
B_2 = intersect(line(C, A_1), line(A, C_1)) [label_angle=180, label_dist=16, layers=tripPts]
C_2 = intersect(line(A, B_1), line(B, A_1)) [label_angle=277, label_dist=26, layers=tripPts]
u = segment(B, A_2) [color=gray, layers=connectors]
v = segment(C, A_2) [color=gray, layers=connectors]
w = segment(C, B_2) [color=gray, layers=connectors]
x = segment(A, B_2) [color=gray, layers=connectors]
y = segment(A, C_2) [color=gray, layers=connectors]
z = segment(B, C_2) [color=gray, layers=connectors]

a = circumcircle(A, A_1, A_2) [color=blue, layers=first]
b = circumcircle(B, B_1, B_2) [color=teal, layers=rest]
c = circumcircle(C, C_1, C_2) [color=purple, layers=rest]

ma = segment(A, midpoint(B, C)) [color=orange, layers=medians]
mb = segment(B, midpoint(C, A)) [color=orange, layers=medians]
mc = segment(C, midpoint(A, B)) [color=orange, layers=medians]

ba = segment(B, A_1) [color=blue, layers=bases]
cb = segment(C, B_1) [color=teal, layers=bases]
ac = segment(A, C_1) [color=purple, layers=bases]
alpha = mark_angle(A_1, B, C) [color=blue, layers=bases]
beta = mark_angle(B_1, C, A) [color=teal, layers=bases]
gamma = mark_angle(C_1, A, B) [color=purple, layers=bases]

bc = segment(B, A_2) [color=orange, layers=diagonals]
cbx = segment(C, A_2) [color=orange, layers=diagonals]

O = circumcenter(A, B, C) [layers=outer]
outerc = circle(O, A) [color=orange, layers=outer]
oa = segment(O, A) [color=orange, layers=outer]
P = divide(C, divide(A, B, 1/4), 1/2) [color=teal, layers=outer]
op = segment(O, P) [color=teal, layers=outer]
pa = segment(P, A) [color=gray, dash=dashed, layers=outer]
pb = segment(P, B) [color=gray, dash=dashed, layers=outer]
pc = segment(P, C) [color=gray, dash=dashed, layers=outer]

U = intersect(a, b, orient(+)) [color=orange, label="", layers=roots]
V = intersect(a, b, other(U)) [color=orange, label="", layers=roots]
