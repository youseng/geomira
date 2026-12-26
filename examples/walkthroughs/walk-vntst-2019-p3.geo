@version 2
@writeup "## Vietnam TST 2019 P3\n\nGiven an acute scalene triangle $ABC$ inscribed in circle $(O)$. Let $H$ be its orthocenter and $M$ be the midpoint of $BC$. Let $D$ lie on the opposite rays of $HA$ so that $BC=2DM$. Let $D'$ be the reflection of $D$ through line $BC$ and $X$ be the intersection of $AO$ and $MD$.\n\na) Show that $AM$ bisects $D'X$.\n\nb) Similarly, we define the points $E,F$ like $D$ and $Y,Z$ like $X$. Let $S$ be the intersection of tangent lines from $B,C$ with respect to $(O)$. Let $G$ be the projection of the midpoint of $AS$ to the line $AO$. Show that there exists a point with the same power to all the circles $(BEY),(CFZ),(SGO)$ and $(O)$.\n"
@title "Vietnam TST 2019 P3 · Compare powers at two endpoints"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer power_circles [visible=false]
@layer heights [visible=false]
@layer middle [visible=false]
@layer helper [visible=false]
@layer tangents [visible=false]
@layer axes [visible=false]
@layer projected [visible=false]
@layer result [visible=false]
@view read [layers=main,part_a,-part_b,-power_circles,-heights,-middle,-helper,-tangents,-axes,-projected,-result] [viewport=0,2.5,23] [frame=370,420] [ask="Take M as origin, B=(−1,0), C=(1,0), A=(a,h), O=(0,o). If d=√(1−a²), where are D and H?"] [note="The radius condition gives 2oh=h²−d², so h>d because the triangle is acute. BH⊥AC gives H=(a,d²/h). Thus the ray opposite HA meets the unit circle at D=(a,−d) and D′=(a,d)."]
@view line [layers=main,part_a,-part_b,-power_circles,heights,-middle,-helper,-tangents,-axes,-projected,-result] [viewport=0,2.5,23] [frame=370,420] [ask="Write X=tD. Its height on AO is o+(h−o)t. What is t and where is the midpoint of D′X?"] [note="Set −dt=o+(h−o)t. Then t=−o/(h−o+d)=−(h−d)/(h+d). The midpoint has coordinates (a(1+t)/2,d(1−t)/2)=dA/(h+d). This proves part a."]
@view power [layers=main,part_a,-part_b,-power_circles,-heights,middle,helper,-tangents,-axes,-projected,-result] [viewport=0,2.5,23] [frame=370,420] [ask="Introduce the circle Ω=(ADX). Why does its power function have the form x²+y²+ux+(d−h)y+t?"] [note="At x=a the two roots in y are h and −d. This gives the linear y coefficient. At M the directed product MD·MX equals t since |D|=1. Only the x coefficient is unknown."]
@view axis [layers=main,part_a,-part_b,-power_circles,-heights,-middle,helper,tangents,-axes,-projected,-result] [viewport=0,2.5,23] [frame=370,420] [ask="The tangent meet S=(0,−1/o) makes the x term disappear. Why is AS the radical axis of Ω and (O)?"] [note="Tangency at B,C gives S directly. Subtract x²+y²−2oy−1 from the power of Ω at S. The difference is 1+t−(d−h+2o)/o=0 since 1+t=2d/(h+d) and h−2o=d²/h. The powers also agree at A."]
@view weights [layers=main,-part_a,part_b,power_circles,-heights,-middle,-helper,-tangents,axes,-projected,-result] [viewport=-0.3,2.5,19.5] [frame=370,420] [ask="Try K with barycentric weights BC²,CA²,AB². Where is this point on AS? What does cycling prove?"] [note="Use CA²=2(1−a+oh), AB²=2(1+a+oh). The weighted average gives K=(2a,h)/(2+oh)=(2A+oh S)/(2+oh). Thus K lies on AS. Cycling proves that K also lies on the radical axes of (O) with (BEY) and with (CFZ)."]
@view projection [layers=main,-part_a,part_b,-power_circles,-heights,-middle,-helper,-tangents,-axes,projected,-result] [viewport=-0.3,2.5,19.5] [frame=370,420] [ask="Let Δ be power on (SGO) minus power on (O). Given V=power of S on (O), why is Δ(A)=oh V/2?"] [note="We have V=1+1/o². Since G projects T, the midpoint of AS, onto AO, Δ(A)=(A−O)·(A−G)=(A−O)·(A−S)/2. Expand using a²+h²=1+2oh to get (oh+h/o)/2=oh V/2."]
@view check [layers=main,-part_a,part_b,power_circles,-heights,-middle,-helper,-tangents,axes,-projected,result] [viewport=-0.3,2.5,19.5] [frame=370,420] [ask="Now Δ(S)=−V. Why do the weights 2 and oh give exactly the power equality we need?"] [note="Differences of circle powers are affine because the quadratic terms cancel. Thus (2+oh)Δ(K)=2Δ(A)+oh Δ(S)=0. The same K therefore works for all four circles."]
# A reflected point and the powers of four circles
# Source: https://artofproblemsolving.com/community/c6h1812776p12082777

