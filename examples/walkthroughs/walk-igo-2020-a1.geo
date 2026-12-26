@version 2
@writeup "## IGO 2020 Advanced P1\n\nLet $M$, $N$, and $P$ be the midpoints of sides $BC$, $AC$, and $AB$ of triangle $\\triangle ABC$, respectively. $E$ and $F$ are two points on the segment $\\overline{BC}$ so that $\\angle NEC = \\frac{1}{2} \\angle AMB$ and $\\angle PFB = \\frac{1}{2} \\angle AMC$. Prove that $AE=AF$.\n"
@title "IGO 2020 Advanced P1 · Let a right angle double the given angles"
@layer cross [visible=false]
@layer centre [visible=false]
@layer ring [visible=false]
@layer mirror [visible=false]
@layer tri [visible=false]
@layer answer [visible=false]
@view read [layers=main,-cross,-centre,-ring,-mirror,-tri,-answer] [ask="The two angles at M add to 180°. What does that tell you about the directions of EN and FP?"] [note="Their prescribed angles against opposite horizontal rays add to 90°, so the two lines are perpendicular. If E = F the conclusion already holds. We may work with distinct points."]
@view right [layers=main,cross,-centre,-ring,-mirror,-tri,-answer] [ask="EN and FP meet at a right angle K. Which fixed circle contains K, and where is its centre Q?"] [note="Because PN is a midline parallel to BC, both rays PK and NK point towards the BC side of PN. The right angle puts K on the circle with diameter PN. Its centre Q is also the midpoint of AM, by the midline theorem."]
@view double [layers=main,cross,centre,ring,-mirror,-tri,-answer] [ask="Q is the midpoint of PN and AM. In this circle, which central angle is twice ∠PNK?"] [note="We have ∠PQK = 2∠PNK = 2∠NEC = ∠AMB = ∠PQA. Here K is on the semicircle facing BC and A is on the opposite side. Thus QA and QK are mirror rays across PN."]
@view mirror [layers=main,cross,centre,ring,mirror,-tri,-answer] [ask="QA and QK reflect across PN. Where does A land? Why must the image H lie on BC?"] [note="The line PN is exactly halfway between A and the parallel BC. Reflection sends A to its perpendicular foot H on BC. It also sends ray QA to ray QK, hence Q,K,H are collinear."]
@view median [layers=main,cross,centre,-ring,mirror,tri,-answer] [ask="Since Q,K,H line up and PN ∥ EF, what happens to the midpoint Q when K projects PN onto EF?"] [note="The homothety centred at K sending line PN to EF takes P to F and N to E. It sends their midpoint Q to H. This works with either sign of the scale, so the order of E and F is immaterial."]
@view finish [layers=main,cross,centre,-ring,mirror,tri,answer] [ask="H bisects EF and AH is perpendicular to EF. Why does AE = AF follow? Which midpoint did the right angle give us?"] [note="A lies on the perpendicular bisector of EF. The right angle made the midpoint Q a circle centre, allowing the central angle to undo the prescribed halving. The parallel lines then transferred the bisection."]
# Half angles at the ends of two segments through midpoints

B = (-4, 0)
C = (4, 0)
A = (-0.7, 6.8)
abc = polygon(A, B, C)
M = midpoint(B, C)
N = midpoint(A, C)
P = midpoint(A, B)
am = segment(A, M) [color=teal]
e = rotate(parallel(N, line(B, C)), N, angle(A, M, B)/2) [hidden]
f = rotate(parallel(P, line(B, C)), P, -angle(A, M, C)/2) [hidden]
E = intersect(segment(B, C), e)
F = intersect(segment(B, C), f)
ne = segment(N, E) [color=blue]
pf = segment(P, F) [color=blue]
ae = segment(A, E) [color=purple, layers=answer]
af = segment(A, F) [color=purple, layers=answer]

K = intersect(line(E, N), line(F, P)) [layers=cross]
pk = segment(P, K) [color=orange, layers=cross]
nk = segment(N, K) [color=orange, layers=cross]
pn = segment(P, N) [color=teal, layers=cross]
right = mark_right(P, K, N) [color=orange, layers=cross]

Q = midpoint(P, N) [color=purple, layers=centre]

d = diameter_circle(P, N) [color=purple, layers=ring]
qk = segment(Q, K) [color=purple, layers=ring]
arc = mark_angle(P, Q, K) [color=orange, layers=ring]

H = foot(A, B, C) [color=orange, layers=mirror]
ah = segment(A, H) [color=orange, layers=mirror]
qh = segment(Q, H) [color=purple, layers=mirror]
rt = mark_right(A, H, C) [color=orange, layers=mirror]

ke = segment(K, E) [color=teal, layers=tri]
kf = segment(K, F) [color=teal, layers=tri]
ef = segment(E, F) [color=teal, layers=tri]

m1 = mark_segment(E, H) [color=orange, layers=answer]
m2 = mark_segment(H, F) [color=orange, layers=answer]
claim on(K, d)
claim collinear(Q, K, H)
claim EH = HF
claim AE = AF
