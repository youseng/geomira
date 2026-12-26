@version 2
@writeup "## CMO 2021 P4\n\nAs shown in the figure, an acute triangle $ABC$ is inscribed in circle $\\omega$, with $AB>AC$. Point $M$ is the midpoint of the minor arc $\\widehat{BC}$ of $\\omega$, and $K$ is the point of $\\omega$ diametrically opposite $A$. The line through the center $O$ of $\\omega$ parallel to $AM$ meets segment $AB$ at $D$ and the extension of $CA$ beyond $A$ at $E$. Lines $BM$ and $CK$ meet at $P$, and lines $CM$ and $BK$ meet at $Q$.\n\nProve that $\\angle OEB+\\angle OPB=\\angle ODC+\\angle OQC$.\n"
@title "CMO 2021 P4 · Turn a four-angle equation into one signed calculation"
@layer angles [visible=false]
@layer trial [visible=true]
@layer frameCue [visible=false]
@layer heights [visible=false]
@layer normals [visible=false]
@layer raysOnly [visible=false]
@layer otherPair [visible=false]
@view group [layers=main,-angles,trial,-frameCue,-heights,-normals,-raysOnly,-otherPair] [ask="Rearrange the claim as two differences. Which pair is exchanged for the other when B and C trade roles?"] [note="Compare ∠OPB−∠ODC with ∠OQC−∠OEB. We will show that each equals 90°−∠BAC. A signed parameter for the asymmetry lets the second calculation follow from the first even though one intersection is outside the circle."]
@view frame [layers=main,-angles,-trial,frameCue,-heights,-normals,-raysOnly,-otherPair] [ask="Take O as origin, radius 1 and AM pointing right. Set α = ∠BAC/2 and θ = (∠ACB−∠ABC)/2. How do K and M look?"] [note="Write e(t) = (cos t,sin t), measuring angles in degrees. Put B above the horizontal axis. Since AK is a diameter and AM a horizontal chord, K = e(θ), M = e(−θ), A = −K. The arc midpoint gives B = e(2α−θ), C = e(−2α−θ). The inscribed angles verify θ. We have |θ| < α < 45°."]
@view abscissa [layers=main,-angles,-trial,frameCue,heights,-normals,-raysOnly,-otherPair] [ask="Put ζ = α−θ and δ = α+θ. Since AB has inclination α, what is the coordinate of D on the horizontal axis?"] [note="Its abscissa is −cos θ + sin θ cot α = −sin ζ/sin α. Put d = sin ζ/sin α. Then vector DC is e(−2α−θ) + d e(0). The clockwise angle ψ from DO to DC is ∠ODC."]
@view chords [layers=main,-angles,-trial,-frameCue,-heights,normals,-raysOnly,-otherPair] [ask="What are the two normal directions to BM and CK? Calculate the dot products of p = OP with both unit normals."] [note="Take the means of the endpoint arguments. The normals are e(ζ) and e(−α). Since P lies on BM and CK we get p·e(ζ) = cos α and p·e(−α) = cos δ. Their directions differ by α+ζ strictly between 0° and 180°, so this pair of projections determines p."]
@view predict [layers=main,-angles,trial,frameCue,-heights,-normals,-raysOnly,-otherPair] [ask="Reflect vector DC in the horizontal axis and turn it clockwise by δ. Why try this particular vector?"] [note="The result is w = e(α) + d e(−δ), with direction ψ−δ. The line BM makes angle 90°+ζ with the horizontal. If p is a positive multiple of w, the angle at P will differ from ψ by 90°−δ−ζ, precisely what we want."]
@view check [layers=main,-angles,-trial,-frameCue,heights,normals,-raysOnly,-otherPair] [ask="Check that sin(α+ζ)p = sin α e(α) + sin ζ e(−δ). Which two scalar identities suffice?"] [note="Dot the right side with the two normals. The results are sin α cos θ + sin ζ cos 2α = sin(α+ζ) cos α and sin α cos 2α + sin ζ cos θ = sin(α+ζ) cos δ. Both follow by turning each product into a sum of sines. Thus p is a positive multiple of w."]
@view rays [layers=main,-angles,-trial,-frameCue,-heights,-normals,raysOnly,-otherPair] [ask="Line directions alone can give supplementary angles. Why does ray PB have direction 90°+ζ even after changing the sign of θ?"] [note="Write p = B−t e(90°+ζ). Project onto e(−α) to get t = [cos δ−cos(3α−θ)]/sin(α+ζ) = 2 sin(2α) sin ζ/sin(α+ζ) > 0. This fixes the ray direction without assuming whether P lies inside the circle."]
@view difference [layers=main,-angles,trial,-frameCue,-heights,-normals,raysOnly,-otherPair] [ask="If φ is the argument of p, we have −δ < φ < α. Which ordinary angle is ∠OPB?"] [note="Vector w lies between its two summands, so φ = ψ−δ in that interval. The angle from PB to PO is 90°+φ−ζ. It lies between 90°−2α and 90°+θ, hence between 0° and 180°. We obtain ∠OPB−∠ODC = 90°−2α."]
@view exchange [layers=main,-angles,-trial,-frameCue,-heights,-normals,-raysOnly,otherPair] [ask="Reflect the diagram in the horizontal axis and interchange B with C. What changes in the parameter calculation?"] [note="The result replaces θ by −θ, D by E and P by Q. The calculation used |θ| < α, so ∠OQC−∠OEB = 90°−2α as well. Equating the two differences and rearranging proves the claim."]
# An arc midpoint, a diameter and a parallel through the center
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=67
# 36th CMO, held in 2020. English translation from Chinese.

