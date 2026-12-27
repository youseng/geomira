@version 2
@writeup "## China TST 2022 P20\n\nAs shown, in convex quadrilateral $ABCD$, the incenters of $\\triangle ABC$ and $\\triangle ADC$ are $I$ and $J$, respectively. It is known that $IJ$, $AC$, and $BD$ meet at one point $P$. The line through $P$ perpendicular to $BD$ meets the external angle bisector of $\\angle BAD$ at $E$ and the external angle bisector of $\\angle BCD$ at $F$. Prove that $PE=PF$.\n"
@title "China TST 2022 P20 · Recognizing an ellipse after inversion"
@layer start [visible=true]
@layer weights [visible=false]
@layer images [visible=false]
@layer conic [visible=false]
@layer tangents [visible=false]
@layer cuts [visible=false]
@layer equal [visible=false]
@layer answer [visible=false]
@view step_1 [layers=main,start,-weights,-images,-conic,-tangents,-cuts,-equal,-answer] [ask="With P as origin write A = xn, C = −yn, B = ue and D = −ve for unit directions n,e and lengths. How can we encode PI?"] [note="The incentre has barycentric weights proportional to the opposite side lengths. Hence PI has direction (x·BC−y·AB)n + u·AC e. Similarly PJ has direction (x·CD−y·AD)n − v·AC e. We have reduced the condition to a comparison of two coefficients."]
@view step_2 [layers=main,start,weights,-images,-conic,-tangents,-cuts,-equal,-answer] [ask="Collinearity gives x(v·BC+u·CD) = y(v·AB+u·AD). What distance sums appear after inversion at P with power uv?"] [note="Mark images by primes. The distance formula A′B′ = uv·AB/(PA·PB) gives A′B′ = v·AB/x and A′D′ = u·AD/x. The C counterparts have y instead of x. Divide the equation by xy to obtain A′B′+A′D′ = C′B′+C′D′."]
@view step_3 [layers=main,start,-weights,images,-conic,-tangents,-cuts,-equal,-answer] [ask="Thus A′,C′ lie on one ellipse with foci B′,D′. Why is the external angle bisector at either point a tangent?"] [note="The gradient of the distance sum is the sum of two unit vectors pointing away from the foci, normal to the ellipse and parallel to the internal angle bisector. The external bisector is perpendicular to that normal. We want to identify these tangents as A′E′ and C′F′."]
@view step_4 [layers=main,-start,-weights,images,conic,-tangents,-cuts,-equal,-answer] [ask="In complex coordinates at P, let j be the unit direction of AX. What is the unit direction of A′X′?"] [note="Here X can stand for B, D or E. Write a and z for the unit directions of PA and PX. Since inversion is uv divided by the conjugate, subtracting the two images gives the unit direction −az j* where * means conjugation. For X = B,D the factors z are opposite. For X = E the factor is a quarter turn from either, since PE ⟂ BD."]
@view step_5 [layers=main,-start,-weights,images,conic,tangents,-cuts,-equal,-answer] [ask="AE is parallel to the difference of the unit directions of AB and AD. What happens to this difference after inversion?"] [note="The opposite factors at B and D turn that conjugated difference into a multiple of the sum of the two new unit directions. The extra quarter turn at E makes A′E′ perpendicular to this sum. Thus A′E′ is tangent. The same argument applies at C′ with F′. Both E′ and F′ lie on the perpendicular to BD through P."]
@view step_6 [layers=main,-start,-weights,images,conic,tangents,cuts,-equal,-answer] [ask="Take BD horizontal and the ellipse (X−h)²/a²+Y²/b²=1. For a chord endpoint (mt,nt) on A′C′, where does its tangent meet X=0?"] [note="The tangent equation is (mt−h)(X−h)/a² + ntY/b² = 1. Thus its intercept is Y = (b²/n)[(1−h²/a²)/t + hm/a²]. Here n ≠ 0 because the diagonals are distinct. To compare intercepts it suffices to sum the reciprocals of the two signed chord parameters."]
@view step_7 [layers=main,-start,-weights,images,conic,-tangents,cuts,equal,-answer] [ask="Substitution gives (m²/a²+n²/b²)t²−2hmt/a²+h²/a²−1 = 0. What does Vieta say about the two intercepts?"] [note="Their reciprocal parameters sum to −2hm/(a²−h²). This is valid since P lies strictly between the foci and inside the ellipse. Substitution into the two intercept formulas shows their sum is zero. Thus P bisects E′F′."]
@view step_8 [layers=main,start,-weights,-images,-conic,-tangents,-cuts,-equal,answer] [ask="Why does the statement follow for E and F as well? Which use of perpendicularity was decisive?"] [note="Inversion preserves each ray and replaces distance r by uv/r. Equal inverse distances therefore give PE = PF. Perpendicularity supplied exactly the extra quarter turn needed to transform the exterior bisectors into ellipse tangents."]
# Concurrent diagonals and the line through two incenters
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=85
# Test 4, Day 1, Problem 2. English translation from Chinese.

