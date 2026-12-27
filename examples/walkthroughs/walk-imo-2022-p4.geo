@version 2
@writeup "## IMO 2022 P4\n\nLet $ABCDE$ be a convex pentagon such that $BC = DE$. Assume that there is a point $T$ inside $ABCDE$ with $TB = TD$, $TC = TE$ and $\\angle ABT = \\angle TEA$. Let line $AB$ intersect lines $CD$ and $CT$ at points $P$ and $Q$, respectively. Assume that the points $P$, $B$, $A$, $Q$ occur on their line in that order. Let line $AE$ intersect lines $CD$ and $DT$ at points $R$ and $S$, respectively. Assume that the points $R$, $E$, $A$, $S$ occur on their line in that order.\n\nProve that the points $P$, $S$, $Q$, $R$ lie on a circle.\n"
@title "IMO 2022 P4 · Which circle comes first?"
@layer pairs [visible=false]
@layer wedges [visible=false]
@layer bridge [visible=false]
@layer ends [visible=false]
@layer goal [visible=false]
@view read [layers=main,-pairs,-wedges,-bridge,-ends,-goal] [ask="Which three pairs of lengths are equal? Try to see two triangles before drawing a circle."] [note="Ask for the target first. P, S, Q and R should lie on one circle. The pentagon hides two triangles with a common vertex T. Have the class name the vertices in matching order."]
@view match [layers=main,pairs,-wedges,-bridge,-ends,-goal] [ask="SSS gives TBC ≅ TDE. Which angles at T must be equal, and which rays point in opposite directions?"] [note="TB = TD, BC = DE and TC = TE, so ∠BTC = ∠DTE. The wedge between rays AP and AR contains C,D. Hence both lie on segment PR, in the order P,C,D,R by convexity. Now T is inside triangle APR. Q and S are beyond A on PA and RA, respectively. Thus T lies between C and Q and between D and S."]
@view turn [layers=main,-pairs,wedges,-bridge,-ends,-goal] [ask="The equal angles have equal supplements. Combine these with the given angles at B and E. Which triangles are similar?"] [note="∠BTQ and ∠ETS supplement the equal angles at T. Ray BQ points along BA and ES along EA, so ∠TBQ = ∠TES. Hence TBQ and TES are similar, matching Q to S."]
@view ratio [layers=main,-pairs,wedges,-bridge,-ends,-goal] [ask="TB/TQ = TE/TS. Replace TB and TE by equal lengths on the blue lines. Which two products become equal?"] [note="This is where both distance conditions matter. Replace TB by TD and TE by TC. Then TD/TQ = TC/TS, so TD·TS = TC·TQ. Have the class trace each product along a single line through T."]
@view circle [layers=main,-pairs,-wedges,bridge,-ends,-goal] [ask="TC·TQ = TD·TS puts C, D, Q and S on a circle. Which angle at C can now move to S?"] [note="Use the converse of intersecting chords. The circle through C, D and Q cuts the opposite ray to TD at exactly S. The chord DQ gives ∠DCQ = ∠DSQ. Draw QS last so the two angles are easy to compare."]
@view subtract [layers=main,-pairs,-wedges,bridge,ends,-goal] [ask="At C, ∠DCQ is exterior to triangle PCQ. At S, subtract ∠DSR from ∠DSQ. What angle equality is left?"] [note="∠DCQ = ∠RPQ + ∠PQC. Segment DQ crosses ray SR between A and R. Thus ∠DSQ = ∠DSR + ∠RSQ. Similarity gives ∠PQC = ∠DSR because they are the angles at Q and S. Cancel them to get ∠RPQ = ∠RSQ."]
@view finish [layers=main,-pairs,-wedges,-bridge,-ends,goal] [ask="P and S see RQ under the same angle. Why was the circle through C and D useful even though neither is on the target circle?"] [note="The equal angles on RQ give the required cyclicity. The first circle transfers an angle from C to S. The similarity supplies both the circle and the two angles that cancel. Ask which part of this strategy might work with other crossing secants."]
# A convex pentagon

T = (0, 0)
B = (-3, 1)
C = (-2, -3)
guide = circle(T, B) [color=gray, dash=dashed]
D = on(guide, 306)
# Keep the pentagon convex and T inside. The two directed angles at T
# from TB to TC and from TD to TE agree. The similarity is a rotation.
E = spiral(C, T, B, T, D)
# A valid angle must be less than β so the cuts Q and S are forward.
# Going back to CD bounds the difference by the two base angles of CTD.
# The two rays must also meet beyond the chord BE. See ADR-0316.
t = param(0, 1, 0.703801396801515)
β = angle(B, T, C)
u_0 = angle(T, C, D)
v_0 = angle(C, D, T)
h = angle(T, B, E) - angle(T, E, B)
i = sqrt((u_0-v_0)*(u_0-v_0))
j = sqrt(h*h)
k = (i+j+sqrt((i-j)*(i-j)))/2
l = β-(u_0+v_0-k)/2
low = (l+sqrt(l*l))/2
α = low + t*(β-low)
# The orientation sign follows a reflection.
θ = α*cos(angle(C, T, rotate(B, T, 90)))/sin(β)
A = intersect(ray(B, rotate(T, B, θ)), ray(E, rotate(T, E, -θ)))
b = line(B, A) [color=gray]
e = line(E, A) [color=gray]
p = polygon(A, B, C, D, E)
tb = segment(T, B) [color=teal]
te = segment(T, E) [color=teal]
c = line(C, D) [color=gray]
u = line(C, T) [color=blue]
v = line(D, T) [color=blue]
# Use the four exterior rays to enforce the two stated line orders.
P = intersect(ray(B, reflect(A, B)), c) [label_angle=90]
Q = intersect(ray(A, reflect(B, A)), u) [label_angle=0, label_dist=10]
R = intersect(ray(E, reflect(A, E)), c)
S = intersect(ray(A, reflect(E, A)), v) [label_angle=90]
pb = mark_segment(T, B) [color=teal, layers=pairs]
pd = mark_segment(T, D) [color=teal, layers=pairs]
pc = mark_segment(T, C, 2) [color=purple, layers=pairs]
pe = mark_segment(T, E, 2) [color=purple, layers=pairs]
pbc = mark_segment(B, C, 3) [color=orange, layers=pairs]
pde = mark_segment(D, E, 3) [color=orange, layers=pairs]

wb = mark_angle(T, B, Q) [color=orange, layers=wedges]
we = mark_angle(T, E, S) [color=orange, layers=wedges]
wq = mark_angle(B, T, Q) [color=purple, layers=wedges]
ws = mark_angle(E, T, S) [color=purple, layers=wedges]

w = circumcircle(C, D, Q) [color=purple, layers=bridge]
sq = segment(S, Q) [color=purple, layers=bridge]
dcq = mark_angle(D, C, Q) [color=purple, layers=bridge]
dsq = mark_angle(D, S, Q) [color=purple, layers=bridge]

rpq = mark_angle(R, P, Q) [color=orange, layers=ends]
rsq = mark_angle(R, S, Q) [color=orange, layers=ends]

z = circumcircle(P, Q, R) [color=orange, layers=goal]
qs = segment(Q, S) [color=orange, layers=goal]
pq = segment(P, Q) [color=orange, layers=goal]
angP = mark_angle(R, P, Q) [color=orange, layers=goal]
angS = mark_angle(R, S, Q) [color=orange, layers=goal]

claim concyclic(C, D, Q, S)
claim concyclic(P, S, Q, R)
