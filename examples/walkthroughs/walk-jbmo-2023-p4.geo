@version 2
@writeup "## JBMO 2023 P4\n\nLet $ABC$ be an acute triangle with circumcenter $O$. Let $D$ be the foot of the altitude from $A$ to $BC$ and let $M$ be the midpoint of $OD$. The points $O_{b}$ and $O_{c}$ are the circumcenters of triangles $AOC$ and $AOB$, respectively. If $AO=AD$, prove that the points $A, O_{b}, M$ and $O_{c}$ are concyclic.\n"
@title "JBMO 2023 P4 · Inverting the three points to a line"
@layer helper [visible=false]
@layer tangent [visible=false]
@layer bis [visible=false]
@layer parallels [visible=false]
@layer image [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-helper,-tangent,-bis,-parallels,-image,-goal] [ask="Since AO = AD, where does M lie relative to A and the chord OD? Which inversion fixes both O and D?"] [note="The circle centred at A with radius AO passes through O,D. Its chord OD has midpoint M, so AM ⟂ OD. Use inversion centred at A with radius AO. A circle through A becomes a line, so the goal is to put the three images of M,O_b,O_c on one line."]
@view step_2 [layers=main,helper,-tangent,-bis,-parallels,-image,-goal] [ask="Let ℓ be the tangent at O to this new circle. Where is the tangent at D? Call their intersection S."] [note="At D the tangent is BC since AD ⟂ BC. The tangents are distinct and nonparallel because O is neither D nor its antipode on the circle centred at A. Indeed O is inside the acute triangle while D is on BC. The equal tangents from S give SO = SD, so S lies on AM."]
@view step_3 [layers=main,helper,tangent,-bis,-parallels,-image,-goal] [ask="Why is AM·AS = AO²? What does reflection in ℓ do to the inverse of M?"] [note="Triangle AOS is right at O, and M is the foot on its hypotenuse AS because OM ⟂ AM. The projection theorem gives AM·AS = AO². Thus M inverts to S. Since S lies on ℓ, it is fixed by reflection there. Next try this same inversion followed by reflection on the other two points."]
@view step_4 [layers=main,helper,tangent,bis,-parallels,-image,-goal] [ask="Let N bisect AO and let T be the antipode of A on the original circumcircle Γ. Why do both O_b and O_c invert onto Γ?"] [note="Both centres lie on the perpendicular bisector of AO, through N. This line inverts to the circle with diameter AT because AN·AT = AO². That is Γ. The image of O_b is thus the second intersection of AO_b with Γ, which we can identify by a reflection."]
@view step_5 [layers=main,-helper,tangent,bis,parallels,-image,-goal] [ask="Since TC ⟂ AC and OO_b ⟂ AC, we have TC ∥ OO_b. What is the image of the line TC under reflection in ℓ?"] [note="The reflection sends T to A. It sends the direction OO_b to AO_b since the perpendicular bisector of AO is parallel to ℓ and reflecting across that bisector exchanges O and A while fixing O_b. Hence TC reflects to AO_b."]
@view step_6 [layers=main,-helper,tangent,bis,parallels,image,-goal] [ask="Reflection in ℓ preserves Γ. Why does this identify the inverse of O_b, and likewise the inverse of O_c?"] [note="The reflection of C belongs to Γ and to AO_b, and differs from A since C differs from T. Thus it is the inverse of O_b. Likewise the inverse of O_c is the reflection of B. Inverting and then reflecting therefore sends O_b to C and O_c to B."]
@view step_7 [layers=main,-helper,tangent,-bis,-parallels,image,goal] [ask="The three points M,O_b,O_c map to S,C,B. Why must the original points lie on a circle with A?"] [note="Their images lie on BC. Reflecting BC back in ℓ gives a line missing A as well, because T is opposite A on Γ and cannot be B or C in an acute triangle. Inversion then produces a circle through A containing M,O_b,O_c."]
# An altitude as long as the circumradius

B = (-4, 0)
C = (4, 0)
p = perp_bisector(B, C) [color=gray, dash=dashed]
O = on(p, 4/25)
Γ = circle(O, B) [color=gray]
J = midpoint(B, C) [hidden]
K = intersect(p, circle(J, dist(B, O)), same_side(O, line(B, C))) [hidden]
A = intersect(Γ, parallel(K, line(B, C)), same_side(B, p))
abc = polygon(A, B, C)
D = foot(A, B, C)
a = segment(A, D) [color=purple]
h = segment(A, O) [color=purple]
d = segment(O, D)
M = midpoint(O, D) [label_angle=90, label_dist=10]
O_b = circumcenter(A, O, C)
O_c = circumcenter(A, O, B)
b = segment(O, C) [color=teal]
c = segment(O, B) [color=teal]

aux = circle(A, O) [color=orange, layers=helper]
mid_AM = segment(A, M) [color=orange, layers=helper]

t = perp(O, line(A, O)) [color=purple, dash=dashed, layers=tangent]
S = intersect(t, line(B, C)) [color=purple, layers=tangent]
c_AS = segment(A, S) [color=purple, layers=tangent]
c_SD = segment(S, D) [color=purple, layers=tangent]

N = midpoint(A, O) [color=teal, layers=bis]
T = reflect(A, t) [color=orange, label_angle=200, layers=bis]
axisN = perp_bisector(A, O) [color=teal, layers=bis]
c_AT = segment(A, T) [color=teal, layers=bis]

par_TC = segment(T, C) [color=orange, layers=parallels]
par_OO_b = segment(O, O_b) [color=orange, layers=parallels]
par_AO_b = segment(A, O_b) [color=orange, layers=parallels]

U = reflect(C, t) [color=orange, layers=image]
V = reflect(B, t) [color=orange, layers=image]
inv_AU = segment(A, U) [color=orange, layers=image]
inv_AV = segment(A, V) [color=orange, layers=image]
inv_UV = segment(U, V) [color=orange, layers=image]

result = circumcircle(A, O_b, O_c) [color=teal, layers=goal]
