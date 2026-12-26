@version 2
@writeup "## IGO 2026 Advanced P5\n\nLet $ABC$ be a triangle with $AB < AC$ and circumcircle $\\Gamma$. The bisector of $\\angle BAC$ meets the side $BC$ at $D$, and $E$ is a point on the ray $AB$ such that $\\angle ADE = 90^\\circ$. Let $F$ be a point on the segment $AB$ such that $2AF = AC$. Let $\\Omega$ be the circumcircle of triangle $DEF$, and suppose that $\\Gamma$ and $\\Omega$ intersect at two distinct points $X$ and $Y$. Prove that if the tangents to $\\Omega$ at $X$ and $Y$ intersect at $Z$, then $CZ \\parallel DE$.\n"
@title "IGO 2026 Advanced P5 · Predicting a tangent intersection"
@layer axis [visible=false]
@layer centers [visible=false]
@layer chord [visible=false]
@layer vertical [visible=false]
@layer radii [visible=false]
@layer answer [visible=false]
@view start [layers=main,-axis,-centers,-chord,-vertical,-radii,-answer] [ask="Put A at the origin with AD horizontal. Scale so F = (1,m). If k = AB/AC, how can we write B, C and D?"] [note="Since 2AF = AC and the rays are mirror images, B = (2k,2km) and C = (2,−2m). The angle bisector theorem gives BD/DC = k. Thus D = (d,0) with d = 4k/(1+k), and E = (d,md). We want the x-coordinate of Z to be 2."]
@view axes [layers=main,axis,-centers,-chord,-vertical,-radii,-answer] [ask="Set e = 1+m². Write Ω as |U|²−P·U+w = 0, so P is twice its center vector. What does chord DE tell us?"] [note="DE is vertical, so the center has height md/2. Hence Pᵧ = md. On the line AB put U = (x,mx). The resulting quadratic has leading coefficient e and roots 1 and d, the abscissas of F and E. Thus w = de and Pₓ+mPᵧ = e(1+d), giving P = (d+e,md)."]
@view circles [layers=main,axis,centers,-chord,-vertical,-radii,-answer] [ask="For Γ write |U|²−G·U = 0. Substituting B,C gives Gₓ ± mGᵧ = 2ke, 2e. What line contains both X and Y?"] [note="We get G = ((1+k)e,(k−1)e/m). For either intersection U, subtraction of the circle equations gives (P−G)·U = w. The task is to turn that common chord equation into two tangencies."]
@view polar [layers=main,-axis,centers,chord,-vertical,-radii,-answer] [ask="For U on Ω a tangent through W needs (W−U)·(2U−P) = 0. How can we make this hold for X and Y together?"] [note="The vector 2U−P is twice the radius vector at U. Expanding and replacing |U|² by P·U−w rewrites the test as (2W−P)·U = P·W−2w. The known common line suggests making 2W−P a multiple of P−G."]
@view guess [layers=main,-axis,-centers,chord,vertical,-radii,-answer] [ask="Try 2W = P + (P−G)/k. Why that multiplier, and what scalar identity is left?"] [note="We want Wₓ = 2. The proposed formula gives 2Wₓ = ((1+k)(d+e)−(1+k)e)/k = 4, without dividing by Pₓ−Gₓ. Now the tangent test is w/k = P·W−2w, equivalent to (1+k)|P|²−P·G = (4k+2)w."]
@view verify [layers=main,-axis,centers,chord,-vertical,radii,-answer] [ask="Use |P|² = e(d²+2d+e) and P·G = e[(1+k)e+2kd]. Which cancellation forces both tangencies?"] [note="The left side simplifies to e[(1+k)d²+2d]. Because (1+k)d = 4k, this equals (4k+2)de = (4k+2)w. Thus W satisfies both tangent equations, so W = Z."]
@view finish [layers=main,-axis,-centers,-chord,vertical,-radii,answer] [ask="Z and C both have abscissa 2, hence CZ ∥ DE. Could Z coincide with C?"] [note="No. The formula gives 2Zᵧ = 4m+(1−k)e/(km), of the same sign as m since 0 < k < 1. Yet C has height −2m. Thus the line CZ is defined."]
# An angle bisector and tangents at two intersections

A = (0, 0)
B = (6, 3.3)
C = (8, -4.4)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
D = intersect(bisector(B, A, C), segment(B, C)) [label_angle=125, label_dist=12]
E = intersect(ray(A, B), perp(D, line(A, D))) [label_angle=315, label_dist=8]
F = homothety(B, A, dist(A, C)/(2*dist(A, B)))
d = segment(A, D) [color=gray]
b = segment(B, E)
e = segment(D, E) [color=purple]
r = mark_right(A, D, E)
Ω = circumcircle(D, E, F) [color=teal, label="Ω"]
O = circumcenter(D, E, F) [hidden]
X = intersect(Γ, Ω, orient(+)) [label_angle=267, label_dist=14]
Y = intersect(Γ, Ω, other(X))
Z = intersect(perp(X, line(O, X)), perp(Y, line(O, Y))) [label_angle=225]
x = segment(X, Z)
y = segment(Y, Z)
z = segment(C, Z) [color=purple, layers=answer]

ad = line(A, D) [color=orange, dash=dashed, layers=axis]
base = segment(C, foot(C, A, D)) [color=orange, dash=dashed, layers=axis]

I = center(Ω) [color=teal, layers=centers]
J = center(Γ) [color=blue, layers=centers]
ai = segment(A, I) [color=teal, layers=centers]
aj = segment(A, J) [color=blue, layers=centers]

ch = line(X, Y) [color=orange, dash=dashed, layers=chord]

vert = parallel(C, line(D, E)) [color=orange, dash=dashed, layers=vertical]

ix = segment(I, X) [color=teal, layers=radii]
iy = segment(I, Y) [color=teal, layers=radii]