A = (2.6, 4.4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
O = circumcenter(A, B, C)
M = intersect(ω, perp_bisector(B, C), opposite_side(A, line(B, C))) [color=blue]
K = reflect(A, O) [color=blue]
ak = segment(A, K) [color=blue]
am = segment(A, M)
g = parallel(O, line(A, M)) [hidden]
D = intersect(g, line(A, B))
E = intersect(g, line(C, A))
ae = segment(A, E) [color=gray, dash=dashed]
oe = segment(O, E) [color=teal, width=2]
P = intersect(line(B, M), line(C, K))
Q = intersect(line(C, M), line(B, K))
bm = segment(B, M)
ck = segment(C, K)
bq = segment(B, Q)
cq = segment(C, Q)
op = segment(O, P) [color=purple, layers=angles]
eb = segment(E, B) [color=purple, layers=angles]
oq = segment(O, Q) [color=teal, layers=angles]
dc = segment(D, C) [color=teal, layers=angles]

op1 = segment(O, P) [color=purple, width=2, layers=trial]
dc1 = segment(D, C) [color=purple, width=2, layers=trial]

om = segment(O, M) [color=orange, layers=frameCue]
ok = segment(O, K) [color=teal, layers=frameCue]
ox = line(O, E) [color=orange, dash=dashed, layers=frameCue]

H = foot(A, O, D) [color=blue, layers=heights]
ha = segment(H, A) [color=blue, layers=heights]
hd = segment(H, D) [color=blue, width=2, layers=heights]

n1 = segment(O, midpoint(B, M)) [color=orange, width=2, layers=normals]
n2 = segment(O, midpoint(C, K)) [color=teal, width=2, layers=normals]
op2 = segment(O, P) [color=purple, width=2, layers=normals]

pb = segment(P, B) [color=orange, width=3, layers=raysOnly]
po = segment(P, O) [color=teal, width=2, layers=raysOnly]

oq2 = segment(O, Q) [color=orange, width=2, layers=otherPair]
be2 = segment(B, E) [color=orange, width=2, layers=otherPair]
qc2 = segment(Q, C) [color=purple, width=2, layers=otherPair]

claim parallel(DE, AM)
claim BM = MC
