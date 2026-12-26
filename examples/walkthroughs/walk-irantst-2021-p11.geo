@version 2
@writeup "## Iran TST 2021 P11\n\nPoint $X$ is chosen inside of a non-trapezoid quadrilateral $ABCD$ such that $\\angle AXD+\\angle BXC=180$. Suppose the angle bisector of $\\angle ABX$ meets the $D$-altitude of triangle $ADX$ at $K$, and the angle bisector of $\\angle DCX$ meets the $A$-altitude of triangle $ADX$ at $L$. Let $BK\\perp CX$ and $CL\\perp BX$. If the circumcenter of $ADX$ lies on the line $KL$, prove that $KL\\perp AD$.\n"
@title "Iran TST 2021 P11 · Choose coordinates adapted to the altitudes"
@layer mirror [visible=false]
@layer wedge [visible=false]
@layer radii [visible=false]
@layer axes [visible=false]
@layer result [visible=false]
@view start [layers=main,-mirror,-wedge,-radii,-axes,-result] [ask="Put X at the origin. Take u,v as unit vectors toward B,C, with angle θ from u to v positive. What does reflection across BK do?"] [note="Let x = cos θ, p = AB, q = CD, BX = p(a+1), CX = q(d+1). The bisector BK is perpendicular to v, so reflecting direction −u gives −u+2xv, the direction BA. Similarly CD has direction −v+2xu. Therefore A = p(au+2xv) and D = q(2xu+dv). Here x ≠ 0, or the bisectors would have collapsed angles."]
@view order [layers=main,mirror,-wedge,-radii,-axes,-result] [ask="How does the fact that X is inside fix the orientation of angle AXD? Consider the four signed turns about X."] [note="The signed turns AB and CD, viewed from X, have magnitude less than 2 min(θ,180°−θ). Indeed A/p is the sum of (a+1)u and the rotation of u by 2θ, and D/q has the analogous form from v with −2θ. If DA had signed turn θ−180°, then BC and DA together would give 2θ−180°. The total absolute winding would be less than 4 min(θ,180°−θ)+|2θ−180°| ≤ 360°, impossible for an interior point. Thus DA has positive turn 180°−θ."]
@view lengths [layers=main,-mirror,wedge,-radii,-axes,-result] [ask="Set k = 4x²−ad. Compute the determinant of D,A and then the dot product. What is a+d?"] [note="The determinant equals pqk sin θ, so k > 0 and |A||D| = pqk. The dot product is −pqkx by the supplementary angles. Direct expansion also gives pqx(2a+2d+ad+4x²). Cancelling yields a+d = −4x². Hence |A|²/p² = a²+4ax²+4x² = k and likewise |D|²/q² = k."]
@view coords [layers=main,-mirror,-wedge,radii,-axes,-result] [ask="For Z use the coordinates s = Z·A/(pk), t = Z·D/(qk). Where are O, K and L using just the circle and the altitudes?"] [note="These projections define invertible linear coordinates. Equal distances to X,A,D give O = (p/2,q/2). The altitude DK gives K·A = D·A = −pqkx, so s_K = −qx. The other altitude gives t_L = −px. In these coordinates a direction is perpendicular to AD precisely when ps = qt."]
@view project [layers=main,mirror,-wedge,-radii,axes,-result] [ask="Use v = (2x A/p−aD/q)/k and K·v = B·v to find a t_K. Find d s_L the same way."] [note="Substitution gives a t_K = −x[p(a+1)+2qx] and d s_L = −x[q(d+1)+2px]. To center these equations at O put U = p+2qx, V = q+2px, G = aV+2xU, J = dU+2xV. For 2(K−O) call the coordinates (i,j), and for 2(L−O) call them (l,m). Then i = −U, aj = −G, dl = −J and m = −V."]
@view factor [layers=main,-mirror,-wedge,radii,axes,-result] [ask="Collinearity implies adUV−GJ = 0. Expand and use a+d = −4x². Which factor does the non-trapezoid condition exclude?"] [note="Expansion gives −2x(aV²+dU²+2xUV) = 0. The bracket is a(V²−U²)+2xU(V−2xU) = (1−4x²)[a(q²−p²)+2xqU]. If 4x² = 1, the direction vectors −u+2xv and −v+2xu are parallel, making AB ∥ CD. Hence R = a(q²−p²)+2xqU must vanish."]
@view finish [layers=main,-mirror,-wedge,-radii,-axes,result] [ask="Check R = qG−paU = pJ−qdV. Why is this enough without dividing by a or d?"] [note="Expand and use a+d = −4x². Thus a(pi−qj) = 0 and d(pl−qm) = 0, precisely our perpendicularity test for the two directions from O. If a,d are nonzero at least one direction is nonzero since K,L are distinct. If a = 0 then d ≠ 0 and G = 0 forces U = 0, hence V ≠ 0 because 4x² ≠ 1. Then L ≠ O gives the desired direction. The case d = 0 is symmetric. Therefore KL ⟂ AD."]
# Angle bisectors crossing two altitudes
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 2, problem 5.

