@version 2
@writeup "## ISL 2006 G8\n\nLet $ABCD$ be a convex quadrilateral. A circle passing through the points $A$ and $D$ and a circle passing through the points $B$ and $C$ are externally tangent at a point $P$ inside the quadrilateral. Suppose that $\\angle PAB+\\angle PDC\\le90^\\circ$ and $\\angle PBA+\\angle PCD\\le90^\\circ$.\n\nProve that $AB+CD\\ge BC+AD$.\n"
@title "ISL 2006 G8 · Two inward half-discs"
@layer goal [visible=false]
@layer join [visible=false]
@layer second [visible=false]
@layer given [visible=true]
@layer named [visible=false]
@layer angles [visible=false]
@layer rebuild [visible=false]
@view budget [layers=main,-goal,-join,-second,given,-named,-angles,-rebuild] [ask="Join the midpoints M of BC and N of DA. What upper bound for 2MN follows from adding the vectors BA and CD?"] [note="Twice vector MN equals BA + CD as vectors, so 2MN ≤ AB + CD. It now suffices to prove 2MN ≥ BC + AD. Think of BC/2 and AD/2 as radii."]
@view discs [layers=main,goal,-join,-second,-given,-named,-angles,-rebuild] [ask="It is enough that the inward half-discs on BC and AD have disjoint interiors. Why can we restrict to the inward halves?"] [note="The segment MN points into each inward half-plane from its endpoint, since ABCD is convex. If MN were smaller than the sum of the radii, the two interiors would overlap along this segment."]
@view test [layers=main,-goal,join,-second,given,-named,-angles,-rebuild] [ask="If circles through AD and BC touch externally inside, what angles at the contact would keep both half-discs inside them?"] [note="We need ∠AQD and ∠BQC at the contact Q to be at most 90°. The inward arc is then a major arc or a semicircle, so the centre is in the inward closed half-plane and the circle contains that half-disc. The data give sums of angles. Try making them into angles at a new point."]
@view cross [layers=main,-goal,join,second,given,named,-angles,-rebuild] [ask="Let Q be the other meeting of circles ABP and CDP. Why do P and Q belong to the same arc cut off by each base AB and CD?"] [note="C and D are exterior to circle ABP. For example A is exterior to BCP, so ∠BAP + ∠BCP < 180° and C is exterior to ABP. Use D and B similarly, and interchange the bases for the other circle. Thus C and D lie on the same exterior arc of (CDP) cut by P,Q. So P and Q lie on the same arc cut by C,D. Likewise for AB."]
@view position [layers=main,-goal,-join,second,-given,named,angles,-rebuild] [ask="Suppose Q lies in the sector BPC. Can it lie beyond BC? Use ∠BQP and ∠CQP."] [note="Line PQ separates AB from CD, since P and Q are on one arc of each base and P is interior. Swap left and right if needed. Both ∠BQP = 180° − ∠BAP and ∠CQP = 180° − ∠CDP are obtuse. Thus B and C project beyond Q on ray PQ and Q is inside triangle BPC."]
@view sums [layers=main,-goal,-join,second,-given,named,angles,-rebuild] [ask="Switch the vertices of the inscribed angles. What are ∠AQD and ∠BQC in terms of the two given sums?"] [note="Splitting ∠AQD at QP gives ∠PBA + ∠PCD. Subtracting ∠BQP and ∠CQP from 360° gives ∠BQC = ∠PAB + ∠PDC. Both are at most 90°. We still need external tangency at Q."]
@view tangency [layers=main,-goal,-join,-second,-given,named,angles,rebuild] [ask="A common tangent between TA and TB would give ∠ADT + ∠BCT = ∠ATB. Can we transfer this identity from T = P to T = Q?"] [note="Yes. ∠ADQ = ∠ADP + ∠PDQ and ∠BCQ = ∠BCP − ∠PCQ. The added and removed angles are equal by circle CDP. Hence the sum is ∠APB = ∠AQB. By the converse tangent–chord theorem the two tangent rays inside AQB agree, so the new circles touch externally."]
@view finish [layers=main,goal,-join,-second,-given,named,-angles,rebuild] [ask="The two inward half-discs now fit in disjoint discs. Combine both bounds. What if the auxiliary circles touch at P?"] [note="This gives BC + AD ≤ 2MN ≤ AB + CD. If ABP and CDP touch at P, their contact is external by the exterior tests above. Their common tangent separates AB and CD. The tangent–chord theorem then splits ∠APD and ∠BPC into the same two given sums. Take Q = P and use the original discs."]
# Two circles touching inside a quadrilateral

U = (-2, 0) [hidden]
V = (3, 0) [hidden]
P = on(segment(U, V), 2/5)
u = circle(U, P) [color=blue, layers=given]
v = circle(V, P) [color=teal, layers=given]
A = on(u, 137)
B = on(v, 49)
C = on(v, -45)
D = on(u, 234)
q = polygon(A, B, C, D)
s_1 = segment(A, P) [color=blue]
s_2 = segment(P, D) [color=blue]
s_3 = segment(B, P) [color=teal]
s_4 = segment(C, P) [color=teal]

M = midpoint(B, C) [color=orange, layers=goal]
N = midpoint(D, A) [color=orange, layers=goal]
mn = segment(M, N) [color=orange, layers=goal]
h_1 = diameter_circle(B, C) [color=purple, dash=dashed, layers=goal]
h_2 = diameter_circle(A, D) [color=purple, dash=dashed, layers=goal]

t = tangent(P, u) [color=gray, dash=dashed, layers=join]

w_1 = circumcircle(A, B, P) [color=blue, dash=dashed, layers=second]
w_2 = circumcircle(C, D, P) [color=teal, dash=dashed, layers=second]

Q = intersect(w_1, w_2, other(P)) [color=purple, layers=named]

pq = segment(P, Q) [color=orange, layers=angles]
qa = segment(Q, A) [color=purple, layers=angles]
qb = segment(Q, B) [color=purple, layers=angles]
qc = segment(Q, C) [color=purple, layers=angles]
qd = segment(Q, D) [color=purple, layers=angles]

w_3 = circumcircle(A, Q, D) [color=blue, layers=rebuild]
w_4 = circumcircle(B, Q, C) [color=teal, layers=rebuild]
tt = tangent(Q, w_3) [color=orange, layers=rebuild]

claim on(Q, w_1)
claim on(Q, w_2)
claim collinear(center(w_3), Q, center(w_4))
