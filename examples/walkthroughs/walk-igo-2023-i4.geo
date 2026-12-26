@version 2
@writeup "## IGO 2023 Intermediate P4\n\nLet $ABC$ be a triangle and $P$ be the midpoint of arc $BAC$ of circumcircle of triangle $ABC$ with orthocenter $H$. Let $Q, S$ be points such that $HAPQ$ and $SACQ$ are parallelograms. Let $T$ be the midpoint of $AQ$, and $R$ be the intersection point of the lines $SQ$ and $PB$. Prove that $AB$, $SH$ and $TR$ are concurrent.\n"
@title "IGO 2023 Intermediate P4 · Matching two pairs of translated lines"
@layer move [visible=false]
@layer first [visible=false]
@layer centre [visible=false]
@layer second [visible=false]
@layer guide [visible=false]
@layer cross [visible=false]
@layer final [visible=false]
@view start [layers=main,-move,-first,-centre,-second,-guide,-cross,-final] [ask="Start with the pictured case AB not parallel to SH. Which two sides do the parallelograms make parallel to SQ and SH?"] [note="The second parallelogram gives SQ ∥ AC. Also H + P = A + Q = S + C in position vectors, so H − S = C − P and SH ∥ PC. For the two intersections we need, pair AB with PC and PB with AC. Seek the translation that takes each second line to its partner."]
@view vectors [layers=main,move,-first,-centre,-second,-guide,-cross,-final] [ask="Take circumcentre O as origin. Why does H = A+B+C? Express Q and S using the four points on the circle."] [note="The vector B+C is perpendicular to B−C because the radii are equal. Thus A+B+C lies on the altitude from A and likewise the other two altitudes. Now Q = H+P−A = B+C+P and S = A+Q−C = A+B+P. Hence 2T = A+B+C+P."]
@view midpoints [layers=main,move,first,-centre,-second,-guide,-cross,-final] [ask="Let K,L bisect AB,CP. Then T = K+L. What translation takes CP to SH? How does the midpoint of a chord control a dot product?"] [note="Here 2K = A+B, so C+2K = H and P+2K = S. Thus SH is the translate of CP by 2K. For any point Z on AB we have Z·K = |K|² since OK is normal to the chord. This identity still holds if K is the origin. The corresponding identity on CP uses L."]
@view combine [layers=main,move,first,centre,-second,-guide,-cross,-final] [ask="For X = AB ∩ SH, add X·K = "] [note="K|² and (X−2K)·L = |L|². Which line through T must contain X?|The sum gives X·(K+L) = |K|²+2K·L+|L|² = |K+L|². Thus (X−T)·T = 0. The desired line through T is perpendicular to OT. Here O ≠ T, since otherwise A = −(B+C+P) would lie on the perpendicular bisector of BC, forcing A = P on the specified arc and collapsing HAPQ."]
@view swap [layers=main,move,-first,-centre,second,-guide,-cross,-final] [ask="Now let U,V bisect PB,AC. What is U+V? Which translation takes AC to SQ and which point plays the role of X?"] [note="Again U+V = T. Translation by 2U = P+B takes A to S and C to Q. Since R belongs to PB and SQ, we obtain R·U = |U|² and (R−2U)·V = |V|². Adding gives (R−T)·T = 0 by exactly the same expansion."]
@view line [layers=main,move,first,centre,-second,guide,-cross,-final] [ask="R and X lie on the perpendicular through T to OT. Why does this give concurrence whenever AB and SH meet?"] [note="The named line TR is this perpendicular, since R and T are distinct. In fact R = T would put the midpoint of AQ on SQ and collapse SACQ. Hence X lies on TR, as well as on AB and SH. No division by a particular slope was needed."]
@view finish [layers=main,move,-first,centre,-second,-guide,cross,final] [ask="What if AB ∥ SH? Is finite concurrence guaranteed by the wording? Test the chord directions before extending the lines."] [note="In this branch AB ∥ PC, so both K and L are normal to AB and T = K+L is too. Hence TR is parallel to AB. A finite meeting need not exist. On a circle of radius 25 about the origin take A=(−24,−7), B=(−20,−15), C=(20,−15), P=(0,25). Then H=(−24,−37), Q=(0,−5), S=(−44,3), T=(−12,−6) and R=(−55/4,−5/2). All three lines have slope −2 and distinct intercepts −55, −85, −30. The printed claim needs the nonparallel case."]
# Two parallelograms at an arc midpoint

A = (-3, 9.5) [label_angle=135]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray]
H = orthocenter(A, B, C)
P = intersect(ω, perp_bisector(B, C), same_side(A, line(B, C)))
Q = translate(H, A, P)
S = translate(A, C, Q)
p = polygon(H, A, P, Q) [color=blue]
q = polygon(S, A, C, Q) [color=teal]
T = midpoint(A, Q)
aq = segment(A, Q) [color=gray, dash=dashed]
pb = segment(P, B) [color=gray]
R = intersect(line(S, Q), line(P, B))
sh = segment(S, H) [color=purple]
tr = line(T, R) [color=purple, layers=final]

O = center(ω) [color=orange, layers=move]
cp = segment(C, P) [color=orange, width=2, layers=move]
ac = segment(A, C) [color=teal, width=2, layers=move]

K = midpoint(A, B) [color=blue, layers=first]
L = midpoint(C, P) [color=orange, layers=first]
ok = segment(O, K) [color=blue, layers=first]
ol = segment(O, L) [color=orange, layers=first]
ab = segment(A, B) [color=blue, width=2, layers=first]

ot = segment(O, T) [color=purple, width=2, layers=centre]
kt = segment(K, T) [color=orange, layers=centre]
lt = segment(L, T) [color=blue, layers=centre]

U = midpoint(P, B) [color=teal, layers=second]
V = midpoint(A, C) [color=orange, layers=second]
ou = segment(O, U) [color=teal, layers=second]
ov = segment(O, V) [color=orange, layers=second]
ut = segment(U, T) [color=orange, layers=second]
vt = segment(V, T) [color=teal, layers=second]

axis = perp(T, line(O, T)) [color=purple, dash=dashed, layers=guide]

X = intersect(line(A, B), line(S, H)) [color=orange, layers=cross]
sx = segment(S, X) [color=purple, width=2, layers=cross]
xb = segment(X, B) [color=blue, width=2, layers=cross]
