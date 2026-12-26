@version 2
@writeup "## ISL 2014 G2\n\nLet $ABC$ be a triangle. The points $K$, $L$, and $M$ lie on the segments $BC$, $CA$, and $AB$, respectively, such that the lines $AK$, $BL$, and $CM$ intersect in a common point.\n\nProve that it is possible to choose two of the triangles $ALM$, $BMK$, and $CKL$ whose inradii sum up to at least the inradius of the triangle $ABC$.\n"
@title "ISL 2014 G2 · Choose the two corners before measuring"
@layer given [visible=false]
@layer areas [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@view read [layers=main,-given,-areas,-left,-right] [ask="Three corner triangles compete. If two of them touch M, which two smaller copies of ABC could have inradii adding to r?"] [note="Draw a parallel to BC through M up to AC, and a parallel to AC through M up to BC. Their scales about A and B add to one. The difficulty is making both small copies fit inside the selected corners."]
@view areas [layers=main,-given,areas,-left,-right] [ask="Let u, v, w be the areas of XBC, XCA, XAB. We may name the vertices so that w is largest. How is M placed on AB?"] [note="X is the concurrence point. The two triangles XCA and XCB have a common base CX. Their altitudes are in the ratio AM/BM because CX meets AB at M. Thus AM/AB = v/(u + v). Similarly AL/AC = w/(u + w)."]
@view corner [layers=main,-given,-areas,left,-right] [ask="Since w ≥ v, AM/AB ≤ AL/AC. Draw MU ∥ BC up to AC. Why does U lie on AL, and how large is the incircle of AMU?"] [note="The dilation about A gives AU/AC = AM/AB, proving containment. The radius is r·AM/AB. The incircle of ALM is at least as large since it is the largest disk fitting inside that triangle."]
@view other [layers=main,-given,-areas,-left,right] [ask="Which inequality makes the parallel MV to AC meet BC on BK? Use the other comparison with w."] [note="BM/BA = u/(u + v) and BK/BC = w/(v + w). Since w ≥ u, the first fraction is no larger than the second. Thus BMV lies inside BMK. Its radius is r·BM/BA."]
@view sum [layers=main,-given,-areas,left,right] [ask="Add the two smaller radii. Why can the two original corner incircles only improve this sum?"] [note="They add to r(AM + BM)/AB = r. To justify maximality of an incircle, join any candidate centre to the three vertices. The area is at least the candidate radius times the semiperimeter, with equality at the incenter."]
@view finish [layers=main,given,-areas,-left,-right] [ask="Can equality occur for all three possible pairs? Where should X be to make all three area weights equal?"] [note="At the centroid the cevians are medians. Each corner triangle is a half-scale copy of ABC, so every pair gives exactly r. Choosing the largest area also explains why the proof did not start by picking an arbitrary pair."]
# Concurrent cevians and three inradii

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
X = (0.6, 1.6)
K = intersect(line(A, X), line(B, C))
L = intersect(line(B, X), line(A, C))
M = intersect(line(C, X), line(A, B))
s_1 = segment(A, K) [color=gray, dash=dashed]
s_2 = segment(B, L) [color=gray, dash=dashed]
s_3 = segment(C, M) [color=gray, dash=dashed]
q = polygon(K, L, M)
w = incircle(A, B, C) [color=blue]
u = incircle(A, L, M) [color=teal, layers=given]
v = incircle(B, M, K) [color=teal, layers=given]
z = incircle(C, K, L) [color=teal, layers=given]

a1 = polygon(X, B, C) [color=orange, layers=areas]
b1 = polygon(X, C, A) [color=teal, layers=areas]
c1 = polygon(X, A, B) [color=purple, layers=areas]

U = intersect(line(A, C), parallel(M, line(B, C))) [layers=left]
mu = segment(M, U) [color=orange, layers=left]
l1 = incircle(A, M, U) [color=orange, layers=left]

V = intersect(line(B, C), parallel(M, line(A, C))) [layers=right]
mv = segment(M, V) [color=purple, layers=right]
l2 = incircle(B, M, V) [color=purple, layers=right]

claim parallel(MU, BC)
claim parallel(MV, AC)
