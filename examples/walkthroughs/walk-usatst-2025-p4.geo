@version 2
@writeup "## USA TST 2025 P4\n\nLet $ABC$ be a triangle, and let $X$, $Y$, and $Z$ be collinear points such that $AY=AZ$, $BZ=BX$, and $CX=CY$. Points $X'$, $Y'$, and $Z'$ are the reflections of $X$, $Y$, and $Z$ over $BC$, $CA$, and $AB$, respectively. Prove that if $X'Y'Z'$ is a nondegenerate triangle, then its circumcenter lies on the circumcircle of $ABC$.\n"
@title "USA TST 2025 P4 · Three reflections and one translation"
@layer feet [visible=false]
@layer side [visible=false]
@layer candidate [visible=false]
@layer one [visible=false]
@layer shifts [visible=false]
@layer final [visible=false]
@view step_1 [layers=main,-feet,-side,-candidate,-one,-shifts,-final] [ask="Take the circumcircle of ABC as the complex unit circle, with XYZ horizontal. What do the three equalities say about projections?"] [note="Write a,b,c for the unit coordinates of A,B,C. Write x,y,z for the real parts of X,Y,Z. For distinct points the equal lengths give 2 Re(a) = y+z, 2 Re(b) = z+x, 2 Re(c) = x+y. These relations identify the base points without using the triangle’s side slopes."]
@view step_2 [layers=main,feet,-side,-candidate,-one,-shifts,-final] [ask="Put s = a+b+c. Why do the three complex numbers s−2 Re(a), s−2 Re(b), s−2 Re(c) form a translate of X,Y,Z?"] [note="Adding the last two projection equations and subtracting the first gives x = Re(s) − 2 Re(a), with analogous y,z. Thus the new points have the same horizontal coordinates as X,Y,Z and a shared height Im(s). All three have shifted by the same vertical vector."]
@view step_3 [layers=main,feet,side,-candidate,-one,-shifts,-final] [ask="If a point O reflects across BC to the translate of X, what would OX′ equal? What if this happens on all three sides?"] [note="Reflecting both endpoints preserves distance. Thus OX′ is the distance between X and the image of O in BC. If that image is the translate just found, OX′ equals the length of the common shift. The same would hold for OY′ and OZ′. We need one O that gives all three translated points."]
@view step_4 [layers=main,-feet,side,candidate,-one,-shifts,-final] [ask="For a complex coordinate p, why is its reflection in BC equal to b + c − bc p*, where * means conjugation?"] [note="The formula defines an orientation-reversing isometry, since |bc| = 1. It fixes b and c individually using b* = 1/b and c* = 1/c, so it is reflection in their line. We want the result to be s − 2 Re(a) = b + c − a*."]
@view step_5 [layers=main,-feet,-side,candidate,one,-shifts,-final] [ask="We need bc p* = a*. What unit number p works at all three vertices?"] [note="Take p = abc. Indeed bc p* = bc/(abc) = 1/a = a*. The other two images follow by cycling a,b,c. The candidate O therefore belongs to the original unit circle and has exactly the required reflections."]
@view step_6 [layers=main,-feet,-side,candidate,-one,shifts,-final] [ask="Reflect both ends of OX′, OY′ and OZ′. Which three equal distances result, and why does that determine O?"] [note="The three distances are the lengths of the common vertical translations from X,Y,Z to the reflected images of O. Since X′Y′Z′ is nondegenerate, the equidistant point is its unique circumcentre. We already know O is on the circumcircle of ABC."]
@view step_7 [layers=main,-feet,-side,candidate,-one,-shifts,final] [ask="Where did distinctness of the three collinear points enter? What if just X and Y coincide?"] [note="The projection equations use distinct points. If X = Y differs from Z, AB is the perpendicular bisector of XZ, hence Z′ = X. Then C is equally far from X′,Y′,Z′ by reflection, so the result holds too. As usual the three collinear points are understood to determine a line. Allowing all three to coincide would break the claim, for example at the centre of an equilateral ABC."]
# Three collinear points and their reflections across the sides
# Source: https://web.evanchen.cc/exams/IMO-2025-TST.pdf

X = (-4, 0)
Z = (4, 0)
base = segment(X, Z)
Y = on(base, 13/32)
xz = segment(X, Z) [color=teal]
pa = perp_bisector(Y, Z) [color=gray, dash=dashed]
A = on(pa, -22/19)
pb = perp_bisector(X, Z) [color=gray, dash=dashed]
B = on(pb, -3/16)
pc = perp_bisector(X, Y) [color=gray, dash=dashed]
C = on(pc, -11/13) [label_angle=295, label_dist=15]
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
X' = reflect(X, line(B, C))
Y' = reflect(Y, line(C, A))
Z' = reflect(Z, line(A, B))
x = segment(X, X') [color=gray, dash=dashed]
y = segment(Y, Y') [color=gray, dash=dashed]
z = segment(Z, Z') [color=gray, dash=dashed]
t = polygon(X', Y', Z') [color=blue]
u = circumcircle(X', Y', Z') [color=blue, layers=final]
U = center(w) [hidden]
D = translate(homothety(Z, X, radius(w) / dist(X, Z)), X, U) [hidden]
E = spiral(A, U, D, U, B) [hidden]
O = spiral(E, U, D, U, C) [color=orange, layers=candidate]
R = reflect(O, line(B, C)) [label="", layers=one,shifts]
S = reflect(O, line(C, A)) [label="", layers=shifts]
T = reflect(O, line(A, B)) [label="", layers=shifts]

J = midpoint(Y, Z) [label="", layers=feet]
K = midpoint(Z, X) [label="", layers=feet]
L = midpoint(X, Y) [label="", layers=feet]
drop_AJ = segment(A, J) [color=orange, layers=feet]
drop_BK = segment(B, K) [color=orange, layers=feet]
drop_CL = segment(C, L) [color=orange, layers=feet]

side_BC = segment(B, C) [color=orange, layers=side]

one_OR = segment(O, R) [color=orange, layers=one]
one_XR = segment(X, R) [color=orange, layers=one]

up_XR = segment(X, R) [color=orange, layers=shifts]
up_YS = segment(Y, S) [color=orange, layers=shifts]
up_ZT = segment(Z, T) [color=orange, layers=shifts]
up_RT = segment(R, T) [color=orange, layers=shifts]

rx = segment(O, X') [color=orange, layers=final]
ry = segment(O, Y') [color=orange, layers=final]
rz = segment(O, Z') [color=orange, layers=final]
