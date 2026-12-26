@version 2
@writeup "## Vietnam TST 2015 P2\n\nLet $(O)$ be a circle with a fixed chord $BC$ which is not a diameter. Let $A$ move on the major arc $BC$ such that triangle $ABC$ is acute and $AB<AC$. Let $I$, $H$ be the midpoint of $BC$ and the orthocenter of triangle $ABC$, respectively. The ray $IH$ meets the circle $(O)$ at $K$, the line $AH$ meets the line $BC$ at $D$, and the line $KD$ meets the circle $(O)$ again at $M$. The line through $M$ perpendicular to the line $BC$ meets $AI$ at $N$.\n\na) Prove that the point $N$ always lies on a fixed circle as $A$ varies.\n\nb) The circle tangent to $AK$ at $A$ and passing through $N$ meets $AB$, $AC$ at $P$, $Q$, respectively. Let $J$ be the midpoint of $PQ$. Prove that the line $AJ$ always passes through a fixed point.\n"
@title "Vietnam TST 2015 P2 · Use the two ends of a diameter"
@layer opposite [visible=false]
@layer test [visible=false]
@layer locus [visible=false]
@layer second [visible=false]
@layer chords [visible=false]
@layer rays [visible=false]
@layer goal [visible=false]
@view read [layers=main,-opposite,-test,-locus,-second,-chords,-rays,-goal] [ask="Set B=(−1,0), C=(1,0), I=(0,0), A=(a,h), O=(0,o). Where is H? Can you locate the antipode of A?"] [note="The radius condition gives 2oh=a²+h²−1. The altitude from B gives H=(a,z) with z=(1−a²)/h=h−2o. The antipode of A is 2O−A=−H. Acuteness gives o,z>0."]
@view inversion [layers=main,opposite,-test,-locus,-second,-chords,-rays,-goal] [ask="Let p=|H|² and q=|A|². Why does K=H/p? How can we guess the point on (O) opposite −A under a similar calculation?"] [note="The chord through I and −H has directed power −1, so K=H/p. Reflect the circle across BC. This new circle contains H and −A, so the other end of its chord on AI is A/q. Reflect this candidate back to the original circle."]
@view compare [layers=main,opposite,test,-locus,-second,-chords,-rays,-goal] [ask="The candidate for M is M′=(a,−h)/q. Using p=1−2oz and q=1+2oh, how do M′−D and K−D compare?"] [note="D=(a,0). Thus K−D=z(2oa,1)/p and M′−D=−h(2oa,1)/q. Hence K,D,M′ lie on a line and M′≠K. We have found the required second intersection."]
@view fixed [layers=main,-opposite,test,locus,-second,-chords,-rays,-goal] [ask="So N=A/q, the reflection of M in BC. What is fixed about its circle, and what ratio can K=H/p give at B,C?"] [note="The reflected circle has centre −O and radius OB, both fixed. Since |B|=|C|=1, expansion gives KB²=HB²/p and KC²=HC²/p. Thus KB/KC=HB/HC."]
@view tangent [layers=main,-opposite,-test,-locus,second,chords,-rays,-goal] [ask="The tangent at A to (APQ) is AK. Why is AP/AQ equal to KB/KC? Are both intersections on the same side of A?"] [note="By the sine rule and tangent-chord theorem AP/AQ=|sin KAB/sin KAC|=KB/KC. Both A and K lie on the open major arc BC because their heights are positive. Thus B,C lie on the same side of AK and the signed intercepts on AB and AC have the same sign."]
@view direction [layers=main,-opposite,-test,-locus,second,chords,rays,-goal] [ask="Now AP/AQ=HB/HC=cos B/cos C. Why is this the ratio of coefficients for the direction AO in the unit side basis?"] [note="BH=2R cos B and CH=2R cos C follow from the orthocentre formula or right triangles. With unit vectors u,v along AB,AC the coefficient ratio of AO is sin CAO/sin OAB=cos B/cos C, since OA is a radius of the acute triangle."]
@view check [layers=main,-opposite,-test,-locus,second,-chords,rays,goal] [ask="The vector 2(J−A) is a signed sum of u and v in that same ratio. What is the fixed point? Did we need the size of (APQ)?"] [note="AJ follows AO, so O is fixed. Only the tangent AK determined the ratio. The condition of passing through N chooses one circle among many with the same median direction."]
# An altitude, a moving vertex and a tangent circle
# Source: https://o2.edu.vn/wp-content/uploads/2020/08/Epsilon_No2.pdf#page=97

# English translation of the Vietnamese text.

B = (-4, 0)
C = (4, 0)
O = on(perp_bisector(B, C), 7/32)
w = circle(O, B) [color=gray]
A = on(w, 124)
abc = polygon(A, B, C)
I = midpoint(B, C)
H = orthocenter(A, B, C)
K = intersect(ray(I, H), w, near(H))
D = intersect(line(A, H), line(B, C))
M = intersect(line(K, D), w, other(K))
N = intersect(perp(M, line(B, C)), line(A, I)) [label_angle=210, label_dist=7]
ik = segment(I, K) [color=gray]
ad = segment(A, D) [color=gray]
km = segment(K, M) [color=gray]
ai = segment(A, I) [color=blue]
mn = segment(M, N) [color=blue]
ak = segment(A, K) [color=teal]
S = intersect(perp(A, line(A, K)), perp_bisector(A, N)) [hidden]
v = circle(S, A) [color=teal, layers=second]
P = intersect(line(A, B), v, other(A)) [layers=second]
Q = intersect(line(A, C), v, other(A)) [layers=second]
pq = segment(P, Q) [color=teal, layers=second]
J = midpoint(P, Q) [layers=second]
aj = line(A, J) [color=purple, layers=goal]

X = reflect(A, O) [label="−H", color=orange, layers=opposite]
ax = segment(A, X) [color=orange, layers=opposite]
kx = segment(K, X) [color=teal, layers=opposite]
claim on(I, kx)
claim IX = IH

R = reflect(O, line(B, C)) [color=orange, layers=test]
ref = circle(R, B) [color=orange, layers=test]
Y = reflect(A, I) [label="−A", color=teal, layers=test]
ya = segment(Y, A) [color=teal, layers=test]
claim on(Y, ref)
claim on(H, ref)

claim on(N, ref)
claim on(M, w)

kb = segment(K, B) [color=orange, layers=chords]
kc = segment(K, C) [color=orange, layers=chords]

ao = segment(A, O) [color=orange, layers=rays]
hb = segment(H, B) [color=blue, layers=rays]
hc = segment(H, C) [color=teal, layers=rays]

claim on(O, aj)
