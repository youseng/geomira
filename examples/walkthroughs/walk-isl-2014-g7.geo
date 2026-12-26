@version 2
@writeup "## ISL 2014 G7\n\nLet $ABC$ be a triangle with circumcircle $\\Omega$ and incentre $I$. Let the line passing through $I$ and perpendicular to $CI$ intersect the segment $BC$ and the arc $BC$ (not containing $A$) of $\\Omega$ at points $U$ and $V$, respectively. Let the line passing through $U$ and parallel to $AI$ intersect $AV$ at $X$, and let the line passing through $V$ and parallel to $AI$ intersect $AB$ at $Y$. Let $W$ and $Z$ be the midpoints of $AX$ and $BC$, respectively.\n\nProve that if the points $I$, $X$, and $Y$ are collinear, then the points $I$, $W$, and $Z$ are also collinear.\n"
@title "ISL 2014 G7 · Find two hidden midpoints"
@layer nline [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer external [visible=false]
@layer mid [visible=false]
@layer aux [visible=false]
@layer end [visible=false]
@view read [layers=main,-nline,-left,-right,-external,-mid,-aux,-end] [ask="Leave A in its placed position. We know W and Z are midpoints. Can the three parallel lines supply another one near X?"] [note="Set α, β, γ equal to half the angles at A, B, C. Complete a transversal by N = XU ∩ AB. The three parallels AI, NU and YV cut AB, AV, XY and IV. We want to compare NX and XU."]
@view parallel [layers=main,nline,-left,-right,-external,-mid,-aux,-end] [ask="Use triangles with vertices Y and V. Which ratios on AI equal YN/YA and VU/VI?"] [note="From Y with rays through N,A and X,I, NX/AI = YN/YA. From V with rays through X,A and U,I, XU/AI = VU/VI. The three parallels give YN/YA = VU/VI. So X is the midpoint of NU. This is where I,X,Y collinear is essential."]
@view cyclic [layers=main,nline,left,-right,-external,-mid,-aux,-end] [ask="Since CI ⟂ IU, ∠IUC = α + β. Deduce ∠BIU = α. Why does the circle through B,U,I contain N?"] [note="At B use ∠IBU = β. The exterior angle at U gives ∠BIU = α, which equals ∠BNU by NU ∥ AI. Thus B,U,I,N are cyclic. BI bisects ∠UBN, so the chords IU and IN are equal."]
@view right [layers=main,nline,left,right,-external,-mid,-aux,-end] [ask="Now IN = IU and NX = XU. What right angle follows? What happens if we also use ∠BYV = ∠BIV?"] [note="The perpendicular bisector of NU is IX. Hence XY ⟂ AI, so ∠YIA = 90°. As ∠BYV = α = ∠BIV, points B,Y,I,V are cyclic too. It follows that ∠VBI = ∠VYI = 90°."]
@view bisector [layers=main,-nline,-left,right,external,-mid,-aux,-end] [ask="BV is the external bisector at B. Why does ∠VAC = ∠VCA? Put x = ∠BAV = ∠BCV. Relate x to α and γ."] [note="The external bisector meets Ω at the midpoint of the arc AC containing B, so VA = VC. Hence 2α − x = 2γ + x, giving α = γ + x. This is exactly the angle ∠VCI."]
@view centre [layers=main,-nline,-left,-right,external,mid,-aux,-end] [ask="Let S bisect VC. Why is SI = SC? Use ∠VCI = α to compare SI with BV. Which midpoint lies on SI?"] [note="VIC is right at I, so S is its circumcentre. Thus ∠VSI = 2α, supplementary to ∠BVC = 180° − 2α. Hence SI ∥ BV. In triangle VCB, the parallel through the midpoint S of VC passes through Z."]
@view last [layers=main,-nline,-left,-right,-external,mid,aux,-end] [ask="Take T = SI ∩ AX. Use SI = SC to express ∠TIA in terms of β and α. Which angle at A matches it?"] [note="∠CIS = ∠SCI = α. As ∠CIA = 90° + β, the ray opposite IS gives ∠TIA = 90° − β − α = γ. Also ∠TAI = α − x = γ. Thus TI = TA."]
@view finish [layers=main,-nline,-left,-right,-external,-mid,-aux,end] [ask="T lies on AX and TI = TA. In the right triangle AIX, why must T coincide with W? Reconstruct the two midpoint arguments."] [note="Because IX ⟂ AI, the midpoint of AX is equidistant from A, I and X. The line AX meets the perpendicular bisector of AI just once, so T = W. Thus W and Z both lie on IS. X was the first hidden midpoint and S made the last one visible."]
# Two parallels to an angle bisector

B = (-4, 0)
C = (4, 0)
# A is a numerical placement. Recheck after dragging.
# Guided lesson for isl-2014-g7
# Move A such that dist(I, line(X, Y)) = 0
A = (-2, 4.839050306103328)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
I = incenter(A, B, C) [label_dist=10]
m = perp(I, line(C, I)) [color=gray]
U = intersect(m, segment(B, C))
V = intersect(m, Ω, opposite_side(A, line(B, C)))
X = intersect(parallel(U, line(A, I)), line(A, V)) [label_angle=210, label_dist=8]
Y = intersect(parallel(V, line(A, I)), line(A, B))
W = midpoint(A, X) [label_angle=45, label_dist=9, layers=end]
Z = midpoint(B, C)
s_1 = segment(A, I) [color=gray]
s_2 = segment(C, I) [color=gray]
s_3 = segment(A, V) [color=gray]
s_4 = segment(A, Y) [color=gray]
s_5 = segment(U, X) [color=teal]
s_6 = segment(V, Y) [color=teal]
u = line(X, Y) [color=purple]

N = intersect(line(X, U), line(A, B)) [layers=nline]
nu = segment(N, U) [color=orange, layers=nline]
nx = mark_segment(N, X) [color=orange, layers=nline]
xu = mark_segment(X, U) [color=orange, layers=nline]

k = circumcircle(B, I, U) [color=purple, dash=dashed, layers=left]
inseg = segment(I, N) [color=purple, layers=left]
iu = segment(I, U) [color=purple, layers=left]

l = circumcircle(B, Y, V) [color=orange, dash=dashed, layers=right]
bi = segment(B, I) [color=orange, layers=right]
bv = segment(B, V) [color=purple, layers=right]

biv = mark_angle(V, B, I) [color=purple, layers=external]
vc = segment(V, C) [color=purple, layers=external]
va = segment(V, A) [color=purple, layers=external]
bv2 = segment(B, V) [color=blue, layers=external]

S = midpoint(V, C) [layers=mid]
sc = diameter_circle(V, C) [color=orange, layers=mid]
si = line(S, I) [color=orange, layers=mid]

T = intersect(line(A, X), si) [label_angle=45, label_dist=9, layers=aux]
ta = segment(T, A) [color=purple, layers=aux]
ti = segment(T, I) [color=purple, layers=aux]

iw = line(I, W) [color=orange, layers=end]
wi = segment(W, I) [color=purple, layers=end]
wa = segment(W, A) [color=purple, layers=end]
wx = segment(W, X) [color=purple, layers=end]
rightmark = mark_right(A, I, X) [color=purple, layers=end]

claim collinear(I, X, Y)
claim NX = XU
claim IN = IU
claim perpendicular(XI, AI)
claim on(N, k)
claim on(I, l)
claim parallel(BV, SI)
claim I, W, Z collinear
