@version 2
@writeup "## China TST 2016 P15\n\nIn cyclic quadrilateral $ABCD$, $AB>BC$, $AD>DC$, $I,J$ are the incenters of $\\triangle ABC$,$\\triangle ADC$ respectively. The circle with diameter $AC$ meets segment $IB$ at $X$, and the extension of $JD$ at $Y$. Prove that if the four points $B,I,J,D$ are concyclic, then $X,Y$ are the reflections of each other across $AC$.\n"
@title "China TST 2016 P15 · Compare two powers, then reflect an inverse pair"
@layer target [visible=true]
@layer green [visible=true]
@layer arcs [visible=false]
@layer lengths [visible=false]
@layer meet [visible=false]
@layer together [visible=false]
@layer reflected [visible=false]
@layer comparison [visible=false]
@layer sides [visible=false]
@view aim [layers=main,target,green,-arcs,-lengths,-meet,-together,-reflected,-comparison,-sides] [ask="We want X and Y to have the same horizontal coordinate. Which two other points should have this property first?"] [note="Set AC horizontally with B above and C on the right. Try the two incentres. Extend BI past I to U on the original circle, and DJ past J to W. They are the two midpoints of the arcs AC."]
@view lemma [layers=main,-target,-green,arcs,lengths,-meet,-together,-reflected,-comparison,-sides] [ask="What is special about the distances from U to A,C,I? What is the matching statement at W?"] [note="UI = UA = UC. Indeed ∠UAI = ∠ABC/2 + ∠BAC/2 = ∠AIU, using the exterior angle at I. Similarly WJ = WA = WC. Both U and W lie on the vertical through the midpoint of AC."]
@view power [layers=main,-target,green,arcs,-lengths,meet,-together,-reflected,-comparison,-sides] [ask="Put H = UB ∩ WD. Divide the power identities for the two circles. Why are these lines not parallel?"] [note="B,D both lie to the right of the vertical by the two strict inequalities. The two lines thus have opposite nonzero slopes. From HB·HU = HD·HW and HB·HI = HD·HJ in signed lengths we obtain HI/HU = HJ/HW."]
@view parallel [layers=main,-target,-green,arcs,-lengths,meet,together,-reflected,-comparison,-sides] [ask="What does the common signed ratio say about IJ? Which chord of the blue circle must we now find?"] [note="A homothety at H sends U,W to I,J. Thus IJ is vertical. Reflect W,J,Y in AC, writing W′,J′,Y′ for their images. The aim is to put X on the ray W′J′, then select the correct intersection."]
@view inverse [layers=main,-target,-green,-arcs,-lengths,-meet,-together,reflected,-comparison,-sides] [ask="Let AC have length 2, with midpoint the origin. Put U = (0,−u). Why is W′ = (0,−1/u)?"] [note="The chords AC and UW have the same power product at the origin. Hence U and W′ are inverse in the blue unit circle. For any point X of that circle we have UX = u·W′X by squaring distances. In particular UI = UA = u·WA = u·W′J′."]
@view project [layers=main,-target,-green,-arcs,-lengths,-meet,-together,reflected,comparison,-sides] [ask="Compare the horizontal components of the unit directions W′X and W′J′. Where do we use IJ vertical?"] [note="The first is xX/W′X = u·xX/UX = u·xI/UI because U,I,X are on one ray. The last expression is xJ/W′J′, the second component we sought. Equal horizontal components leave a possible sign ambiguity in the vertical ones."]
@view branch [layers=main,-target,-green,-arcs,-lengths,-meet,-together,reflected,comparison,sides] [ask="Why must both directions point up? Think about how X was selected on IB."] [note="I and J lie inside the diameter circle since their angles subtending AC exceed 90°. Thus X on IB forces B outside or on it. Hence ∠ABC ≤ 90°, and the opposite arc AC is at most a semicircle. So u ≤ 1 and W′ is at or below the bottom of the blue circle."]
@view finish [layers=main,target,green,-arcs,-lengths,-meet,-together,reflected,-comparison,-sides] [ask="Why does the extension in the definition of Y select X after reflection?"] [note="Both unit directions point up and have equal horizontal components, so the rays coincide. X lies beyond J′ on this ray since it is the upper exit and J′ is inside. Likewise Y′ is the exit beyond J′ by the order W,J,D,Y. Thus X = Y′."]
# The incenters of two triangles on opposite sides of a diagonal
# Source: https://artofproblemsolving.com/community/c6h1217107p6063789
# Test 3, Day 1, Problem 3.

A = (-4, 0)
C = (4, 0)
M = midpoint(A, C) [hidden]
O = on(ray(M, rotate(C, M, 90)), 17/40) [hidden]
ω = circle(O, A) [color=gray]
B = on(ω, 35)
U = intersect(ω, line(O, M), opposite_side(B, line(A, C))) [color=orange]
W = reflect(U, O) [color=orange]
r = dist(W, B) * dist(U, A) / dist(W, A)
D = intersect(ω, circle(U, r), same_side(C, line(O, M))) [label_angle=190, label_dist=17]
p = polygon(A, B, C, D)
ac = segment(A, C)
I = incenter(A, B, C) [color=teal]
J = incenter(A, D, C) [color=teal, label_angle=175]
v = circumcircle(B, I, J) [color=teal, layers=green]
u = diameter_circle(A, C) [color=blue]
X = intersect(u, line(I, B), near(B)) [color=blue, label_angle=16]
Y = intersect(u, line(J, D), near(D)) [color=blue, label_angle=260]
ib = segment(I, B)
jd = segment(J, D)
dy = segment(D, Y) [dash=dashed]
xy = segment(X, Y) [color=purple, width=2, layers=target]

uw = segment(U, W) [color=orange, dash=dashed, layers=arcs]
ub = segment(U, B) [color=teal, layers=arcs]
wd = segment(W, D) [color=teal, layers=arcs]

ua = segment(U, A) [color=orange, layers=lengths]
ui = segment(U, I) [color=orange, width=2, layers=lengths]
wa = segment(W, A) [color=purple, layers=lengths]
wj = segment(W, J) [color=purple, width=2, layers=lengths]

H = intersect(line(U, B), line(W, D)) [color=orange, layers=meet]
hb = segment(H, B) [color=purple, layers=meet]
hd = segment(H, D) [color=purple, layers=meet]

ij = line(I, J) [color=teal, width=2, layers=together]

W' = reflect(W, line(A, C)) [color=orange, label_angle=270, layers=reflected]
J' = reflect(J, line(A, C)) [color=purple, layers=reflected]
wp = segment(W', W) [color=orange, dash=dashed, layers=reflected]
wx = segment(W', X) [color=purple, width=2, layers=reflected]
ux = segment(U, X) [color=orange, layers=reflected]

wa2 = segment(W', A) [color=orange, layers=comparison]
ua2 = segment(U, A) [color=orange, layers=comparison]
ij2 = line(I, J) [color=teal, layers=comparison]

ia = segment(I, A) [color=teal, layers=sides]
ic = segment(I, C) [color=teal, layers=sides]

claim equal(reflect(X, line(A, C)), Y)
claim UI = UA
claim WJ = WA
claim perpendicular(IJ, AC)
