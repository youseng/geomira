@version 2
@writeup "## China TST 2024 P17\n\n$ABCDE$ is a convex pentagon with $BD=CD=AC$, and $B$, $C$, $D$, $E$ are concyclic. If $\\angle BAC+\\angle AED=180^{\\circ}$ and $\\angle DCA=\\angle BDE$, prove that $AB=DE$ or $AB=2AE$.\n"
@title "China TST 2024 P17 · Two branches from a single real number"
@layer first [visible=true]
@layer second [visible=false]
@layer rays [visible=false]
@layer centre [visible=false]
@layer angles [visible=false]
@layer equal [visible=false]
@layer double [visible=false]
@view step_1 [layers=main,first,-second,-rays,-centre,-angles,-equal,-double] [ask="Set C = 0 and D = 1 with the pentagon oriented counterclockwise. Which two directions can we encode as unit complex numbers?"] [note="Write A = a and B = 1+b. The equalities AC = BD = CD give |a| = |b| = 1. Since ∠BDE = ∠DCA and the orientation at D turns DB clockwise toward DE, we can write E = 1+tb/a where t = DE is positive."]
@view step_2 [layers=main,first,-second,rays,-centre,-angles,-equal,-double] [ask="Find the centre O of the circle through 0,1,1+b. Why does O = 1/(1−b) work?"] [note="With b* = 1/b we have O* = −b/(1−b), so O+O* = 1, giving equal distances to 0 and 1. Also O−(1+b) = b²/(1−b), of modulus |O|. The denominator is nonzero because otherwise B,C,D are collinear."]
@view step_3 [layers=main,first,-second,rays,centre,-angles,-equal,-double] [ask="Substitute E = 1+tb/a in |E−O| = |1−O|. What does this give after removing the known intersection t = 0?"] [note="Expand the two squares. Since (1−O)* = 1/(1−b), the nonzero root is t = −[(b/a)/(1−b)−a/(1−b)] = (a²−b)/(a(1−b)). Consequently E = (a²−b²)/(a²(1−b))."]
@view step_4 [layers=main,first,-second,-rays,-centre,angles,-equal,-double] [ask="The two given supplementary angles are turns from AB to AC and EA to ED. Which product must be real?"] [note="Convexity makes these two directed turns positive for the counterclockwise labelling. Their sum is 180°, so (C−A)(D−E)/[(B−A)(A−E)] is real. The numerator equals tb with t real nonzero. Hence Z = (1+b−a)(a−E)/b equals its conjugate."]
@view step_5 [layers=main,first,-second,rays,-centre,angles,-equal,-double] [ask="Use a* = 1/a and b* = 1/b in Z. Which factors remain after clearing denominators?"] [note="We have E* = (a²−b²)/(b(1−b)). Insert E and E* into Z and Z* = b(1+1/b−1/a)(1/a−E*). Multiplication of Z−Z* by a²b(1−b) gives (a−b)(ab+1)(2a²+ab−a−2b). The first factor is nonzero as a = b would give E = C."]
@view step_6 [layers=main,-first,second,-rays,-centre,-angles,equal,-double] [ask="If ab = −1, where is B relative to A? Compare the complex differences B−A and E−1."] [note="Then B = 1−1/a is the reflection of A in the perpendicular bisector of CD. Substitute b = −1/a into the formulas to obtain B−A = −(a²−a+1)/a and E−1 = −(a²−a+1)/a³. Since |a| = 1, AB = DE."]
@view step_7 [layers=main,first,-second,-rays,-centre,-angles,-equal,double] [ask="The remaining factor gives b = a(2a−1)/(2−a). Why is |B−A| twice |E−A| in this branch?"] [note="Substitution yields B−A = (3a²−4a+2)/(2−a) and E−A = (2a²−4a+3)/[2(2−a)]. The second numerator is a² times the conjugate of the first, so they have equal modulus. This gives AB = 2AE. We only needed the reality condition as a necessity, so no converse claim about arbitrary choices of a is needed."]
# A pentagon with four concyclic vertices. Switch between the first and second layers.
# Source: https://pythagoras.eisatopon.gr/p/cnt.2024.6.17
# Day 6, Problem 17.

C = (-1.5, -4)
D = (2, 3)
t = param(0.36, 0.55, 0.451)
x = (1-t*t)/(1+t*t)
y = 2*t/(1+t*t)
A = translate(homothety(D, C, x), C, homothety(rotate(D, C, 90), C, y))
ac = segment(A, C) [color=teal]
X = reflect(D, A) [hidden]
Y = reflect(A, D) [hidden]
B = translate(D, C, spiral(X, C, Y, C, A)) [layers=first]
ω = circle(B, C, D) [color=blue, layers=first]
E = intersect(ω, line(D, rotate(B, D, -angle(D, C, A))), other(D)) [layers=first]
p = polygon(A, B, C, D, E) [layers=first]
bd = segment(B, D) [color=teal, layers=first]
B_2 = reflect(A, perp_bisector(C, D)) [label="B", layers=second]
γ = circle(B_2, C, D) [color=blue, layers=second]
E_2 = intersect(γ, line(D, rotate(B_2, D, -angle(D, C, A))), other(D)) [label="E", layers=second]
q = polygon(A, B_2, C, D, E_2) [layers=second]
bd_2 = segment(B_2, D) [color=teal, layers=second]

dir_CA = segment(C, A) [color=orange, layers=rays]
dir_CD = segment(C, D) [color=orange, layers=rays]
dir_DB = segment(D, B) [color=orange, layers=rays]
dir_DE = segment(D, E) [color=orange, layers=rays]
m_DCA = mark_angle(D, C, A) [color=orange, layers=rays]
m_BDE = mark_angle(B, D, E) [color=orange, layers=rays]

O = center(ω) [color=orange, layers=centre]
rad_OD = segment(O, D) [color=teal, layers=centre]
rad_OC = segment(O, C) [color=teal, layers=centre]
rad_OB = segment(O, B) [color=teal, layers=centre]
rad_OE = segment(O, E) [color=teal, layers=centre]

sup_BAC = mark_angle(B, A, C) [color=orange, layers=angles]
sup_AED = mark_angle(A, E, D) [color=orange, layers=angles]
sides_AC = segment(A, C) [color=orange, layers=angles]
sides_ED = segment(E, D) [color=orange, layers=angles]

pair_AB_2 = segment(A, B_2) [color=purple, layers=equal]
pair_DE_2 = segment(D, E_2) [color=purple, layers=equal]
axis = perp_bisector(C, D) [color=orange, dash=dashed, layers=equal]

K = midpoint(A, B) [color=purple, layers=double]
dbl_AK = segment(A, K) [color=purple, layers=double]
dbl_KB = segment(K, B) [color=purple, layers=double]
dbl_AE = segment(A, E) [color=purple, layers=double]
