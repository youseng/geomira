@version 2
@writeup "## China TST 2017 P28\n\nGiven a circle with radius $1$ and two points $C,D$ given on it. Given a constant $\\ell$ with $0<\\ell\\le 2$. The moving chord $AB$ of the circle has length $\\ell$ and $ABCD$ is a nondegenerate convex quadrilateral. $AC$ and $BD$ intersect at $P$. Find the loci of the circumcenters of triangles $ABP$ and $BCP$.\n"
@title "China TST 2017 P28 · Two open arcs for each choice of chord"
@layer primary [visible=true]
@layer givens [visible=true]
@layer centre [visible=false]
@layer radii [visible=false]
@layer angles [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer trailOne [visible=false]
@layer trailTwo [visible=false]
@layer alternate [visible=false]
@layer otherOne [visible=false]
@layer otherTwo [visible=false]
@view step_1 [layers=main,primary,givens,-centre,-radii,-angles,-first,-second,-trailOne,-trailTwo,-alternate,-otherOne,-otherTwo] [ask="If A,B,C,D occur in this order, which arc from D to C can hold A,B? Can one length give two different sweeps from A to B?"] [note="Take each orientation in turn, using it as positive. Write γ for the positive sweep from D to C, with 0 < γ < 360°. Write α = 2 arcsin(ℓ/2). Test β = α and β = 360°−α as the positive sweep from A to B. Keep just the distinct choices with β < γ. Equal endpoints C and D would give no quadrilateral."]
@view step_2 [layers=main,primary,-givens,centre,radii,-angles,-first,-second,-trailOne,-trailTwo,-alternate,-otherOne,-otherTwo] [ask="Put θ = (γ−β)/2. If the sweep from D to A is 2t, why is 0 < t < θ the exact range? What is the sweep from B to C?"] [note="The remaining sweep BC is 2(θ−t). Both gaps must be positive, and these inequalities suffice to place four distinct points in the required order. Every such t gives a valid chord and intersection. In the example γ = 270° and we start with β = 144°."]
@view step_3 [layers=main,primary,-givens,centre,-radii,angles,-first,-second,-trailOne,-trailTwo,-alternate,-otherOne,-otherTwo] [ask="What are ∠BPC and ∠APB? Which signed distance locates a circumcentre on the perpendicular bisector of a chord?"] [note="Intersecting chords give ∠BPC = θ from the two gaps, and ∠APB = 180°−θ. If a chord has half-length a and subtends angle φ at a vertex, the centre lies a signed distance a cot φ from the midpoint towards the vertex side. This follows by bisecting the central angle, with the centre on the opposite side for obtuse φ."]
@view step_4 [layers=main,primary,-givens,centre,-radii,-angles,first,-second,trailOne,-trailTwo,-alternate,-otherOne,-otherTwo] [ask="Let e(s) point one unit from O at sweep s from OD. Why does O₁ lie at radius sin(γ/2)/sin θ in direction e(2t+β/2)?"] [note="The midpoint of AB is cos(β/2)e(2t+β/2) relative to O. The side towards P points against that unit vector. The coefficient for O₁ is cos(β/2)−sin(β/2)cot(180°−θ) = sin(γ/2)/sin θ. Thus O₁ traces the open arc centred at O between directions β/2 and γ−β/2, a positive sweep of 2θ."]
@view step_5 [layers=main,primary,-givens,centre,-radii,-angles,-first,second,-trailOne,-trailTwo,-alternate,-otherOne,-otherTwo] [ask="For BC put r = θ−t. Its midpoint lies at cos r in direction e(γ−r). What coefficient puts O₂ on the same ray?"] [note="Here P again lies opposite the outward arc midpoint. Subtract sin r cot θ from cos r to obtain sin t / sin θ. Hence OO₂ = sin t / sin θ and ∠O₂OC = r. This locates O₂ uniquely, including when θ is obtuse."]
@view step_6 [layers=main,primary,-givens,centre,-radii,-angles,-first,second,-trailOne,trailTwo,-alternate,-otherOne,-otherTwo] [ask="With OC = 1, why does triangle OO₂C have angles r at O and t at C? Which open arc does O₂ trace?"] [note="A triangle with these angles on the specified side of OC has OO₂ = sin t / sin θ by the sine rule, so it gives exactly the point just found. Hence ∠OO₂C = 180°−θ. The locus is the open arc from O to C of positive sweep 2θ. Its radius is 1/(2 sin θ). Every point on it gives a unique t by its angle at C."]
@view step_7 [layers=main,-primary,-givens,centre,-radii,-angles,-first,-second,-trailOne,-trailTwo,alternate,otherOne,otherTwo] [ask="The same chord length also allows β = 216° here. What changes when γ stays at 270°?"] [note="Now θ = 27°. Both arcs sweep 54° in place of 126°. The first centre follows the new radius sin 135° / sin 27°, the second still traces a circle through O and C. The primed labels show this second choice. In this example the reverse orientation allows neither β because its available sweep is only 90°."]
@view step_8 [layers=main,-primary,-givens,centre,radii,-angles,-first,-second,trailOne,trailTwo,-alternate,otherOne,otherTwo] [ask="How do the branches combine? Why exclude their endpoints, and how do we handle a diameter or no admissible choice?"] [note="For each centre take the union of its open arcs over both orientations and all allowed β. Blue shows the first centre and teal the second. Each endpoint corresponds to A = D or B = C on that branch, though another branch could cover it. For ℓ = 2 test β = 180° only once per orientation. If no sweep fits, both loci are empty. The formulas also cover a semicircular locus when θ = 90°."]
# Two circumcenters as a chord of fixed length moves
# Source: https://artofproblemsolving.com/community/c6h1430767p8068093
# This lesson compares two arcs for one example chord length. The archive figure lets you vary the length.
# Test 5, Day 2, Problem 4.

O = (0, 0) [color=orange, label_angle=110, label_dist=11, layers=centre]
ω = circle(O, 1) [color=gray]
D = on(ω, 0)
C = rotate(D, O, -90)
tMove = param(8, 55, 41)
A = rotate(D, O, 2*tMove) [layers=primary]
B = rotate(A, O, 144) [layers=primary]
p = polygon(A, B, C, D) [layers=primary]
ab = segment(A, B) [width=2, label="ℓ", label_angle=150, label_dist=12, layers=primary]
ac = segment(A, C) [layers=primary]
bd = segment(B, D) [layers=primary]
P = intersect(ac, bd) [layers=primary]
U = circumcenter(A, B, P) [color=blue, label="O_1", layers=primary]
V = circumcenter(B, C, P) [color=teal, label="O_2", layers=primary]
u = circle(U, A) [color=blue, layers=givens]
v = circle(V, B) [color=teal, layers=givens]

fix_OD = segment(O, D) [color=orange, layers=radii]
fix_OC = segment(O, C) [color=orange, layers=radii]
span = arc(D, rotate(D, O, 135), C) [color=orange, dash=dashed, layers=radii]

m_APB = mark_angle(A, P, B) [color=orange, layers=angles]
m_BPC = mark_angle(B, P, C) [color=orange, layers=angles]
rad_OA = segment(O, A) [color=orange, layers=angles]
rad_OB = segment(O, B) [color=orange, layers=angles]

one_OU = segment(O, U) [color=blue, layers=first]
one_UA = segment(U, A) [color=blue, layers=first]
one_UB = segment(U, B) [color=blue, layers=first]
bisU = segment(O, midpoint(A, B)) [color=gray, dash=dashed, layers=first]

two_OV = segment(O, V) [color=teal, layers=second]
two_VB = segment(V, B) [color=teal, layers=second]
two_VC = segment(V, C) [color=teal, layers=second]
two_OC = segment(O, C) [color=teal, layers=second]
bisV = segment(O, midpoint(B, C)) [color=gray, dash=dashed, layers=second]

limitU = arc(homothety(rotate(D,O,72),O,sin(135)/sin(63)), U, homothety(rotate(C,O,-72),O,sin(135)/sin(63))) [color=blue, width=3, layers=trailOne]

limitV = arc(O, V, C) [color=teal, width=3, layers=trailTwo]

A_2 = rotate(D, O, 24) [label="A′", layers=alternate]
B_2 = rotate(A_2, O, 216) [label="B′", layers=alternate]
pAlt = polygon(A_2, B_2, C, D) [layers=alternate]
diagA = segment(A_2, C) [layers=alternate]
diagB = segment(B_2, D) [layers=alternate]
P_2 = intersect(diagA, diagB) [label="P′", layers=alternate]
U_2 = circumcenter(A_2, B_2, P_2) [color=blue, label="O_1′", layers=alternate]
V_2 = circumcenter(B_2, C, P_2) [color=teal, label="O_2′", label_angle=125, label_dist=8, layers=alternate]
altAB = segment(A_2, B_2) [width=2, label="ℓ", layers=alternate]
sAltU = segment(O, U_2) [color=blue, layers=alternate]
sAltV = segment(O, V_2) [color=teal, layers=alternate]

otherU = arc(homothety(rotate(D,O,108),O,sin(135)/sin(27)), U_2, homothety(rotate(C,O,-108),O,sin(135)/sin(27))) [color=blue, width=3, dash=dashed, layers=otherOne]

otherV = arc(O, V_2, C) [color=teal, width=3, dash=dashed, layers=otherTwo]
