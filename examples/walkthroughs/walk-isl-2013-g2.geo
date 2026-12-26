@version 2
@writeup "## ISL 2013 G2\n\nLet $\\omega$ be the circumcircle of a triangle $ABC$. Denote by $M$ and $N$ the midpoints of the sides $AB$ and $AC$, respectively, and denote by $T$ the midpoint of the arc $BC$ of $\\omega$ not containing $A$. The circumcircles of the triangles $AMT$ and $ANT$ intersect the perpendicular bisectors of $AC$ and $AB$ at points $X$ and $Y$, respectively; assume that $X$ and $Y$ lie inside the triangle $ABC$. The lines $MN$ and $XY$ intersect at $K$.\n\nProve that $KA=KT$.\n"
@title "ISL 2013 G2 · Which reflection swaps the two lines?"
@layer mirror [visible=false]
@layer trace [visible=false]
@layer outside [visible=false]
@layer both [visible=false]
@layer result [visible=false]
@view start [layers=main,-mirror,-trace,-outside,-both,-result] [ask="KA = KT asks for K on a mirror line. What is that line, and which three circles are fixed by its reflection?"] [note="Use the perpendicular bisector ℓ of AT. Reflection in ℓ interchanges A and T, so it preserves every circle through these two points. This includes ω, (AMT) and (ANT). If the mirror swaps lines MN and XY, it fixes their intersection K."]
@view directions [layers=main,mirror,-trace,-outside,-both,-result] [ask="The mirror passes through the center O of ω. What does it do to the directions of AB and AC?"] [note="Since T is the midpoint of the arc, AT is the internal bisector of ∠BAC. Reflection in AT swaps the two side directions. The mirror ℓ is perpendicular to AT, so it has the same effect on unoriented directions. Consequently the perpendicular bisectors of AB and AC, both through O, are exchanged."]
@view image [layers=main,mirror,trace,-outside,-both,-result] [ask="The image M′ of M lies on the blue circle and the bisector of AC. Why must TM′ be parallel to AC?"] [note="M is on the perpendicular bisector of AB and on (AMT), so M′ lies on the other perpendicular bisector and the same circle. The segment AM reflects to TM′ and its direction AB goes to the direction AC. This will identify the correct intersection."]
@view other [layers=main,mirror,-trace,outside,-both,-result] [ask="Let X′ be the other intersection of the blue bisector and circle. Why does TM′ perpendicular to the bisector put X′ outside?"] [note="The perpendicular through M′ to TM′ hits the circle at the antipode of T, so TX′ is a diameter. Therefore AX′ is perpendicular to AT. It is the external angle bisector at A, entirely outside the triangle apart from A."]
@view inside [layers=main,mirror,-trace,-outside,both,-result] [ask="Only M′ can be the interior point X. What does the same argument give on the other circle?"] [note="The given interior choice forces M′ = X. Similarly the image of N lies on (ANT) and the perpendicular bisector of AB, on a line through T parallel to AB. The other intersection again lies on the external bisector, so N maps to Y."]
@view finish [layers=main,mirror,-trace,-outside,both,result] [ask="Reflection sends M,N to X,Y. Why does that make KA = KT? Where did the interior assumption enter?"] [note="The mirror swaps the two lines MN and XY, so their unique intersection K is fixed. Thus K lies on ℓ and is equidistant from A and T. The interior assumption selected the correct intersection on each circle, excluding both antipodes of T on the smaller circles."]
# Two perpendicular bisectors and an arc midpoint

A = (-1.5, 7.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω"]
M = midpoint(A, B)
N = midpoint(A, C)
T = intersect(perp_bisector(B, C), ω, opposite_side(A, line(B, C)))
u = circumcircle(A, M, T) [color=blue]
v = circumcircle(A, N, T) [color=teal]
x = perp_bisector(A, C) [color=blue, dash=dashed]
y = perp_bisector(A, B) [color=teal, dash=dashed]
# Follow the intersections toward T. N and M can cross their chords' midpoints.
X = intersect(x, u, near(T))
Y = intersect(y, v, near(T))
K = intersect(line(M, N), line(X, Y))
s_1 = segment(K, M) [color=gray]
s_2 = segment(K, N) [color=gray]
s_3 = segment(K, X) [color=gray]
s_4 = segment(K, Y) [color=gray]
s_5 = segment(K, A) [color=purple, layers=result]
s_6 = segment(K, T) [color=purple, layers=result]

O = center(ω) [label_angle=188, label_dist=7, layers=mirror]
axis = perp_bisector(A, T) [color=orange, layers=mirror]
at = segment(A, T) [color=orange, layers=mirror]

am = segment(A, M) [color=blue, width=2, layers=trace]
tx = segment(T, X) [color=blue, width=2, layers=trace]

X' = reflect(T, center(u)) [color=purple, layers=outside]
tx2 = segment(T, X') [color=purple, layers=outside]
ax2 = segment(A, X') [color=purple, layers=outside]
tx1 = segment(T, X) [color=blue, layers=outside]

mx = segment(M, X) [color=blue, layers=both]
ny = segment(N, Y) [color=teal, layers=both]
