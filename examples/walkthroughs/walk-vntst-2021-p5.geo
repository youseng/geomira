@version 2
@writeup "## Vietnam TST 2021 P5\n\nGiven a fixed circle $(O)$ and two fixed points $B, C$ on that circle, let $A$ be a moving point on $(O)$ such that $\\triangle ABC$ is acute and scalene. Let $I$ be the midpoint of $BC$ and let $AD, BE, CF$ be the three heights of $\\triangle ABC$. In two rays $\\overrightarrow{FA}, \\overrightarrow{EA}$, we pick respectively $M,N$ such that $FM = CE, EN = BF$. Let $L$ be the intersection of $MN$ and $EF$, and let $G \\neq L$ be the second intersection of $(LEN)$ and $(LFM)$.\n\na) Show that the circle $(MNG)$ always goes through a fixed point.\n\nb) Let $AD$ intersects $(O)$ at $K \\neq A$. In the tangent line through $D$ of $(DKI)$, we pick $P,Q$ such that $GP \\parallel AB, GQ \\parallel AC$. Let $T$ be the center of $(GPQ)$. Show that $GT$ always goes through a fixed point.\n"
@title "Vietnam TST 2021 P5 · From a Miquel point to a fixed symmedian"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer first [visible=false]
@layer arc [visible=false]
@layer ratios [visible=false]
@layer heights [visible=false]
@layer fixed [visible=false]
@layer tangent [visible=false]
@layer goal [visible=false]
@view read [layers=main,part_a,-part_b,-first,-arc,-ratios,-heights,-fixed,-tangent,-goal] [ask="The four lines AB, AC, MN and EF form a complete quadrilateral. Which other two circles must contain G?"] [note="By the Miquel theorem for four lines, G lies on (AMN) and (AEF). For instance ∠MGN=∠MGL+∠LGN=∠MFL+∠LEN=∠MAN modulo 180°. Interchanging the roles of EF and MN gives the other circle."]
@view arcs [layers=main,part_a,-part_b,first,-arc,-ratios,-heights,-fixed,-tangent,-goal] [ask="As BM=BF+FM=CE+EN=CN, why might the external angle bisector at A identify a common point of (AMN) and (ABC)?"] [note="Take A as origin and write B=c(u,v), C=b(u,−v), u²+v²=1. Then M=m(u,v), N=n(u,−v) with signed m=c−BM and n=b−CN, so m−n=c−b. The equation of (AMN) is x²+y²=(m+n)x/(2u)+(m−n)y/(2v)."]
@view fixed [layers=main,part_a,-part_b,first,arc,-ratios,-heights,-fixed,-tangent,-goal] [ask="Both circles meet the y-axis at A and S=(0,(c−b)/(2v)). Why is S fixed as A moves?"] [note="The y-axis is the external bisector, so S is the midpoint of the arc BC containing A. That is always the major arc because A is acute. Hence S depends only on the fixed data."]
@view similar [layers=main,part_a,-part_b,first,-arc,ratios,-heights,-fixed,-tangent,-goal] [ask="Return to the defining circles. Why are triangles GEN and GFM directly similar? What is GE/GF?"] [note="The directed angles GEN and GFM equal GLN and GLM. These agree as L,M,N are collinear. Likewise GNE and GMF equal GLE and GLF. Thus GE/GF=EN/FM=BF/CE."]
@view symmedian [layers=main,part_a,-part_b,first,-arc,-ratios,heights,-fixed,-tangent,-goal] [ask="Let H be the orthocentre. Why does GE/GF=BF/CE=HB/HC make HG a symmedian of triangle HBC?"] [note="BHF∼CHE gives BF/CE=HB/HC. Also E,F,G,H lie on the diameter circle AH, so |sin BHG/sin GHC|=GE/GF=HB/HC. This is the internal symmedian ratio. To check the sign, take H as complex origin. EN and FM turn HE and HF by opposite right angles. Direct similarity gives (e−g)/(f−g)=−ke/f for k>0. Thus Im(g/e)=−k Im(g/f), so the line HG crosses between the rays HB and HC."]
@view line [layers=main,-part_a,part_b,-first,-arc,-ratios,-heights,fixed,-tangent,-goal] [ask="The H-symmedian meets the tangents at B,C of (HBC) in Z. Why is Z fixed?"] [note="The usual symmedian lemma follows by the sine rule in HBZ,HCZ with BZ=CZ and the tangent-chord theorem. The circle (HBC) is the reflection of (O) in BC, since the reflection of H across BC is K. The latter fact follows by ∠BHC=180°−∠BAC. Thus Z is fixed."]
@view normal [layers=main,-part_a,part_b,-first,-arc,-ratios,-heights,-fixed,tangent,-goal] [ask="The circle (DKI) has diameter IK. Why is PQ perpendicular to IH? What direction does this give for GT?"] [note="D is the midpoint of HK. The radius from the midpoint of IK to D is half the vector IH. Hence the tangent PQ is perpendicular to IH. The tangent of (GPQ) at G has direction dir GP+dir GQ−dir PQ modulo 180° by the tangent-chord theorem. Turn by 90° to get dir GT=dir AB+dir AC−dir IH."]
@view check [layers=main,-part_a,part_b,-first,-arc,-ratios,-heights,fixed,-tangent,goal] [ask="Why is dir AB+dir AC−dir IH also the direction of HG? Which fixed point solves part b?"] [note="HB⊥AC and HC⊥AB, hence the sum of directions of HB and HC agrees with that of AB and AC modulo 180°. The symmedian HG reflects the median HI across the angle bisector at H. Thus GT follows HG and passes through Z."]
# Moving vertices, crossed lengths and a tangent
# Source: https://artofproblemsolving.com/community/c6h2512747p21276817

