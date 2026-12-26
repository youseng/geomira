@version 2
@writeup "## ISL 2022 G3\n\nLet $ABCD$ be a cyclic quadrilateral. Assume that the points $Q$, $A$, $B$, $P$ are collinear in this order, in such a way that the line $AC$ is tangent to the circle $ADQ$, and the line $BD$ is tangent to the circle $BCP$. Let $M$ and $N$ be the midpoints of $BC$ and $AD$, respectively.\n\nProve that the following three lines are concurrent: line $CD$, the tangent of circle $ANQ$ at point $A$, and the tangent to circle $BMP$ at point $B$.\n"
@title "ISL 2022 G3 · One midpoint to serve two tangents"
@layer pairs [visible=false]
@layer mid [visible=false]
@layer ring [visible=false]
@layer second [visible=false]
@layer result [visible=false]
@view read [layers=main,-pairs,-mid,-ring,-second,-result] [ask="Which triangle contains both the tangent information at A and the side whose midpoint is N?"] [note="Look at ADQ. The final tangent belongs to ANQ, while the given tangent AC belongs to ADQ. The shared chord AQ suggests turning the new tangency into an angle at N."]
@view similar [layers=main,pairs,-mid,-ring,-second,-result] [ask="∠DAQ = ∠DCB by cyclicity. Use the tangent AC to match ∠AQD. Which two triangles are now similar?"] [note="Since AQ extends AB, the exterior angle at A equals ∠DCB. The tangent–chord theorem gives ∠AQD = ∠CAD. The chord CD gives ∠CAD = ∠CBD. Hence ADQ is similar to CDB, matching A to C and Q to B."]
@view median [layers=main,pairs,mid,-ring,-second,-result] [ask="ADQ ∼ CDB. N is the midpoint of AD. Where should it land, and what does the median QN become?"] [note="Introduce R, midpoint of CD. The matching side AD maps to CD, so N maps to R. The similarity sends NQ to RB and NA to RC. Thus ∠QNA = ∠BRC."]
@view encode [layers=main,-pairs,mid,ring,-second,-result] [ask="∠QNA = ∠BRC. Let circle ABR meet CD again at K. Which angle at A now equals ∠QNA?"] [note="Use directed angles modulo 180° when a ray reverses. From circle ABR, ∠BAK equals the exterior angle ∠BRC. For K = R use the tangent–chord theorem at R. Hence ∠BAK = ∠QNA, precisely the test for AK to be tangent to ANQ, since B, A and Q are collinear."]
@view swap [layers=main,-pairs,-mid,ring,second,-result] [ask="K lies on the first tangent. Swap A with B, D with C and Q with P. Which point survives the swap?"] [note="Now BCP ∼ DCA. The midpoint M maps to the same midpoint R, so ∠PMB = ∠ARD. The same circle ABR and the same second intersection K give the tangent BK to BMP. The symmetric argument works also at a double intersection."]
@view return [layers=main,-pairs,-mid,ring,-second,result] [ask="Both tangents pass through K on CD. Which property of midpoints made the two reductions agree?"] [note="Similarities preserve division ratios. Both triangles sent their given midpoint to the midpoint R of CD. Ask how the choice of N determines M if R divides CD in a different ratio. The two maps orient CD oppositely."]
# Tangents at the endpoints of a chord

O = (0, 0) [hidden]
w = circle(O, 5) [color=gray]
A = on(w, 220)
B = on(w, 308) [label_angle=255, label_dist=9]
C = on(w, -6)
D = on(w, 132)
q = polygon(A, B, C, D)
u = circle(intersect(perp_bisector(A, D), perp(A, line(A, C))), A) [color=blue, dash=dashed]
v = circle(intersect(perp_bisector(B, C), perp(B, line(B, D))), B) [color=teal, dash=dashed]
Q = intersect(line(A, B), u, other(A))
P = intersect(line(A, B), v, other(B))
s_1 = segment(Q, P) [color=gray]
s_2 = segment(A, C) [color=gray]
s_3 = segment(B, D) [color=gray]
M = midpoint(B, C)
R = midpoint(C, D) [color=purple, layers=mid,ring]
N = midpoint(A, D)
a = circumcircle(A, N, Q) [color=blue]
b = circumcircle(B, M, P) [color=teal]
x = tangent(A, a) [color=blue]
y = tangent(B, b) [color=teal]
z = line(C, D) [color=gray]

qd = segment(Q, D) [color=orange, layers=pairs]
blueA = mark_angle(D, A, Q) [color=orange, layers=pairs]
blueC = mark_angle(D, C, B) [color=orange, layers=pairs]

qn = segment(Q, N) [color=blue, layers=mid]
br = segment(B, R) [color=purple, layers=mid]

aux = circumcircle(A, B, R) [color=purple, layers=ring]
K = intersect(z, aux, other(R)) [color=orange, layers=ring]
ak = segment(A, K) [color=orange, layers=ring]

pm = segment(P, M) [color=teal, layers=second]
ra = segment(A, R) [color=purple, layers=second]
bk = segment(B, K) [color=orange, layers=second]

focusA = mark_angle(B, A, K) [color=blue, layers=result]
focusB = mark_angle(A, B, K) [color=teal, layers=result]

claim concyclic(A, B, R, K)
claim on(K, x)
claim on(K, y)
claim CD, x, y concurrent
