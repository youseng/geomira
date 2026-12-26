@version 2
@writeup "## China TST 2022 P13\n\nIn the plane, circle $\\Gamma_2$ lies inside circle $\\Gamma_1$. Prove that there exists a point $P$ in the plane satisfying the following condition.\n\nIf $\\ell$ is a line not passing through $P$, and $\\ell$ intersects $\\Gamma_1$ at two distinct points $A,B$ and $\\Gamma_2$ at two distinct points $C,D$ (where $A,C,D,B$ lie on $\\ell$ in this order), then $\\angle APC=\\angle DPB$.\n"
@title "China TST 2022 P13 · Turning two circles into concentric circles"
@layer centres [visible=false]
@layer fixed [visible=false]
@layer rays [visible=false]
@layer images [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-centres,-fixed,-rays,-images,-goal] [ask="The desired angles compare the two gaps left by the inner chord. When is this symmetry immediate?"] [note="For concentric circles take their common centre P. The perpendicular through P to the secant bisects both chords. Reflection exchanges A,B and C,D, so the two angles are equal. We will try to recreate the same chord symmetry by inversion."]
@view step_2 [layers=main,centres,-fixed,-rays,-images,-goal] [ask="Inverting about P keeps the rays to A,C,D,B fixed. Where do the four image points lie if ℓ avoids P?"] [note="The line becomes a circle through P. The pairs A′,B′ and C′,D′ are now two chords of this same circle. If the image circles of Γ₁,Γ₂ were concentric, each chord would have its perpendicular bisector on the line joining the common centre to the centre of the image of ℓ. Thus the two chords would be parallel."]
@view step_3 [layers=main,centres,fixed,rays,-images,-goal] [ask="Use an axis with O₁ at 0 and O₂ at d > 0. If P is at p, where does inversion send a circle of centre c and radius r?"] [note="Use unit inversion for the calculation, since a common final dilation does not affect parallelism. Measure new coordinates from P. Substituting X = Y/|Y|² in |X−(c−p)|² = r² gives a circle centred at (c−p)/[(c−p)²−r²] on the axis, unless P is on that circle. This makes equality of the two image centres a single equation."]
@view step_4 [layers=main,centres,fixed,-rays,-images,-goal] [ask="With radii R,r, compare p/(R²−p²) and (p−d)/(r²−(p−d)²) as p runs from d to d+r. Why must they agree?"] [note="For strict nesting d+r < R. At d the second expression is zero and the first positive. As p increases to d+r the second tends to infinity while the first stays bounded. Continuity gives P with concentric images. The equation reduces to dp²−(d²+R²−r²)p+dR² = 0 and the smaller root gives the point shown."]
@view step_5 [layers=main,-centres,fixed,-rays,images,-goal] [ask="Now A′B′ ∥ C′D′. Which reflection pairs up the gaps, and why does this give ordinary angle equality at P?"] [note="The two parallel chords in the circle through P have a common perpendicular bisector. Since the rays retain the order A,C,D,B on an angle smaller than 180°, the four points follow that order along the arc avoiding P. Reflection pairs A′ with B′ and C′ with D′. The intervening arcs A′C′ and D′B′ are equal, so their inscribed angles at P are equal."]
@view step_6 [layers=main,-centres,fixed,rays,images,goal] [ask="Why was the choice of P independent of ℓ? What if the inner circle is allowed to touch the outer circle?"] [note="Only the centres and radii entered its definition. In the internally tangent case, use their contact point for P. Inversion sends both circles through P to parallel lines, so the same argument with parallel chords applies to every allowed secant."]
# A variable secant of two nested circles
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=84
# Test 3, Day 1, Problem 1. English translation from Chinese.

O_1 = (-1, 0) [color=orange, label_angle=295, label_dist=8, layers=centres]
O_2 = (0.65, 0.66) [color=teal, label_angle=115, label_dist=8, layers=centres]
Γ_1 = circle(O_1, 5) [color=blue, label="Γ_1", label_angle=47, label_dist=19]
Γ_2 = circle(O_2, 2.19) [color=teal]
C = on(Γ_2, 197)
D = on(Γ_2, 343) [label_angle=45, label_dist=9]
g = line(C, D)
A = intersect(Γ_1, g, along(-))
B = intersect(Γ_1, g, other(A))
name = text(midpoint(A, C), "ℓ") [label_angle=90, label_dist=14]
name_2 = text(rotate(D, O_2, 142), "Γ_2") [color=teal, label_angle=125, label_dist=18]

axis_O_1O_2 = segment(O_1, O_2) [color=orange, layers=centres]

d = dist(O_1, O_2) [layers=fixed]
h = d*d+radius(Γ_1)*radius(Γ_1)-radius(Γ_2)*radius(Γ_2) [layers=fixed]
v = (h-sqrt(h*h-4*d*d*radius(Γ_1)*radius(Γ_1)))/(2*d*d) [layers=fixed]
P = homothety(O_2, O_1, v) [color=purple, label_angle=60, label_dist=11, layers=fixed]

ray_PA = segment(P, A) [color=orange, layers=rays]
ray_PB = segment(P, B) [color=orange, layers=rays]
ray_PC = segment(P, C) [color=orange, layers=rays]
ray_PD = segment(P, D) [color=orange, layers=rays]

L = homothety(A, P, 4/(dist(A,P)*dist(A,P))) [label="A′", color=orange, label_angle=115, label_dist=8, layers=images]
M = homothety(B, P, 4/(dist(B,P)*dist(B,P))) [label="B′", color=orange, layers=images]
U = homothety(C, P, 4/(dist(C,P)*dist(C,P))) [label="C′", color=teal, layers=images]
V = homothety(D, P, 4/(dist(D,P)*dist(D,P))) [label="D′", color=teal, label_angle=305, label_dist=6, layers=images]
inverted = circle(P, L, M) [color=orange, layers=images]
outerChord = segment(L, M) [color=orange, layers=images]
innerChord = segment(U, V) [color=teal, layers=images]

angle_APC = mark_angle(A, P, C) [color=purple, layers=goal]
angle_DPB = mark_angle(D, P, B) [color=purple, layers=goal]
