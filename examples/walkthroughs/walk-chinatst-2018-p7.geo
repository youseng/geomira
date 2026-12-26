@version 2
@writeup "## China TST 2018 P7\n\nA triangle $ABC$ is fixed in the plane. Let $D,E,F$ be moving points on sides $BC,CA,AB$, respectively, such that $BD=CE$, $CD=BF$. The circle through $B,D,F$ and the circle through $C,D,E$ meet at $D$ and a second point $P$. Prove that there exists a point $Q$ in the plane such that the length of segment $PQ$ is constant.\n"
@title "China TST 2018 P7 · Two fixed points on moving circles"
@layer first [visible=false]
@layer bisector [visible=false]
@layer fixed [visible=false]
@layer second [visible=false]
@layer links [visible=false]
@layer track [visible=false]
@view step_1 [layers=main,-first,-bisector,-fixed,-second,-links,-track] [ask="The two lengths BD and BF add to BC. If we reflect F in the angle bisector at B to J, how are J and D related?"] [note="The image J is on BC with BJ = BF = CD. Thus J and D are reflections in the perpendicular bisector of BC. These two reflections suggest a fixed point H at the intersection of the mirrors."]
@view step_2 [layers=main,first,bisector,-fixed,-second,-links,-track] [ask="Let H be the intersection of that angle bisector and the perpendicular bisector of BC. How do ∠BFH and ∠BDH compare?"] [note="The first reflection gives ∠BFH = ∠BJH. The second gives ∠BJH = ∠CDH. Since D is between B and C, ∠CDH and ∠BDH add to 180°. Hence H lies on the circle BDF. This also works if J = D, since then both angles are right."]
@view step_3 [layers=main,first,bisector,fixed,second,-links,-track] [ask="Why does reflecting E in the angle bisector at C again give J? Which second fixed point appears?"] [note="The reflected point has distance CE = BD from C on CB, which characterises J. Intersect the angle bisector at C with the perpendicular bisector of BC at K. By the same reflection argument ∠CEK = ∠BDK. Thus C,D,E,K lie on the other circle."]
@view step_4 [layers=main,first,-bisector,fixed,-second,links,-track] [ask="Assume H,K,P distinct. Split the directed angle HPK at PD. Which two fixed angles can replace HPD and DPK?"] [note="Modulo 180°, the circle through B,D,H,P gives ∠HPD = ∠HBD. The one through C,D,K,P gives ∠DPK = ∠DCK. With A above horizontal BC and C to the right, their sum is −(B+C)/2, independent of D."]
@view step_5 [layers=main,first,-bisector,fixed,-second,links,track] [ask="What locus follows from this fixed directed angle? Why can P = H or P = K be included?"] [note="A fixed chord HK and a fixed nonzero directed inscribed angle specify a single circle. Take its centre as Q. Equivalently rotate the vector from the midpoint of HK to K clockwise by 90° and scale it by cot((B+C)/2) = tan(A/2) to obtain the vector from that midpoint to Q. This follows by bisecting the central angle. Thus PQ is the fixed radius. The endpoints H,K already belong to this circle, which takes care of the two positions omitted by the angle calculation."]
@view step_6 [layers=main,first,bisector,fixed,second,-links,track] [ask="What happens if the triangle is isosceles with AB = AC? Do we still get a fixed distance?"] [note="Then H = K. Both moving circles pass through this fixed point off BC as well as D. They are distinct since otherwise one circle would contain B,D,C. Hence P is always H. Take Q = B for a constant positive distance. Conversely H = K forces B = C as angles by symmetry in the perpendicular bisector."]
# Two moving circles through a point on the base
# Source: https://www.zyymat.com/wp-content/uploads/2018/05/2018-China-IMO-team-selection-test-part-one.pdf#page=8
# Test 2, Day 1, Problem 1. English translation from Chinese.

A = (-6.5, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
tMove = param(0.54, 0.67, 0.6)
D = divide(B, C, tMove)
E = divide(C, A, dist(B, D)/dist(C, A)) [color=teal]
F = divide(B, A, dist(C, D)/dist(B, A)) [color=blue]
u = circumcircle(B, D, F) [color=blue]
v = circumcircle(C, D, E) [color=teal]
P = intersect(u, v, other(D)) [color=purple]
m = mark_segment(B, D) [color=teal]
n = mark_segment(C, E) [color=teal]
s = mark_segment(C, D, 2) [color=blue]
t = mark_segment(B, F, 2) [color=blue]

H = intersect(perp_bisector(B, C), bisector(A, B, C)) [color=orange, layers=first]

J = reflect(F, bisector(A, B, C)) [color=orange, layers=bisector]
w = perp_bisector(B, C) [color=gray, dash=dashed, layers=bisector]
left_BH = segment(B, H) [color=orange, layers=bisector]
left_FH = segment(F, H) [color=orange, layers=bisector]
left_JH = segment(J, H) [color=orange, layers=bisector]
left_DH = segment(D, H) [color=orange, layers=bisector]

K = intersect(w, bisector(A, C, B)) [color=teal, layers=fixed]

right_CK = segment(C, K) [color=teal, layers=second]
right_EK = segment(E, K) [color=teal, layers=second]
right_JK = segment(J, K) [color=teal, layers=second]
right_DK = segment(D, K) [color=teal, layers=second]

link_HP = segment(H, P) [color=orange, layers=links]
link_PD = segment(P, D) [color=orange, layers=links]
link_PK = segment(P, K) [color=orange, layers=links]
link_BH = segment(B, H) [color=orange, layers=links]
link_CK = segment(C, K) [color=orange, layers=links]

Q = homothety(rotate(K, midpoint(H, K), -90), midpoint(H, K), tan(angle(B, A, C)/2)) [color=purple, layers=track]
trackP = circle(Q, H) [color=purple, dash=dashed, layers=track]
rad_QP = segment(Q, P) [color=purple, layers=track]
rad_QK = segment(Q, K) [color=purple, layers=track]