# In Layers, switch between part_a and part_b for the two figures.

B = (-4, 0)
C = (4, 0)
A = (-1.25, 9.375)
abc = polygon(A, B, C)

O = circumcenter(A, B, C) [label_angle=173, label_dist=8]
w = circle(O, A) [color=gray]
H = orthocenter(A, B, C) [label_angle=210, label_dist=11]
M = midpoint(B, C) [label_angle=295, label_dist=9, layers=part_a]
D = intersect(ray(H, reflect(A, H)), circle(M, B), opposite_side(A, line(B, C))) [label_angle=315, label_dist=11, layers=part_a]
D' = reflect(D, line(B, C)) [label_angle=180, label_dist=11, layers=part_a]
ad = segment(A, D) [layers=part_a]
u_1 = diameter_circle(B, C) [color=gray, dash=dashed, layers=part_a]
ao = line(A, O) [color=blue]
md = line(M, D) [color=teal, layers=part_a]
X = intersect(ao, md) [label_angle=20, label_dist=10, layers=part_a]
dx = segment(D', X) [color=blue, layers=part_a]
am = line(A, M) [color=purple, layers=part_a]
J = midpoint(D', X) [color=purple, label_angle=5, label_dist=10, layers=middle]
N = midpoint(C, A) [hidden]
P = midpoint(A, B) [hidden]
E = intersect(ray(H, reflect(B, H)), circle(N, C), opposite_side(B, line(C, A))) [layers=part_b]
F = intersect(ray(H, reflect(C, H)), circle(P, A), opposite_side(C, line(A, B))) [layers=part_b]
Y = intersect(line(B, O), line(N, E)) [label_angle=90, label_dist=7, layers=part_b]
Z = intersect(line(C, O), line(P, F)) [label_angle=130, label_dist=9, layers=part_b]
be = segment(B, E) [color=gray, layers=part_b]
cf = segment(C, F) [color=gray, layers=part_b]
ey = segment(E, Y) [color=gray, layers=part_b]
fz = segment(F, Z) [color=gray, layers=part_b]
by = segment(B, Y) [color=gray, layers=part_b]
cz = segment(C, Z) [color=gray, layers=part_b]
S = intersect(tangent(B, w), tangent(C, w)) [layers=part_b]
bs = segment(B, S) [layers=part_b]
cs = segment(C, S) [layers=part_b]
T = midpoint(A, S) [color=orange, label_angle=185, label_dist=10, layers=projected]
as = segment(A, S) [layers=part_b]
G = foot(T, ao) [label_angle=305, label_dist=21, layers=part_b]
tg = segment(T, G) [color=gray, layers=projected]
# Show power_circles in part b to add all three circles to (O).
u = circumcircle(B, E, Y) [color=teal, layers=power_circles]
v = circumcircle(C, F, Z) [color=blue, layers=power_circles]
s = circumcircle(S, G, O) [color=purple, layers=power_circles]

lineD = line(A, D) [color=orange, layers=heights]
claim MD = MC

claim collinear(A, J, M)

aux = circumcircle(A, D, X) [color=orange, layers=helper]
xd = segment(X, D) [color=orange, layers=helper]

S1 = intersect(tangent(B, w), tangent(C, w)) [label="S", layers=tangents]
as1 = line(A, S1) [color=purple, layers=tangents]
bs1 = segment(B, S1) [color=teal, layers=tangents]
cs1 = segment(C, S1) [color=teal, layers=tangents]
claim on(S1, radical_axis(aux, w))

bAxis = radical_axis(u, w) [color=teal, layers=axes]
cAxis = radical_axis(v, w) [color=blue, layers=axes]
K = intersect(bAxis, cAxis) [color=orange, label_angle=145, label_dist=10, layers=axes]
claim on(K, as)

sg = segment(S, G) [color=orange, layers=projected]
go = segment(G, O) [color=orange, layers=projected]
s1 = circumcircle(S, G, O) [color=purple, layers=projected]

last = radical_axis(s, w) [color=orange, layers=result]
claim on(K, last)
