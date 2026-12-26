@version 2
@writeup "## IGO 2025 Advanced P3\n\nPoint $M$ is the midpoint of side $BC$ of triangle $ABC$ ($AB \\ne AC$). $X$ is an arbitrary point on the segment $AM$. Point $A'$ lies on the circumcircle of triangle $\\bigtriangleup ABC$ such that $AA' \\parallel BC$. Circumcircle of triangle $AXA'$ intersects the sides $AB, AC$ at points $F, E$ and $P$ is the intersection of lines $BC, A'X$. Prove that points $P, M, E, F$ lie on a circle.\n"
@title "IGO 2025 Advanced P3 · Two powers from the meeting point of the chords"
@layer heights [visible=false]
@layer chord [visible=false]
@layer candidate [visible=false]
@layer sides [visible=false]
@layer goal [visible=false]
@view start [layers=main,-heights,-chord,-candidate,-sides,-goal] [ask="Let K be the intersection of EF with BC. What power equality there would imply the result?"] [note="Using directed lengths along each line, KE·KF equals the power at K for the blue circle through A,X,A′. We want this product to be KM·KP. We will find K and simultaneously verify that the lines meet."]
@view axis [layers=main,heights,-chord,-candidate,-sides,-goal] [ask="Take M as origin, B = (−1,0), C = (1,0), A = (a,h). Then A′ = (−a,h). For X = tA, what is P?"] [note="Here a ≠ 0 because AB ≠ AC. With the objects distinct take 0 < t < 1. The point P is reached from A′ by adding (X−A′)/(1−t), so its abscissa is p = 2at/(1−t)."]
@view power [layers=main,heights,chord,-candidate,-sides,-goal] [ask="Write u = a²+h². Why is the power of a base point (k,0) for the blue circle k²+tu?"] [note="By symmetry of AA′ the center lies on the perpendicular bisector of BC. Relative to M the power increases by k². At M the secant MXA gives power MX·MA = tu. Thus KM·KP = k(k−p) will work at k = −tu/p = −u(1−t)/(2a)."]
@view candidate [layers=main,-heights,-chord,candidate,-sides,-goal] [ask="Take K at that predicted k. For U = (s,0), s = ±1, let V be F or E on UA. What fraction λ of UA is UV?"] [note="Power at U is 1+tu, hence UV·UA = 1+tu. With V = U+λ(A−U), this gives λ = (1+tu)/(1+u−2as). To show K,F,E collinear, compare the vectors from K after dividing by λ."]
@view direction [layers=main,-heights,-chord,candidate,sides,-goal] [ask="The vertical component of (V−K)/λ is h. Why is its horizontal component independent of the sign s?"] [note="The horizontal component is a−s+(s−k)/λ. Expand using s² = 1 to get a + [s(u−tu+2ak)−k(1+u)−2a]/(1+tu). Our predicted k makes the coefficient of s vanish. Thus both vectors have the same direction."]
@view finish [layers=main,-heights,-chord,candidate,-sides,goal] [ask="So K lies on EF. Which two power expressions now agree?"] [note="The product KE·KF is k²+tu = k(k−p) = KM·KP, proving the cyclicity by the converse secant theorem. The base products are nonzero since tu > 0 and k ≠ 0."]
@view check [layers=main,-heights,chord,-candidate,-sides,goal] [ask="Where did specifying the midpoint M save work?"] [note="It centered both pairs B,C and A,A′ about the vertical axis. This made the two base powers equal, and s² = 1 eliminated every dependence on the choice of side except one linear term."]
# A median and a chord parallel to the opposite side

A = (-1.5, 6.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(B, C) [label_angle=270]
am = segment(A, M) [color=teal]
X = on(am, 3/5)
ω = circumcircle(A, B, C) [color=gray]
A' = intersect(ω, parallel(A, line(B, C)), other(A))
aa = segment(A, A') [color=blue]
u = circumcircle(A, X, A') [color=blue]
F = intersect(line(A, B), u, other(A))
E = intersect(line(A, C), u, other(A)) [label_angle=0, label_dist=11]
P = intersect(line(B, C), line(A', X))
ap = segment(A', P) [color=teal]
ef = segment(E, F) [color=purple]

axis = perp_bisector(B, C) [color=orange, dash=dashed, layers=heights]
aux = segment(A, foot(A, B, C)) [color=gray, dash=dashed, layers=heights]

ma = segment(M, A) [color=orange, width=2, layers=chord]
mx = segment(M, X) [color=purple, width=3, layers=chord]

K = intersect(line(E, F), line(B, C)) [color=orange, layers=candidate]
kf = segment(K, F) [color=orange, layers=candidate]
kb = segment(K, B) [color=orange, layers=candidate]

bf = segment(B, F) [color=blue, width=3, layers=sides]
ce = segment(C, E) [color=blue, width=3, layers=sides]

result = circumcircle(P, M, E) [color=purple, layers=goal]