# In Layers, switch between part_a and part_b for the two figures.

B = (-4, 0)
C = (4, 0)
O = on(perp_bisector(B, C), 21/32)
w = circle(O, B) [color=gray]
A = on(w, 102)
abc = polygon(A, B, C)
I = midpoint(B, C) [label_angle=330, label_dist=7]

D = foot(A, line(B, C)) [label_angle=240, label_dist=20]
E = foot(B, line(C, A))
F = foot(C, line(A, B)) [label_angle=165, label_dist=14]
ad = segment(A, D) [color=gray]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]

M = intersect(ray(F, A), circle(F, dist(C, E)), near(A))
N = intersect(ray(E, A), circle(E, dist(B, F)), near(A)) [label_angle=240, label_dist=7]
L = intersect(line(M, N), line(E, F)) [layers=part_a]
ml = segment(M, L) [layers=part_a]
fl = segment(F, L) [layers=part_a]
u = circumcircle(L, E, N) [color=blue, layers=part_a]
v = circumcircle(L, F, M) [color=teal, layers=part_a]
G = intersect(u, v, other(L)) [label_angle=75, label_dist=9]

K = intersect(line(A, D), w, other(A)) [layers=part_b]
dk = segment(D, K) [color=gray, layers=part_b]
z = circumcircle(D, K, I) [color=blue, layers=part_b]
l = tangent(D, z) [color=blue, layers=part_b]
P = intersect(l, parallel(G, line(A, B))) [layers=part_b]
Q = intersect(l, parallel(G, line(A, C))) [layers=part_b]
gp = segment(G, P) [color=teal, layers=part_b]
gq = segment(G, Q) [color=teal, layers=part_b]
T = circumcenter(G, P, Q) [label_angle=180, label_dist=7, layers=part_b]
t = circle(T, G) [color=teal, layers=part_b]
gt = line(G, T) [color=purple, layers=goal]

s = circumcircle(M, N, G) [color=purple, layers=first]
p = circumcircle(A, E, F) [color=orange, layers=first]
claim on(A, s)
claim on(G, p)

S = intersect(w, s, other(A)) [color=orange, layers=arc]
as1 = line(A, S) [color=orange, layers=arc]
claim SB = SC

gen = polygon(G, E, N) [color=blue, layers=ratios]
gfm = polygon(G, F, M) [color=teal, layers=ratios]

H = orthocenter(A, B, C) [color=orange, layers=heights]
hg = line(H, G) [color=orange, layers=heights]
claim on(H, p)

H1 = orthocenter(A, B, C) [label="H", color=orange, layers=fixed]
z1 = circumcircle(B, C, H1) [color=orange, layers=fixed]
Z = intersect(tangent(B, z1), tangent(C, z1)) [color=teal, layers=fixed]
zb = segment(Z, B) [color=teal, layers=fixed]
zc = segment(Z, C) [color=teal, layers=fixed]
hz = line(H1, Z) [color=orange, layers=fixed]
claim on(G, hz)
claim ZB = ZC

H2 = reflect(K, line(B, C)) [label="H", color=orange, layers=tangent]
hi = segment(H2, I) [color=orange, layers=tangent]
ik = segment(I, K) [color=blue, layers=tangent]
claim perpendicular(hi, l)

claim on(Z, gt)
