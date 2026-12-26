@version 2
@writeup "## ISL 2019 G6\n\nLet $I$ be the incentre of acute-angled triangle $ABC$. Let the incircle meet $BC$, $CA$, and $AB$ at $D$, $E$, and $F$, respectively. Let line $EF$ intersect the circumcircle of the triangle at $P$ and $Q$, such that $F$ lies between $E$ and $P$.\n\nProve that $\\angle DPA+\\angle AQD=\\angle QIP$.\n"
@title "ISL 2019 G6 · Moving an angle sum to the arc midpoints"
@layer axis [visible=false]
@layer chords [visible=false]
@layer kite [visible=false]
@layer images [visible=false]
@layer left [visible=false]
@layer both [visible=false]
@view opposite [layers=main,-axis,-chords,-kite,-images,-left,-both] [ask="In PAQD the sum is 360° − ∠PAQ − ∠PDQ. Let N and M bisect arcs BAC and BC opposite A. Can N replace A?"] [note="The chord PQ cuts AB and AC internally, separating A from D, so PAQD is convex. Take N on arc BAC and M opposite it. Since AN ∥ PQ when A ≠ N, N is on the same arc PQ as A, so ∠PAQ = ∠PNQ. Indeed AM is the angle bisector and EF ⟂ AM, while NM is a diameter. We want ∠PDQ = ∠PLQ as well."]
@view power [layers=main,axis,-chords,-kite,-images,-left,-both] [ask="AN ∥ PQ gives ∠PAQ = ∠PNQ. Let L bisect BC and Z = EF ∩ BC when D ≠ L. What does Menelaus give for ZB/ZC?"] [note="The transversal FEZ meets BC outside the segment, and Menelaus gives ZB/ZC = (BF/FA)(AE/EC) = BD/DC from equal tangents. If PQ ∥ BC, equal AF and AE give AB = AC and D = L. In that case skip the secant calculation."]
@view product [layers=main,axis,chords,-kite,-images,-left,-both] [ask="With B = 0, C = 1 and D = d on the base, ZB/ZC = d/(1 − d) gives z = d/(2d − 1). What is (z − d)(z − ½)?"] [note="It is z(z − 1). Thus ZD · ZL = ZB · ZC = ZP · ZQ. Equal products on the two secants put P, Q, D, L on a circle. Since D and L are on the same side of PQ, ∠PDQ = ∠PLQ. If D = L this equality is immediate."]
@view kites [layers=main,axis,-chords,kite,-images,-left,-both] [ask="Since ZD · ZL = ZP · ZQ, ∠PDQ = ∠PLQ. Our sum is ∠LPN + ∠NQL. Why are AFIE and NBMC directly similar?"] [note="N and A lie on one side of PQ, L and D on the other, so PNQL is convex as well. Now AF = AE, NB = NC and ∠FAE = ∠BNC. The right angles at F and E correspond to the right angles at B and C on diameter NM. So the direct similarity sending A, F, E to N, B, C sends I to M. It carries line PQ to BC."]
@view images [layers=main,axis,-chords,kite,images,-left,-both] [ask="The similarity sends I to M and EF to BC. Why are the images of P and Q the points U = NP ∩ BC and V = NQ ∩ BC?"] [note="On the circumcircle, ∠BAP = ∠BNP as directed line angles. Thus AP turns into NP under the same rotation as AF into NB. Likewise AQ turns into NQ. Intersecting with the image of EF gives U, V. Their order is U, B, L, C, V since the original order is P, F, E, Q."]
@view right [layers=main,axis,-chords,-kite,images,left,-both] [ask="∠QIP becomes ∠VMU. Since NM is a diameter, which right angles put M, L, P, U on one circle?"] [note="MP ⟂ NP and ML ⟂ BC give ∠MPU = ∠MLU = 90°. These points lie on the circle with diameter MU. Since chord PQ misses BC inside the circumcircle, P is above BC. N is the highest point, so N, P, U occur in that order. P and M are on opposite sides of LU."]
@view transfer [layers=main,axis,-chords,-kite,images,-left,both] [ask="M, L, P, U are cyclic. Why is ∠LPN = ∠LMU? Which angle gives the other part of ∠VMU?"] [note="∠LPN supplements ∠LPU and the latter supplements ∠LMU by cyclicity. In exactly the same way M, L, Q, V lie on the circle with diameter MV, giving ∠NQL = ∠LMV. Since L is between U and V, the sum is ∠VMU = ∠QIP."]
@view check [layers=main,axis,chords,-kite,-images,-left,-both] [ask="The two parts sum to ∠QIP. If AB = AC, what simplifies and which argument still works?"] [note="Then N = A and L = D. The two replacements are identities, no finite Z is needed and the direct similarity is a dilation. Both diameter circles for the final angle transfer still work."]
# Three contact points and a secant

A = (-3, 7.8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
w = incircle(A, B, C) [color=teal]
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B)
u = circumcircle(A, B, C) [color=blue]
P = intersect(line(E, F), u, along(+))
Q = intersect(line(E, F), u, other(P))
s_1 = segment(P, Q) [color=gray]
s_2 = segment(D, P) [color=blue]
s_3 = segment(P, A) [color=blue]
s_4 = segment(A, Q) [color=blue]
s_5 = segment(Q, D) [color=blue]
s_6 = segment(I, P) [color=teal]
s_7 = segment(I, Q) [color=teal]

L = midpoint(B, C) [layers=axis]
N = intersect(perp_bisector(B, C), u, same_side(A, line(B, C))) [layers=axis]
M = intersect(perp_bisector(B, C), u, other(N)) [layers=axis]
nm = segment(N, M) [color=orange, layers=axis]
am = segment(A, M) [color=gray, dash=dashed, layers=axis]

g = circumcircle(P, Q, D) [color=orange, layers=chords]
lp = segment(L, P) [color=purple, layers=chords]
lq = segment(L, Q) [color=purple, layers=chords]
pn = segment(P, N) [color=purple, layers=chords]
qn = segment(Q, N) [color=purple, layers=chords]

small = polygon(A, F, I, E) [color=teal, layers=kite]
large = polygon(N, B, M, C) [color=orange, layers=kite]

U = intersect(line(N, P), line(B, C)) [layers=images]
V = intersect(line(N, Q), line(B, C)) [layers=images]
nu = segment(N, U) [color=orange, layers=images]
nv = segment(N, V) [color=orange, layers=images]
uv = segment(U, V) [color=orange, layers=images]
mu = segment(M, U) [color=teal, layers=images]
mv = segment(M, V) [color=teal, layers=images]

h = circumcircle(M, L, U) [color=purple, layers=left]
mp = segment(M, P) [color=teal, layers=left]
rp = mark_right(M, P, U) [layers=left]
rl = mark_right(M, L, U) [layers=left]

lmp = segment(L, P) [color=purple, layers=both]
lmq = segment(L, Q) [color=purple, layers=both]
u1 = circumcircle(M, L, U) [color=purple, layers=both]
v1 = circumcircle(M, L, V) [color=purple, layers=both]
