@version 2
@writeup "## USA TSTST 2025 P9\n\nLet acute triangle $ABC$ have orthocenter $H$. Let $B_1$, $C_1$, $B_2$, and $C_2$ be collinear points which lie on lines $AB$, $AC$, $BH$, and $CH$, respectively. Let $\\omega_B$ and $\\omega_C$ be the circumcircles of triangles $BB_1B_2$ and $CC_1C_2$, respectively. Prove that the radical axis of $\\omega_B$ and $\\omega_C$ intersects the line through their centers on the nine-point circle of triangle $ABC$.\n"
@title "USA TSTST 2025 P9 · Turn the nine-point circle into a quarter-turn test"
@layer base [visible=true]
@layer along [visible=false]
@layer centres [visible=false]
@layer midpoints [visible=false]
@layer target [visible=true]
@layer link [visible=false]
@view read [layers=main,base,-along,-centres,-midpoints,target,-link] [ask="Call the target point K. Which two midpoints on the nine-point circle could serve as opposite endpoints of a diameter?"] [note="Take M the midpoint of BC and J the midpoint of AH. Their midpoint (A+B+C+H)/4 is the nine-point centre, since the orthocentre vector is A+B+C relative to the circumcentre. Thus our goal is (M−K)·(J−K)=0."]
@view axis [layers=main,-base,along,-centres,-midpoints,-target,-link] [ask="Use the common line as horizontal. Set its two chord midpoints at −d and d, with signed half-chords a,b. How can we name the slopes?"] [note="The coordinates on the axis are B₁=−d+a, B₂=−d−a, C₁=d+b, C₂=d−b. Write p,q for the slopes of AB,BH. Then AC and CH have slopes −1/q,−1/p. These slopes are finite and nonzero since all four lines and their perpendicular partners meet the axis."]
@view centres [layers=main,-base,along,centres,-midpoints,-target,-link] [ask="The centres U,V have abscissas −d,d. If h=(1+pq)/(p−q), how can the angle at B give the height ha of U?"] [note="Relative to (−d,0), B=(a(p+q),2apq)/(p−q) by intersecting the two lines. Equating UB² and UB₁² gives height ha. Replacing p,q by −1/q,−1/p changes h to −h, so V=(d,−hb). We have h≠0 since AB and BH cannot be perpendicular."]
@view radical [layers=main,-base,-along,centres,-midpoints,target,-link] [ask="Put l=(a+b)/2, m=(a−b)/2 and K=(x,y). The centres have midpoint (0,hm). What are the two equations defining K?"] [note="The line UV has direction (d,−hl), so hlx+d(y−hm)=0. The two powers at K are (x+d)²+y²−2hay−a² and (x−d)²+y²+2hby−b². Equating gives dx−hly=lm."]
@view midpoints [layers=main,-base,-along,-centres,midpoints,-target,-link] [ask="Set u=(p+q)/(p−q), v=(1−pq)/(p−q). Average B and C to get M. Can you find J by intersecting the other pairs of lines?"] [note="B=(−d+ua,(h−v)a) and C=(d+ub,−(h+v)b), so M=(ul,hm−vl). Intersecting the lines of slopes p,−1/q gives A=(l+v(d−m)/h,(u+1)(d−m)/h). Similarly H=(−l+v(d+m)/h,(u−1)(d+m)/h). Their midpoint is J=(vd,ud−m)/h."]
@view rotate [layers=main,-base,-along,-centres,midpoints,target,link] [ask="We have M=(ul,hm−vl), hJ=(vd,ud−m). Compare hl(J−K) with d times a 90° rotation of M−K. What terms cancel?"] [note="The rotation takes (r,s) to (−s,r). Subtracting its scaled vector from hl(J−K) cancels both u and v. The remainder is (−hlx+d(hm−y),dx−hly−lm), exactly zero by the two equations for K."]
@view finish [layers=main,base,-along,-centres,midpoints,target,link] [ask="The identity hl(J−K)=d·rot₉₀(M−K) gives the right angle. Could a zero multiplier spoil our conclusion?"] [note="If d=l=0 then B₁=C₂ and B₂=C₁ are the altitude feet on AB and AC. Both circles have diameter BC, so no unique line of centres exists. For the stated construction at most one multiplier vanishes. If it does, K equals J or M. Otherwise the vectors are perpendicular, and the diameter criterion gives the claim."]
# A radical axis and the nine-point circle
# Source: https://github.com/usa-tst-public/USA-TST-Archive/blob/bc728288790e62c16a0026a11ab4cc1b034519ac/TSTST2025Problems.pdf

A = (-1.25, 11)
B = (-4, 0) [label_angle=180, label_dist=16]
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
B_1 = on(segment(A, B), 55/100) [label_angle=315, label_dist=10]
C_1 = on(segment(A, C), 88/100) [label_angle=15, label_dist=11]
g = line(B_1, C_1)
b = line(B, H) [color=gray]
c = line(C, H) [color=gray]
B_2 = intersect(g, b) [label_angle=180, label_dist=17]
C_2 = intersect(g, c)
ω_B = circumcircle(B, B_1, B_2) [color=blue]
name = text(on(ω_B, 123), "ω_B") [color=blue, label_angle=165, label_dist=9]
ω_C = circumcircle(C, C_1, C_2) [color=teal, label="ω_C"]
U = center(ω_B) [color=blue, layers=centres]
V = center(ω_C) [color=teal, layers=centres]
l = line(U, V) [color=gray, dash=dashed]
a = radical_axis(ω_B, ω_C) [color=purple]
K = intersect(a, l) [color=orange, label_angle=45, label_dist=17, layers=target]
L = midpoint(A, B) [hidden]
M = midpoint(B, C) [color=purple, layers=midpoints]
N = midpoint(C, A) [hidden]
n = circumcircle(L, M, N) [color=purple, layers=base]

X = midpoint(B_1, B_2) [color=orange, layers=along]
Y = midpoint(C_1, C_2) [color=orange, layers=along]
O = midpoint(X, Y) [color=purple, layers=along]
xy = segment(X, Y) [color=orange, layers=along]

ux = segment(U, X) [color=blue, layers=centres]
vy = segment(V, Y) [color=teal, layers=centres]
claim perpendicular(ux, g)
claim perpendicular(vy, g)

J = midpoint(A, H) [color=purple, layers=midpoints]
ah = segment(A, H) [color=purple, layers=midpoints]
jm = segment(J, M) [color=orange, layers=midpoints]
claim on(M, n)
claim on(J, n)

km = segment(K, M) [color=orange, layers=link]
kj = segment(K, J) [color=orange, layers=link]
right = mark_right(M, K, J) [layers=link]
claim perpendicular(km, kj)
claim on(K, n)
