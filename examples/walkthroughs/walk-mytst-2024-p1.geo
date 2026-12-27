@version 2
@writeup "## Malaysian IMO TST 2024 P1\n\nLet $ABC$ be an acute triangle with orthocenter $H$, and let $BE$ and $CF$ be the altitudes of the triangle. Choose two points $P$ and $Q$ on rays $BH$ and $CH$ respectively, such that:\n\n- $PQ$ is parallel to $BC$;\n\n- The quadrilateral $APHQ$ is cyclic.\n\nSuppose the circumcircles of triangles $APF$ and $AQE$ meet again at $X\\neq A$. Prove that $AX$ is parallel to $BC$.\n"
@title "Malaysian IMO TST 2024 P1 · Find two points on a perpendicular bisector"
@layer base [visible=false]
@layer angles [visible=false]
@layer centres [visible=false]
@layer pairU [visible=false]
@layer pairV [visible=false]
@layer divider [visible=false]
@layer guide [visible=false]
@view read [layers=main,-base,-angles,-centres,-pairU,-pairV,-divider,-guide] [ask="Let U,V be the centres of (APF) and (AQE). Why is it enough to prove that UV is parallel to AH?"] [note="The line AX is the common chord, so it is perpendicular to UV. The orthocentre gives AH⊥BC. Thus it suffices to place U,V on a single line perpendicular to BC. We will find that line as a perpendicular bisector."]
@view base [layers=main,base,-angles,-centres,-pairU,-pairV,-divider,-guide] [ask="The circle (APHQ) has centre W. Which second circle through A and H already contains E and F? Where is its centre N?"] [note="The two right angles AEH and AFH give the circle of diameter AH. Its centre N is the midpoint of AH. Both W and N lie on the perpendicular bisector of AH. Thus WN∥BC. They are distinct, since otherwise P=E and Q=F and the two circles defining X would coincide."]
@view angle [layers=main,base,angles,-centres,-pairU,-pairV,-divider,-guide] [ask="Compare ∠PAH and ∠PQH. Since QP⊥AH and QH⊥AF, what does this say about AP and AF?"] [note="Use angles modulo 180°. Cyclicity gives ∠PAH=∠PQH. Rotating both lines of the second angle by 90° gives ∠HAF. Thus reflection in AH takes the line AP to AF. Similarly ∠QAH=∠QPH=∠HAE."]
@view first [layers=main,base,-angles,centres,pairU,-pairV,-divider,-guide] [ask="AP and AF are symmetric about AH. Why do the lines UW and UN inherit this symmetry of directions?"] [note="U and W are equidistant from A,P, hence UW⊥AP. Likewise UN⊥AF. Their directions therefore reflect in the direction of AH. The line through U parallel to AH reflects UW onto UN and preserves the perpendicular line WN."]
@view mirror [layers=main,base,-angles,centres,pairU,-pairV,divider,-guide] [ask="Reflect in the parallel to AH through U. This swaps UW and UN and preserves WN. Where does W go? What lengths are equal?"] [note="W goes to N, so UW=UN. Thus U lies on the perpendicular bisector of WN. If the two lines UW and UN were the same, AP and AF would be parallel through A, contradicting the defined triangle APF."]
@view second [layers=main,base,-angles,centres,-pairU,pairV,divider,-guide] [ask="Thus UW=UN. At V we have VW⊥AQ and VN⊥AE. How does ∠QAH=∠HAE put V on the same perpendicular bisector?"] [note="The reflection argument with Q and E gives VW=VN. So the distinct centres U,V lie on the perpendicular bisector of WN. It follows that UV⊥WN."]
@view check [layers=main,base,-angles,centres,-pairU,-pairV,-divider,guide] [ask="We obtained UV⊥WN. Which common chord is also perpendicular to UV, and how does WN locate its direction?"] [note="The common chord AX is perpendicular to UV, so AX∥WN. Since WN is perpendicular to AH, both WN and AX are parallel to BC. The argument uses the directions of the two lines through H and does not require a guess about the positions on the rays."]
# An altitude configuration with three circumcircles
# Source: https://artofproblemsolving.com/community/c6h3305259p30506316
# Day 1, April 13, 2024. Proposed by Ivan Chan Kai Chin.

A = (2.15, 7.72)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
E = foot(B, A, C) [label_angle=44, label_dist=7]
F = foot(C, A, B)
be = segment(B, E)
cf = segment(C, F)
rightE = mark_right(B, E, C)
rightF = mark_right(C, F, B)
R = foot(A, B, C) [hidden]
U_1 = harmonic_conjugate(A, H, R) [hidden]
g = parallel(U_1, line(B, C)) [hidden]
P = intersect(ray(B, H), g) [color=blue]
Q = intersect(ray(C, H), g) [color=blue]
ep = segment(E, P)
pq = segment(P, Q) [color=blue]
ω = circle(A, P, H) [color=blue, dash=dashed]
μ = circle(A, P, F) [color=teal]
ν = circle(A, Q, E) [color=purple]
X = intersect(μ, ν, other(A)) [color=purple]
ax = segment(A, X) [color=purple, width=2]

N = midpoint(A, H) [color=orange, layers=base]
W = center(ω) [color=blue, layers=base]
n = diameter_circle(A, H) [color=orange, layers=base]
wn = line(W, N) [color=orange, dash=dashed, layers=base]
claim on(E, n)
claim on(F, n)
claim parallel(WN, BC)

ap = segment(A, P) [color=teal, layers=angles]
ah = segment(A, H) [color=orange, layers=angles]
af = segment(A, F) [color=teal, layers=angles]
claim angle(P, A, H) = angle(H, A, F)

U = center(μ) [color=teal, layers=centres]
V = center(ν) [color=purple, layers=centres]

uw = segment(U, W) [color=teal, layers=pairU]
un = segment(U, N) [color=teal, layers=pairU]
claim UW = UN

vw = segment(V, W) [color=purple, layers=pairV]
vn = segment(V, N) [color=purple, layers=pairV]
claim VW = VN

midline = perp_bisector(W, N) [color=orange, layers=divider]

uv = line(U, V) [color=orange, layers=guide]
claim perpendicular(UV, WN)
claim parallel(AX, BC)
