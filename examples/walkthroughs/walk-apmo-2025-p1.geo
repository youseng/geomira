@version 2
@writeup "## APMO 2025 P1\n\nLet $ABC$ be an acute triangle inscribed in a circle $\\Gamma$. Let $A_{1}$ be the orthogonal projection of $A$ onto $BC$ so that $AA_{1}$ is an altitude. Let $B_{1}$ and $C_{1}$ be the orthogonal projections of $A_{1}$ onto $AB$ and $AC$, respectively. Point $P$ is such that quadrilateral $AB_{1}PC_{1}$ is convex and has the same area as triangle $ABC$. Is it possible that $P$ strictly lies in the interior of circle $\\Gamma$? Justify your answer.\n"
@title "APMO 2025 P1 · Turn area into a lower bound on one diagonal"
@layer diagonals [visible=false]
@layer chord [visible=false]
@layer small [visible=false]
@layer large [visible=false]
@layer rim [visible=false]
@view wish [layers=main,-diagonals,-chord,-small,-large,-rim] [ask="If P were strictly inside Γ, how long could AP possibly be? Which diagonal crosses AP in the quadrilateral?"] [note="With R the circumradius we would have AP ≤ AO + OP < 2R. The other diagonal is B₁C₁. Look for an area estimate using the product of the diagonals."]
@view area [layers=main,diagonals,-chord,-small,-large,-rim] [ask="Let h = AA₁ and θ be the angle between the diagonals. What does equality of areas say about AP?"] [note="Twice the quadrilateral area is AP · B₁C₁ · sin θ by splitting it along a diagonal. Thus BC · h ≤ AP · B₁C₁. We need to understand B₁C₁ in terms of h and the angle at A."]
@view circle [layers=main,-diagonals,chord,small,-large,-rim] [ask="What circle through A and A₁ also contains both feet? Which angle at A sees its chord B₁C₁?"] [note="Both right angles put the feet on the circle of diameter AA₁. The angle B₁AC₁ is precisely A. We can now apply the extended sine rule twice."]
@view cancel [layers=main,-diagonals,chord,small,large,-rim] [ask="B₁C₁ = h sin A and BC = 2R sin A. What cancels out of the area inequality?"] [note="It gives 2R · h sin A ≤ AP · h sin A. Since the cancelled factor is positive, AP ≥ 2R. Thus P cannot be strictly inside Γ."]
@view sharp [layers=main,diagonals,-chord,-small,large,-rim] [ask="Could equality AP = 2R actually occur? Guess where P would be and what angle the diagonals must make."] [note="For a point on Γ the only candidate is the antipode T of A, with AT perpendicular to B₁C₁. Test that perpendicularity by comparing B₁C₁ with the tangent at A."]
@view boundary [layers=main,-diagonals,chord,-small,-large,rim] [ask="Why is B₁C₁ parallel to the tangent at A? What does that say about the line of all allowed area positions?"] [note="In directed angles (BA,B₁C₁) = (A₁A,A₁C₁) = (BC,CA), by the small circle and the two perpendiculars. The tangent–chord theorem gives the same angle for the tangent at A. So the area line is the parallel through T, tangent to Γ there. Convexity selects the admissible part of it."]
# Orthogonal projections and an equal-area quadrilateral

A = (-1, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
A_1 = foot(A, B, C)
B_1 = foot(A_1, A, B)
C_1 = foot(A_1, A, C)
s_1 = segment(A, A_1) [color=gray]
s_2 = segment(A_1, B_1) [color=teal]
s_3 = segment(A_1, C_1) [color=teal]
H = foot(A, B_1, C_1) [hidden]
T = homothety(H, A, dist(B, C)*dist(A, A_1)/(dist(B_1, C_1)*dist(A, H))) [hidden]
m = parallel(T, line(B_1, C_1)) [hidden]
P = on(m, 1/5)
q = polygon(A, B_1, P, C_1) [color=purple]
# Slide P to vary the quadrilateral while preserving its area.

ap = segment(A, P) [color=orange, layers=diagonals]

ch = segment(B_1, C_1) [color=purple, layers=chord]

small = diameter_circle(A, A_1) [color=orange, dash=dashed, layers=small]

O = center(Γ) [color=blue, layers=large]
oa = segment(O, A) [color=blue, layers=large]
op = segment(O, P) [color=orange, layers=large]

U = reflect(A, center(Γ)) [label="T", color=blue, layers=rim]
au = segment(A, U) [color=orange, layers=rim]
rim = parallel(U, line(B_1, C_1)) [color=teal, layers=rim]

claim on(B_1, small)
claim on(C_1, small)
claim on(P, rim)
claim tangent(Γ, rim)
