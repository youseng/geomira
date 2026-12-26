@version 2
@writeup "## China TST 2019 P11\n\nLet $M$ be the midpoint of $BC$ of triangle $ABC$. The circle with diameter $BC$, $\\omega$, meets $AB,AC$ at $D,E$ respectively. $P$ lies inside $\\triangle ABC$ such that $\\angle PBA=\\angle PAC, \\angle PCA=\\angle PAB$, and $2PM\\cdot DE=BC^2$. Point $X$ lies outside $\\omega$ such that $XM\\parallel AP$, and $\\frac{XB}{XC}=\\frac{AB}{AC}$. Prove that $\\angle BXC +\\angle BAC=90^{\\circ}$.\n"
@title "China TST 2019 P11 · Two ratios and one reciprocal point"
@layer pair [visible=false]
@layer inverse [visible=false]
@layer direction [visible=false]
@layer lengths [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-pair,-inverse,-direction,-lengths,-goal] [ask="On the complex plane set B = −1, C = 1, M = 0 and A = a = x+iy with y > 0. Which two triangles involving P are directly similar?"] [note="By the two angle equalities, ABP and CAP are similar with the indicated correspondence. The interior position ensures the same orientation. Thus (a−p)/(1−p) = (−1−p)/(a−p), where p represents P. Squaring out gives 2ap = a²+1."]
@view step_2 [layers=main,pair,-inverse,-direction,-lengths,-goal] [ask="So p = (a+1/a)/2. How can we draw 1/a? What does the length DE say about the angle α = ∠BAC?"] [note="Invert A in the unit circle then reflect in BC to obtain 1/a. Also D,E are the altitude feet from C,B. Since ∠DCE is a right angle offset from α, chord DE has length 2|cos α|. Thus |p| |cos α| = 1. The angle α is acute because |p| > 1 and P is inside the triangle, so A lies outside the closed unit disk."]
@view step_3 [layers=main,-pair,inverse,-direction,-lengths,-goal] [ask="Put r = |a|² and L = |a²−1| = AB·AC. Why does |p| cos α = 1 simplify to 2y = (r−1)²/(r+1)?"] [note="We have cos α = (r−1)/L, sin α = 2y/L, L²=(r−1)²+4y² and 4r|p|² = |a²+1|² = (r+1)²−4y². Multiply out the squared equation to obtain (r−1)⁴ = 4y²(r+1)². Both y and r−1 are positive. Hence tan α = (r−1)/(r+1), which we call t."]
@view step_4 [layers=main,-pair,inverse,direction,-lengths,-goal] [ask="Write X=(u,v) and s = u²+v². What equations come from the distance ratio and XM ∥ AP?"] [note="The squared distance ratio gives u/(s+1) = x/(r+1). Since 2(a−p) = a−1/a, a direction of AP is (x(r−1), y(r+1)). Hence v/u = y(r+1)/[x(r−1)]. Here x ≠ 0 under the distinct-line convention for parallels. The combined result is 2v/(s+1) = 2y/(r−1) = t."]
@view step_5 [layers=main,-pair,-inverse,direction,lengths,-goal] [ask="We have 2u/(s+1) = 2x/(r+1) and 2v/(s+1) = t. What happens when we square and add?"] [note="The sum gives 4s/(s+1)² = 4(r−y²)/(r+1)²+t². Now 4r/(r+1)² = 1−t² and 2y/(r+1) = t². Hence 4s/(s+1)² = 1−t⁴ and (s−1)/(s+1) = t² because X is outside the circle."]
@view step_6 [layers=main,-pair,-inverse,-direction,lengths,goal] [ask="How does the outside condition let us compare the two angles by ordinary tangents?"] [note="Since s > 1, ∠BXC is acute and its tangent is 2v/(s−1), with v > 0. Dividing t by t² gives 1/t. Thus ∠BXC and α are complementary."]
@view step_7 [layers=main,pair,-inverse,-direction,-lengths,goal] [ask="Why would allowing the two parallel lines to coincide cause trouble?"] [note="When x = 0 both lines are the perpendicular bisector of BC and the distance ratio is automatic. For example let a = iy with y > 1 and y+1/y = 1+√5. Then p = i(y−1/y)/2 is interior and satisfies the angle and product conditions by the same identities. X could have any height above 1 on this axis, giving varying angles. The usual requirement of distinct parallel lines avoids this ambiguity."]
# Two angle conditions and a point outside a circle on a diameter
# Source: https://artofproblemsolving.com/community/c6h1800015p11945635
# Test 2, Day 2, Problem 5.

B = (-4, 0)
C = (4, 0) [label_angle=0]
M = midpoint(B, C) [label_angle=155, label_dist=8]
ω = diameter_circle(B, C) [color=blue]
name = text(rotate(B, M, 123), "ω") [color=blue, label_angle=303, label_dist=15]
h = param(7.85, 8.27, 8.04)
y = (h-1)*(h-1)/(2*(h+1))
x = sqrt(h-y*y)
U = homothety(C, M, x) [hidden]
A = translate(U, M, homothety(rotate(C, M, 90), M, y))
abc = polygon(A, B, C)
D = intersect(ω, line(A, B), other(B)) [color=blue]
E = intersect(ω, line(A, C), other(C)) [color=blue]
de = segment(D, E) [color=blue]
P = midpoint(A, reflect(homothety(A, M, 1/h), line(B, C))) [color=teal, label_angle=340, label_dist=7]
ap = segment(A, P) [color=teal]
bp = segment(B, P) [color=teal]
cp = segment(C, P) [color=teal]
pm = segment(P, M) [dash=dashed, color=teal]
W = homothety(C, M, (h+1)/(2*x)) [hidden]
X = intersect(circle(W, A), parallel(M, line(A, P)), far_from(M)) [color=purple]
xb = segment(X, B) [color=purple]
xc = segment(X, C) [color=purple]
xm = segment(X, M) [color=purple, dash=dashed]

sim_AB = segment(A, B) [color=orange, layers=pair]
sim_AC = segment(A, C) [color=orange, layers=pair]
sim_AP = segment(A, P) [color=orange, layers=pair]
sim_BP = segment(B, P) [color=orange, layers=pair]
sim_CP = segment(C, P) [color=orange, layers=pair]

J = homothety(A, M, dist(M,B)*dist(M,B)/(dist(M,A)*dist(M,A))) [color=orange, layers=inverse]
L = reflect(J, line(B, C)) [label="1/a", color=orange, label_angle=0, label_dist=8, layers=inverse]
inv_AL = segment(A, L) [color=orange, layers=inverse]
inv_JL = segment(J, L) [color=orange, layers=inverse]

dir_AP = segment(A, P) [color=purple, layers=direction]
dir_XM = segment(X, M) [color=purple, layers=direction]

len_XB = segment(X, B) [color=teal, layers=lengths]
len_XC = segment(X, C) [color=teal, layers=lengths]
len_AB = segment(A, B) [color=teal, layers=lengths]
len_AC = segment(A, C) [color=teal, layers=lengths]

goal_BXC = mark_angle(B, X, C) [color=orange, layers=goal]
goal_BAC = mark_angle(B, A, C) [color=orange, layers=goal]
