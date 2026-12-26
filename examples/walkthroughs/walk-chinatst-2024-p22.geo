@version 2
@writeup "## China TST 2024 P22\n\n$ABC$ is an isosceles triangle with $AB=AC$. A moving point $D$ satisfies $AD\\parallel BC$ and $BD>CD$. A moving point $E$ lies on the arc $BC$ of the circumcircle of $ABC$ not containing $A$, with $EB<EC$. The point $F$ on ray $BC$ satisfies $\\angle ADE=\\angle DFE$. If ray $FD$ meets ray $BA$ at $X$ and ray $CA$ at $Y$, prove that $\\angle XEY$ is constant.\n"
@title "China TST 2024 P22 · A fixed half-angle from two moving points"
@layer coords [visible=false]
@layer tangent [visible=false]
@layer extension [visible=false]
@layer vectors [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-coords,-tangent,-extension,-vectors,-goal] [ask="Take B=(−1,0), C=(1,0), A=(0,h) and D=(d,h). Write E=(x,−y). What signs and circle equation follow?"] [note="The length inequalities give d > 0 and x < 0. Also y > 0 on the open arc away from A. The circle through A,B,C has equation X²+Y²−(h−1/h)Y = 1. With u = h+y this simplifies to x²+yu = 1+y/h and x²+u² = (1+h²)u/h."]
@view step_2 [layers=main,coords,-tangent,-extension,-vectors,-goal] [ask="Write F=(f,0). Since ∠DFE = ∠ADE is acute, why must f be outside [x,d]? Can it be left of x?"] [note="We need FD·FE = (d−f)(x−f)−hy > 0 for the vector dot product. Suppose −1 ≤ f < x. Compare cotangents using dot product divided by absolute cross product. We get u[(d−f)(x−f)−hy] = (d−x)[y(d−f)+h(x−f)]. Expansion gives u(f−x)² = y[(d−x)²+u²]. But (f−x)² ≤ (1+x)² < 1−x² < yu, impossible."]
@view step_3 [layers=main,coords,tangent,-extension,-vectors,-goal] [ask="Thus f > d. Why does the circle through D,E,F touch AD at D? Put t = f−d. How can we find t²?"] [note="F and A are on opposite sides of DE since F lies right of D and below it. The tangent–chord converse gives tangency at D. Its centre H lies directly below D with radius ρ = [(d−x)²+u²]/(2u) by HE = HD. Then HF² = ρ² gives t² = 2ρh−h² = 1+hd(d−2x)/u. Thus t > 1."]
@view step_4 [layers=main,-coords,-tangent,extension,-vectors,-goal] [ask="Let X = A+s(A−B), Y = A+r(A−C). The line FD has equation Z + tW/h = f in coordinates (Z,W). Find s and r."] [note="Substitution gives s = d/(t+1), r = d/(t−1), both positive. The two placements are beyond A. Their common denominator t²−1 is where the circle equation will cancel the moving d."]
@view step_5 [layers=main,-coords,-tangent,extension,vectors,-goal] [ask="Why does sr−x(r−s) lose its dependence on d? Which expression in E does it equal?"] [note="The numerator over t²−1 is d²−2dx, so sr−x(r−s) = u/h. This is exactly (x²+u²)/(1+h²) from the original circle. Try using that equality in the dot and cross products of EX and EY to test a constant cotangent."]
@view step_6 [layers=main,-coords,-tangent,-extension,vectors,-goal] [ask="For EX=(s−x,u+hs), EY=(−r−x,u+hr), subtract h times their cross product from their dot product. What remains?"] [note="Direct expansion leaves x²+u²−(1+h²)[sr−x(r−s)] = 0. The cross product is u(s+r)+h[2sr+x(s−r)], positive since r > s and x < 0. Hence cot ∠XEY = h independently of D and E."]
@view step_7 [layers=main,coords,-tangent,-extension,-vectors,goal] [ask="What angle of the original triangle has cotangent h? Where did the ray restriction on F enter?"] [note="AM is the altitude and angle bisector, with M the midpoint of BC. In right triangle AMC we have cot ∠MAC = h, so ∠XEY = ∠BAC/2. The restriction f ≥ −1 ruled out the other cotangent branch and let us take the positive value of t."]
# Two moving points and a line meeting two rays from the base
# Source: https://pythagoras.eisatopon.gr/p/cnt.2024.8.22
# Day 8, Problem 22.

B = (-2.5, 0)
C = (2.5, 0)
M = midpoint(B, C) [color=orange, layers=coords]
A = homothety(rotate(C, M, 90), M, 6/5)
ω = circle(A, B, C) [color=blue]
D = homothety(translate(A, B, C), A, 1.15) [color=teal]
E = on(ω, 237) [color=teal]
ad = segment(A, D)
de = segment(D, E) [color=teal]
H = intersect(perp(D, ad), perp_bisector(D, E)) [color=teal, layers=tangent]
F = intersect(circle(H, D), ray(B, C), far_from(B))
bf = segment(B, F)
fe = segment(F, E) [color=teal]
X = intersect(ray(F, D), ray(B, A)) [color=purple]
Y = intersect(ray(F, D), ray(C, A)) [color=purple]
bx = segment(B, X)
cy = segment(C, Y)
fy = segment(F, Y)
ex = segment(E, X) [color=purple]
ey = segment(E, Y) [color=purple]
α = mark_angle(X, E, Y) [color=purple, layers=vectors]

axis_AM = segment(A, M) [color=orange, layers=coords]
axis_MB = segment(M, B) [color=orange, layers=coords]
axis_MC = segment(M, C) [color=orange, layers=coords]
r_AMC = mark_right(A, M, C) [color=teal, layers=coords]

aux = circle(H, D) [color=teal, layers=tangent]
rad_HE = segment(H, E) [color=teal, layers=tangent]
rad_HF = segment(H, F) [color=teal, layers=tangent]
rad_HD = segment(H, D) [color=teal, layers=tangent]
r_ADH = mark_right(A, D, H) [color=teal, layers=tangent]

ext_AX = segment(A, X) [color=orange, layers=extension]
ext_AY = segment(A, Y) [color=orange, layers=extension]
ext_FD = segment(F, D) [color=orange, layers=extension]

vec_EX = segment(E, X) [color=purple, layers=vectors]
vec_EY = segment(E, Y) [color=purple, layers=vectors]

target_MAC = mark_angle(M, A, C) [color=orange, layers=goal]
target_XEY = mark_angle(X, E, Y) [color=orange, layers=goal]
