@version 2
@writeup "## China TST 2017 P20\n\nIn $\\triangle ABC$, the excircle of $A$ is tangent to segment $BC$, line $AB$ and line $AC$ at $E,D,F$, respectively. $EZ$ is a diameter of the circle. $B_1$ and $C_1$ are on $DF$, and $BB_1\\perp BC$, $CC_1\\perp BC$. Lines $ZB_1,ZC_1$ intersect $BC$ at $X,Y$, respectively. Line $EZ$ and line $DF$ intersect at $H$, and $ZK$ is perpendicular to $FD$ at $K$. If $H$ is the orthocenter of $\\triangle XYZ$, prove that $H,K,X,Y$ are concyclic.\n"
@title "China TST 2017 P20 · A reciprocal sum and a radical axis"
@layer contacts [visible=false]
@layer level [visible=false]
@layer altitudes [visible=false]
@layer diameter [visible=false]
@layer target [visible=false]
@view step_1 [layers=main,-contacts,-level,-altitudes,-diameter,-target] [ask="Use E = (0,0), Z = (0,2), B = (−b,0), C = (c,0), taking positive height towards Z. Which lines contain ED and EF?"] [note="The circle has equation x²+y² = 2y with centre J = (0,1). A contact at D = (x,y) gives (D−J)·(B−D) = 0. Substituting the circle equation gives y = −bx, so D = (−2b,2b²)/(1+b²). The same argument gives y = cx for EF and F = (2c,2c²)/(1+c²)."]
@view step_2 [layers=main,contacts,-level,-altitudes,-diameter,-target] [ask="Put w = 1+bc. Show DF has equation y = h+mx with h = 2bc/w and m = (c−b)/w. How high are B₁ and C₁?"] [note="Substitution of D,F verifies the equation. The height at −b is h−bm = b(b+c)/w, while at c it is h+cm = c(b+c)/w. The common factor suggests using reciprocal intercepts of the lines from Z."]
@view step_3 [layers=main,-contacts,level,-altitudes,-diameter,-target] [ask="Write X = (u,0) and Y = (v,0). If (a,k) is on ZX then 1/u = (2−k)/(2a). How does this simplify 1/u+1/v?"] [note="Apply the intercept formula at B₁,C₁. We get 1/u = −1/b+(b+c)/(2w) and 1/v = 1/c−(b+c)/(2w). Addition cancels the common term, so 1/u+1/v = (b−c)/(bc) = −2m/h."]
@view step_4 [layers=main,-contacts,-level,altitudes,-diameter,-target] [ask="Now use H = (0,h) as orthocentre. What product comes from XH ⟂ YZ? How does it determine u+v?"] [note="The dot product of (−u,h) and (−v,2) vanishes, giving uv = −2h. Multiplying the reciprocal sum by this product yields u+v = 4m. Both coefficients of the circle equation on the base are now known."]
@view step_5 [layers=main,-contacts,-level,altitudes,-diameter,target] [ask="Which circle through H and K is immediate from the right angle? Write its equation alongside that of the circle HXY."] [note="The diameter ZH gives x²+y²−(h+2)y+2h = 0. For HXY start with x²+y²−4mx−2h and add a multiple of y to make it vanish at H. The result is x²+y²−4mx−(h−2)y−2h = 0."]
@view step_6 [layers=main,-contacts,-level,-altitudes,diameter,target] [ask="Subtract the equations. Where are all points of equal power? Why does K lie on both circles?"] [note="The difference is 4(y−h−mx), zero precisely on DF. Since K is the foot from Z on DF, it lies both on this radical axis and on the diameter circle. Its power for HXY therefore vanishes."]
@view step_7 [layers=main,-contacts,level,-altitudes,diameter,target] [ask="Which of the two pieces of arithmetic used the orthocentre assumption, and what did tangency alone already give?"] [note="Tangency gave the reciprocal sum. Orthogonality supplied the product, hence also the ordinary sum. Looking for the two coefficients of a circle on the base is a reason to try these symmetric expressions in other intercept problems."]
# An A-excircle and the orthocenter of a second triangle
# Source: https://artofproblemsolving.com/community/c6h1409467p7910813
# Test 4, Day 1, Problem 2.

E = (0, 0)
J = (0, -3.5) [color=orange, layers=contacts]
ω = circle(J, E) [color=blue]
Z = reflect(E, J)
ez = segment(E, Z) [color=blue]
p = param(0.515, 0.585, 0.576)
s = (1+p) * sqrt((3-p)/(2+p))
b = (s + sqrt(s*s - 4*p))/2
c = (s - sqrt(s*s - 4*p))/2
B = homothety(rotate(J, E, -90), E, b)
C = homothety(rotate(J, E, 90), E, c) [label_angle=75]
D = tangent_point(B, ω, far_from(E)) [color=blue, width=2.5]
F = tangent_point(C, ω, far_from(E)) [color=blue]
A = intersect(line(B, D), line(C, F))
ad = segment(A, D)
af = segment(A, F)
df = segment(D, F) [color=teal, width=2]
g = line(B, C) [hidden]
B_1 = intersect(perp(B, g), line(D, F)) [color=teal, label_angle=280, label_dist=11, width=2.5]
C_1 = intersect(perp(C, g), line(D, F)) [color=teal, label_angle=290, label_dist=11]
bb = segment(B, B_1) [color=teal]
cc = segment(C, C_1) [color=teal]
X = intersect(g, line(Z, B_1))
Y = intersect(g, line(Z, C_1))
xy = segment(X, Y)
xz = segment(X, Z)
yz = segment(Y, Z)
H = intersect(line(E, Z), line(D, F)) [color=purple, label_angle=45, width=2.5]
K = foot(Z, D, F) [color=purple, label_angle=145, width=2.5]
zk = segment(Z, K) [color=purple]

ed_ED = segment(E, D) [color=orange, layers=contacts]
ed_EF = segment(E, F) [color=orange, layers=contacts]
ed_JD = segment(J, D) [color=orange, layers=contacts]
ed_JF = segment(J, F) [color=orange, layers=contacts]
r_JDB = mark_right(J, D, B) [color=teal, layers=contacts]
r_JFC = mark_right(J, F, C) [color=teal, layers=contacts]

vert_BB_1 = segment(B, B_1) [color=orange, layers=level]
vert_CC_1 = segment(C, C_1) [color=orange, layers=level]
vert_ZB_1 = segment(Z, B_1) [color=orange, layers=level]
vert_ZC_1 = segment(Z, C_1) [color=orange, layers=level]

alt_XH = segment(X, H) [color=orange, layers=altitudes]
alt_YH = segment(Y, H) [color=orange, layers=altitudes]
alt_ZX = segment(Z, X) [color=orange, layers=altitudes]
alt_ZY = segment(Z, Y) [color=orange, layers=altitudes]

dia = diameter_circle(Z, H) [color=teal, dash=dashed, layers=diameter]
r_ZKH = mark_right(Z, K, H) [color=teal, layers=diameter]

goal = circumcircle(H, X, Y) [color=purple, dash=dashed, layers=target]
