@version 2
@writeup "## China TST 2026 P2\n\nGiven a circle $\\Omega$, two points $A, B$ on $\\Omega$, and a point $C$ inside $\\Omega$ such that $\\angle ACB = 90^\\circ$ and $AC < BC$. Let $M$ be the midpoint of $AB$, and let $P$ be a moving point on the major arc $AB$ such that $\\angle CMP > 90^\\circ$. Define $Q$ by $CQ \\parallel PM$ and $\\angle QPM = \\angle MCP$. Prove that there exists a fixed point $K$ in the plane such that we always have $\\angle PQK = \\angle PCK$.\n"
@title "China TST 2026 P2 · Replacing a moving angle by a product"
@layer radius [visible=false]
@layer inverse [visible=false]
@layer product [visible=false]
@layer cyclic [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-radius,-inverse,-product,-cyclic,-result] [ask="Let r = MA. Put O at the centre of Ω. How do the powers to Ω and the circle with diameter AB differ?"] [note="Since MC = r, work from origin M. Write h(X) for signed distance to AB, positive toward O, and d = MO. We have d > 0 since C is inside Ω. The radius squared of Ω is r²+d². Thus power to Ω is MX²−r²−2d h(X). In particular h(C) > 0, and MP²−r² = 2d h(P) > 0 on the major arc."]
@view step_2 [layers=main,radius,-inverse,-product,-cyclic,-result] [ask="Let R lie on MP with MR·MP = r². What does similarity tell us about PQ and RC?"] [note="Triangles MRC and MCP are similar since MR/MC = MC/MP. Thus ∠CRM = ∠MCP. The parallelogram CQPR gives exactly the required Q since PQ then has direction RC. Only one ray from P can meet the parallel through C at that angle to PM, as this parallel lies on one side of PM. Hence CQ = MP−MR = 2d h(P)/MP."]
@view step_3 [layers=main,radius,inverse,-product,-cyclic,-result] [ask="Extend QC to S on AB. What product becomes independent of P when we use CS/MP = h(C)/h(P)?"] [note="The lengths project onto the common normal to AB with the same factor. Thus CS·CQ = 2d h(C). This is the negative of the power of C to Ω. Since CQ points in direction MP, C lies between S and Q. A second secant through C now supplies a fixed point."]
@view step_4 [layers=main,-radius,inverse,product,-cyclic,-result] [ask="Choose K as the second intersection of BC with Ω. Why does CS·CQ = CB·CK put S,Q,B,K on one circle?"] [note="C is between B and K, so the chords intersect internally. For the order on AB, measure angles from MB into the half-plane of O. Write γ for the direction of MC and φ for MP. Since AC < BC, γ > 90°. The condition at M gives 0 < φ < γ−90°. Thus S lies on ray MA as CS points opposite MP. In particular S ≠ B, and the intersecting chords converse applies."]
@view step_5 [layers=main,-radius,-inverse,product,cyclic,-result] [ask="Set α = ∠MCP and β = ∠MCB. What are ∠PQC and ∠CQK?"] [note="Since QC points opposite MP while QP is parallel and opposite to RC, ∠PQC = 180°−α. Also ∠CQK = ∠SQK = ∠SBK = ∠MBC = β by cyclicity and MC = MB. Here Q and B are on the same side of chord SK since SQ and BK cross at C."]
@view step_6 [layers=main,-radius,-inverse,-product,cyclic,result] [ask="The rays QP and QK straddle QC. Why are both target angles 180°−|α−β|, and why is K fixed?"] [note="P and B are on the same side of CQ because PM is parallel to CQ and S lies on ray MA. K is across it. The two angles at Q therefore combine to give the smaller angle 180°−|α−β|. Both P and B lie on the same side of CM by their directions at M, so ∠PCB = |α−β|. The opposite ray CK gives exactly that same supplement. K uses only the fixed line BC and Ω."]
# A moving point on the major arc with two equal angles
# Source: https://artofproblemsolving.com/community/c6h3790832p37427170
# Test 1, Day 1, Problem 2.

O = (0, 0) [color=orange, layers=radius]
Ω = circle(O, 5) [color=blue]
A = on(Ω, 147)
B = on(Ω, 33)
ab = segment(A, B)
M = midpoint(A, B)
C = on(circle(M, A), 223)
ac = segment(A, C)
bc = segment(B, C)
r = mark_right(A, C, B)
cm = segment(C, M)
P = on(Ω, 352) [color=teal]
pm = segment(P, M) [color=teal, width=2]
cp = segment(C, P)
Q = intersect(parallel(C, line(P, M)), line(P, rotate(M, P, angle(M, C, P)))) [color=purple]
cq = segment(C, Q) [color=teal, width=2]
pq = segment(P, Q) [color=purple]
u = mark_angle(Q, P, M, 2) [color=purple]
v = mark_angle(M, C, P, 2) [color=purple]
name = text(rotate(B, O, -88), "Ω") [color=blue, label_angle=305, label_dist=16]

diam = circle(M, A) [color=orange, layers=radius]
rad_OM = segment(O, M) [color=orange, layers=radius]

R = homothety(P, M, dist(M,A)*dist(M,A)/(dist(M,P)*dist(M,P))) [color=teal, layers=inverse]
inv_RC = segment(R, C) [color=teal, layers=inverse]
inv_RP = segment(R, P) [color=teal, layers=inverse]

S = intersect(line(Q, C), line(A, B)) [color=orange, layers=product]
ext_SC = segment(S, C) [color=orange, layers=product]
ext_MS = segment(M, S) [color=orange, layers=product]

K = intersect(Ω, line(B, C), other(B)) [color=purple, layers=cyclic]
ring = circle(B, S, Q) [color=teal, layers=cyclic]
fix_BK = segment(B, K) [color=purple, layers=cyclic]
fix_QK = segment(Q, K) [color=purple, layers=cyclic]

ang_PQK = mark_angle(P, Q, K) [color=orange, layers=result]
ang_PCK = mark_angle(P, C, K) [color=orange, layers=result]
