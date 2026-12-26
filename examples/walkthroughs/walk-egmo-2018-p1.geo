@version 2
@writeup "## EGMO 2018 P1\n\nLet $ABC$ be a triangle with $CA=CB$ and $\\angle ACB=120^{\\circ}$, and let $M$ be the midpoint of $AB$. Let $P$ be a variable point on the circumcircle of $ABC$, and let $Q$ be the point on the segment $CP$ such that $QP=2 QC$. It is given that the line through $P$ and perpendicular to $AB$ intersects the line $MQ$ at a unique point $N$.\n\nProve that there exists a fixed circle such that $N$ lies on this circle for all possible positions of $P$.\n"
@title "EGMO 2018 P1 · A moving point with a fixed displacement"
@layer axis [visible=false]
@layer scale [visible=false]
@layer shift [visible=false]
@layer centre [visible=false]
@layer fixed [visible=false]
@view step_1 [layers=main,-axis,-scale,-shift,-centre,-fixed] [ask="The point N lies on MQ and PN is perpendicular to AB. Which second line is parallel to PN?"] [note="Since CA = CB and M is the midpoint of AB, CM is perpendicular to AB. Thus PN ∥ CM. This suggests looking for a dilation about Q carrying C to P and M to N."]
@view step_2 [layers=main,axis,-scale,-shift,-centre,-fixed] [ask="QP = 2QC, but C and P are on opposite sides of Q. Which signed scale factor takes C to P?"] [note="The factor is −2. The image of M lies on MQ and on the parallel to CM through P, because the image of line CM is that parallel. By the stated uniqueness this image must be N."]
@view step_3 [layers=main,axis,scale,-shift,-centre,-fixed] [ask="The factor −2 sends C,M to P,N. Which fixed vector, including its direction, equals PN?"] [note="The image of vector CM is vector PN, so PN = −2 CM = 2 MC in vector notation. This is a translation by the same vector for every allowed P. The minus sign changes the direction and is essential."]
@view step_4 [layers=main,-axis,-scale,shift,-centre,-fixed] [ask="If N is P translated by twice the vector MC, where is the centre of its fixed circle?"] [note="A translation takes the entire circumcircle to a circle of the same radius. Its centre is the translate of the circumcentre O. This gives a fixed circle already. The 120° angle lets us identify its centre without constructing a translation."]
@view step_5 [layers=main,-axis,-scale,shift,centre,-fixed] [ask="Why is O the reflection of C in AB? Compare the distances from this reflection to C and to A."] [note="CM bisects the 120° angle, so in right triangle ACM we have AC = 2CM. Reflect C in AB to a point O. Then OA = AC = 2CM = OC, and OB = BC is the same length. Hence O really is the circumcentre."]
@view step_6 [layers=main,-axis,-scale,-shift,centre,fixed] [ask="Translation by twice MC sends O to C. What is the circle, and does the argument need every P to give a unique N?"] [note="Every allowed N lies on the circle centred at C with radius CA, the old circumradius. The prescribed uniqueness identifies the translated point with N. For P on CM the construction may fail to give a unique intersection, and the statement excludes such positions. The translation itself works for any isosceles triangle."]
# A variable chord in an isosceles triangle

C = (0, 2)
A = (-2 * sqrt(3), 0)
B = rotate(A, C, 120)
M = midpoint(A, B)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
P = on(ω, 188)
Q = homothety(P, C, 1/3)
c = segment(C, P) [color=purple]
u = perp(P, line(A, B)) [color=gray]
v = line(M, Q) [color=teal]
N = intersect(u, v) [color=orange]

c_CM = segment(C, M) [color=orange, layers=axis]
r_CMA = mark_right(C, M, A) [color=teal, layers=axis]

sc_CQ = segment(C, Q) [color=purple, layers=scale]
sc_QP = segment(Q, P) [color=purple, layers=scale]
sc_MQ = segment(M, Q) [color=purple, layers=scale]
sc_QN = segment(Q, N) [color=purple, layers=scale]

shift_MC = segment(M, C) [color=orange, layers=shift]
shift_PN = segment(P, N) [color=orange, layers=shift]

O = circumcenter(A, B, C) [color=orange, layers=centre]
ctr_OA = segment(O, A) [color=teal, layers=centre]
ctr_OC = segment(O, C) [color=teal, layers=centre]
ctr_AC = segment(A, C) [color=teal, layers=centre]

locus = circle(C, A) [color=orange, layers=fixed]
rad_OP = segment(O, P) [color=orange, layers=fixed]
rad_CN = segment(C, N) [color=orange, layers=fixed]