B = (3.8, 2.2) [layers=start]
D = (-3.8, -2.2) [layers=start]
P = on(segment(B, D), 0.392)
s = param(1.25, 2.45, 1.65)
t = param(0.33, 0.71, 0.487)
x = (1-t*t)/(1+t*t)
y = 2*t/(1+t*t)
H = midpoint(B, D) [hidden]
R = translate(P, H, D) [hidden]
V = translate(homothety(R, P, x), P, homothety(rotate(R, P, -90), P, y)) [hidden]
p = (dist(P, B)-dist(P, D))/dist(B, D)
h = 1 + y*y/(s*s-1)
u = p*x
z = sqrt(u*u+(s*s-p*p)*h)
k = (1-p*p)*h
A = homothety(V, P, k/(u+z)) [layers=start]
C = homothety(V, P, k/(u-z)) [layers=start]
q = polygon(A, B, C, D) [layers=start]
ac = segment(A, C) [layers=start]
bd = segment(B, D) [layers=start]
I = incenter(A, B, C) [color=teal, layers=start]
J = incenter(A, D, C) [color=teal, layers=start]
ij = segment(I, J) [color=teal, width=2, layers=start]
g = perp(P, bd) [hidden]
E = intersect(g, ext_bisector(B, A, D)) [color=purple, layers=start]
F = intersect(g, ext_bisector(B, C, D)) [color=purple, layers=start]
ae = segment(A, E) [dash=dashed, layers=start]
cf = segment(C, F) [dash=dashed, layers=start]
ef = segment(E, F) [color=purple, width=2, layers=start]

wt_AI = segment(A, I) [color=orange, layers=weights]
wt_CI = segment(C, I) [color=orange, layers=weights]
wt_AJ = segment(A, J) [color=orange, layers=weights]
wt_CJ = segment(C, J) [color=orange, layers=weights]

A_1 = homothety(A, P, dist(P,B)*dist(P,D)/(dist(A,P)*dist(A,P))) [label="A′", color=teal, layers=images]
B_1 = reflect(D, P) [label="B′", color=orange, layers=images]
C_1 = homothety(C, P, dist(P,B)*dist(P,D)/(dist(C,P)*dist(C,P))) [label="C′", color=teal, layers=images]
D_1 = reflect(B, P) [label="D′", color=orange, layers=images]
focusLine = segment(B_1, D_1) [color=gray, layers=images]
sec = segment(A_1, C_1) [color=teal, layers=images]

oval = ellipse(B_1, D_1, A_1) [color=teal, layers=conic]

E_1 = homothety(E, P, dist(P,B)*dist(P,D)/(dist(E,P)*dist(E,P))) [label="E′", color=purple, layers=tangents,equal]
F_1 = homothety(F, P, dist(P,B)*dist(P,D)/(dist(F,P)*dist(F,P))) [label="F′", color=purple, layers=tangents,equal]
l1 = line(A_1, E_1) [color=purple, layers=tangents,equal]
l2 = line(C_1, F_1) [color=purple, layers=tangents,equal]

vertical = line(E_1, F_1) [color=orange, dash=dashed, layers=cuts]

parts_PE_1 = segment(P, E_1) [color=purple, layers=equal]
parts_PF_1 = segment(P, F_1) [color=purple, layers=equal]

result_PE = segment(P, E) [color=orange, layers=answer]
result_PF = segment(P, F) [color=orange, layers=answer]
