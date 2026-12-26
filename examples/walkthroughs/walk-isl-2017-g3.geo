@version 2
@writeup "## ISL 2017 G3\n\nLet $O$ be the circumcenter of an acute scalene triangle $ABC$. Line $OA$ intersects the altitudes of $ABC$ through $B$ and $C$ at $P$ and $Q$, respectively. The altitudes meet at $H$.\n\nProve that the circumcenter of triangle $PQH$ lies on a median of triangle $ABC$.\n"
@title "ISL 2017 G3 · Matching two tangents by a similarity"
@layer small [visible=false]
@layer ring [visible=false]
@layer tangent [visible=false]
@layer base [visible=false]
@layer answer [visible=false]
@view start [layers=main,-small,-ring,-tangent,-base,-answer] [ask="Try to relate the small triangle HPQ to ABC. If BC is horizontal, what direction does AO have in terms of angles B and C?"] [note="Reflect the drawing if needed to put A above the base with B left of C. Write β = ∠ABC and γ = ∠ACB. Since OA = OB and ∠AOB = 2γ, the angle BAO is 90° − γ. Thus AO has direction β + 90° − γ modulo 180°."]
@view compare [layers=main,small,-ring,-tangent,-base,-answer] [ask="Directions of AO, BP and CQ are 90° + β − γ, 90° − γ and 90° + β. How does this match HPQ to ABC?"] [note="Use the orientation-reversing similarity taking B to P and C to Q. It sends a line of direction x to one of direction 90° + β − γ − x, because it takes BC to PQ. Thus BA maps to PH and CA to QH. Their intersection A maps to H."]
@view tangent [layers=main,small,ring,-tangent,-base,-answer] [ask="That similarity sends A to H and O to K. Where does it send the tangent at A of the large circle?"] [note="The tangent perpendicular to AO has direction β − γ. Its image has direction 90° and passes through H, so it is AH, the tangent to (HPQ). To exploit the shared line AO, track the point S where the original tangent meets BC. The tangent meets BC since β ≠ γ."]
@view external [layers=main,-small,ring,tangent,-base,-answer] [ask="S goes to A since AH meets PQ there. If M is the midpoint of BC, what does the angle OSM become?"] [note="The line SM maps to PQ, which is AO. As the similarity reverses orientation, ∠OSM becomes ∠OAK after reversing the two arms. Use directed angles modulo 180°. This has put line AK into an angle we can compute on the original figure."]
@view diameter [layers=main,-small,-ring,tangent,base,-answer] [ask="∠OAK = ∠OSM. How do the right angles at A and M tell us a second way to read ∠OSM?"] [note="OA is perpendicular to AS and OM to BC, so A and M lie on the circle with diameter OS. The shared chord OM gives ∠OSM = ∠OAM. Since the triangle is acute, O is off BC, and since it is scalene, AM and AO are distinct."]
@view finish [layers=main,small,-ring,-tangent,base,answer] [ask="∠OAK = ∠OAM puts K on AM. How can you check that K is actually on the median segment?"] [note="Because AH is tangent at H, KH is parallel to BC. The orthocenter H of the acute triangle is interior. The line through H parallel to BC cuts the segment AM between its endpoints. Its intersection with AM is K, as required."]
# A circumcentre on a median

A = (-2.9, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [label_angle=340, label_dist=8]
m = line(O, A) [color=gray]
b = perp(B, line(A, C)) [color=teal]
c = perp(C, line(A, B)) [color=teal]
P = intersect(m, b)
Q = intersect(m, c)
H = orthocenter(A, B, C)
w = circumcircle(P, Q, H) [color=blue]
K = center(w)

ph = segment(P, H) [color=orange, layers=small]
hq = segment(H, Q) [color=orange, layers=small]
qp = segment(Q, P) [color=orange, layers=small]

large = circle(A, B, C) [color=gray, dash=dashed, layers=ring]
ah = line(A, H) [color=orange, layers=ring]

S = intersect(perp(A, m), line(B, C)) [color=purple, layers=tangent]
as = segment(A, S) [color=purple, layers=tangent]
so = segment(S, O) [color=purple, layers=tangent]
sb = segment(S, B) [color=gray, layers=tangent]

M = midpoint(B, C) [label_angle=210, label_dist=6, layers=base]
om = segment(O, M) [color=teal, layers=base]

am = segment(A, M) [color=teal, width=2, layers=answer]
hk = segment(H, K) [color=orange, layers=answer]