# 2021 Team Selection Test, p. 15.

# The sliders set AB/CD and the cosine of angle BXC.
X = (0, 0)
U = (5, 0) [hidden]
t = param(7/10, 21/25, 4/5)
x = param(-53/100, -101/200, -51/100)
m = 1 + 2*x*(t + 2*x) / (t*t - 1)
n = 2 - 4*x*x - m
Y = homothety(U, X, x) [hidden]
V = intersect(perpendicular(Y, line(X, U)), circle(X, U), near(rotate(U, X, 90))) [hidden]
B = homothety(U, X, m*t)
C = homothety(V, X, n)
R = reflect(X, perpendicular(B, line(C, X))) [color=orange, layers=mirror]
S = reflect(X, perpendicular(C, line(B, X))) [color=orange, layers=mirror]
A = homothety(R, B, 1 / m) [label_angle=205, label_dist=8]
D = homothety(S, C, 1 / n) [label_angle=205, label_dist=8]
abcd = polygon(A, B, C, D)
ax = segment(A, X) [color=gray]
dx = segment(D, X) [color=gray]
bx = segment(B, X) [color=gray]
cx = segment(C, X) [color=gray]
K = intersect(bisector(A, B, X), perpendicular(D, line(A, X)))
L = intersect(bisector(D, C, X), perpendicular(A, line(D, X)))
bk = segment(B, K) [color=blue]
cl = segment(C, L) [color=blue]
dk = segment(D, K) [color=teal]
al = segment(A, L) [color=teal]
q = segment(K, foot(D, line(A, X))) [color=teal]
p = segment(L, foot(A, line(D, X))) [color=teal]
r = segment(X, foot(C, line(B, X))) [color=gray, dash=dashed]
s = segment(X, foot(B, line(C, X))) [color=gray, dash=dashed]
O = circumcenter(A, D, X) [label="O", color=purple]
kl = line(K, L) [color=purple]

rb = segment(R, B) [color=orange, layers=mirror]
sc = segment(S, C) [color=orange, layers=mirror]
xr = segment(X, R) [color=teal, layers=mirror]
xs = segment(X, S) [color=teal, layers=mirror]

t1 = polygon(A, X, D) [color=teal, layers=wedge]
t2 = polygon(B, X, C) [color=blue, layers=wedge]

w = circle(O, X) [color=orange, layers=radii]
oa = segment(O, A) [color=orange, layers=radii]
od = segment(O, D) [color=orange, layers=radii]
ox = segment(O, X) [color=orange, layers=radii]

ku = segment(K, foot(K, line(X, C))) [color=blue, width=2, layers=axes]
lv = segment(L, foot(L, line(X, B))) [color=teal, width=2, layers=axes]

M = midpoint(A, D) [color=orange, layers=result]
om = segment(O, M) [color=orange, width=2, layers=result]
m1 = mark_right(O, M, D) [color=orange, layers=result]
