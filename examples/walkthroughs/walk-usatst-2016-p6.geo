@version 2
@writeup "## USA TST 2016 P6\n\nLet $ABC$ be an acute scalene triangle and let $P$ be a point in its interior. Let $A_1$, $B_1, C_1$ be projections of $P$ onto triangle sides $BC, CA, AB$, respectively. Find the locus of points $P$ such that $AA_1, BB_1, CC_1$ are concurrent and $\\angle PAB+\\angle PBC + \\angle PCA = 90$.\n"
@title "USA TST 2016 P6 · Three centres from two angle triples"
@layer rays [visible=true]
@layer feet [visible=true]
@layer blue [visible=true]
@layer left [visible=true]
@layer right [visible=false]
@layer projections [visible=false]
@layer pair [visible=false]
@layer orth [visible=false]
@layer circ [visible=false]
@view step_1 [layers=main,rays,feet,blue,left,-right,-projections,-pair,-orth,-circ] [ask="Name the marked angles x₁,x₂,x₃ in order. Call the other parts at A,B,C y₁,y₂,y₃. What do the y angles add to?"] [note="The two triples together sum to 180°, so the y angles also add to 90°. All six are positive and acute. We will recover an unordered triple from three symmetric relations."]
@view step_2 [layers=main,rays,-feet,-blue,left,right,-projections,-pair,-orth,-circ] [ask="Apply trigonometric Ceva first to AP, BP, CP. What two products agree?"] [note="Since these three lines meet, ∏sin xᵢ = ∏sin yᵢ. The convention is x₁ = ∠PAB, x₂ = ∠PBC, x₃ = ∠PCA, with y₁ = ∠PAC and so on."]
@view step_3 [layers=main,rays,feet,-blue,left,right,projections,-pair,-orth,-circ] [ask="Now use Ceva for the feet. Write BA₁ as PB cos x₂. Which new products agree?"] [note="All feet are interior to the sides since the triangle is acute and P is interior. BA₁/CA₁ = PB cos x₂/(PC cos y₃). Multiplying cyclically cancels PA,PB,PC and gives ∏cos xᵢ = ∏cos yᵢ. This argument reverses by Ceva."]
@view step_4 [layers=main,rays,feet,blue,-left,-right,projections,-pair,-orth,-circ] [ask="Set tᵢ = tan xᵢ. Expand ∏(1 + i tᵢ) using the 90° sum. How many coefficients of a cubic can you recover?"] [note="Since 1 + i tan x = exp(ix)/cos x, the product is i/∏cos xᵢ. Thus ∑tᵢtⱼ over pairs is 1 and ∑tᵢ − ∏tᵢ is 1/∏cos xᵢ. Also ∏tᵢ = ∏sin xᵢ/∏cos xᵢ. All three elementary symmetric functions coincide for the two tangent triples. Their monic cubics and multisets of roots agree, so the angle triples are permutations."]
@view step_5 [layers=main,rays,-feet,-blue,left,right,-projections,pair,-orth,-circ] [ask="If each x matches its own y, P is the incentre. Why can a permutation swapping just two entries be discarded?"] [note="If x₁ = y₂ and x₂ = y₁, then A = x₁+y₁ = x₂+y₂ = B, contrary to scaleneness. Likewise for any other transposition. Only the identity and the two 3-cycles remain. The incentre gives equal triples and the required 90° sum."]
@view step_6 [layers=main,-rays,-feet,-blue,-left,-right,-projections,-pair,orth,-circ] [ask="Suppose y₁ = x₂, y₂ = x₃, y₃ = x₁. Which line through A has x₁ = 90° − B?"] [note="Here B = x₂+x₃, so AP must be the altitude through A, and cycling gives P = H, the orthocentre. Conversely the altitudes give precisely those complementary angles, summing to 90° and making the y triple a permutation."]
@view step_7 [layers=main,-rays,-feet,-blue,-left,-right,-projections,-pair,-orth,circ] [ask="The other cycle gives x₁ = 90° − C. Which centre completes the list, and why does each candidate actually work?"] [note="For the circumcentre O, ∠OAB = 90° − C by the central angle over AB, with the cyclic identities too. These angles sum to 90° and the y triple is again a permutation. All three centres I,H,O are interior by acuteness. Each gives equal cosine products, so the feet satisfy Ceva. The locus is exactly these three points."]
@view step_8 [layers=main,rays,-feet,-blue,-left,-right,-projections,-pair,orth,circ] [ask="Where was scaleneness used, and how would a triangle with two equal angles affect the argument?"] [note="Scaleneness excluded transpositions. With A = B, for example, a swap of the first two terms would be compatible with the vertex sums. It would need separate study. In this diagram P is the incentre, shown together with O and H."]

A = (-3.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = incenter(A, B, C) [label_angle=20, label_dist=11, layers=rays]
A_1 = foot(P, B, C) [layers=feet]
B_1 = foot(P, C, A) [layers=feet]
C_1 = foot(P, A, B) [layers=feet]
pa = segment(P, A_1) [color=gray, dash=dashed, layers=feet]
pb = segment(P, B_1) [color=gray, dash=dashed, layers=feet]
pc = segment(P, C_1) [color=gray, dash=dashed, layers=feet]
a = segment(A, A_1) [color=blue, layers=blue]
b = segment(B, B_1) [color=blue, layers=blue]
c = segment(C, C_1) [color=blue, layers=blue]
K = intersect(a, b) [label="", layers=blue]
ap = segment(A, P) [color=teal, layers=rays]
bp = segment(B, P) [color=teal, layers=rays]
cp = segment(C, P) [color=teal, layers=rays]
α = mark_angle(P, A, B) [color=teal, layers=left]
β = mark_angle(P, B, C) [color=teal, layers=left]
γ = mark_angle(P, C, A) [color=teal, layers=left]

right_PAC = mark_angle(P, A, C) [color=orange, layers=right]
right_PBA = mark_angle(P, B, A) [color=orange, layers=right]
right_PCB = mark_angle(P, C, B) [color=orange, layers=right]

sq_A = mark_right(P, A_1, B) [color=orange, layers=projections]
sq_B = mark_right(P, B_1, C) [color=orange, layers=projections]
sq_C = mark_right(P, C_1, A) [color=orange, layers=projections]

rad_PA_1 = segment(P, A_1) [color=orange, layers=pair]
rad_PB_1 = segment(P, B_1) [color=orange, layers=pair]
rad_PC_1 = segment(P, C_1) [color=orange, layers=pair]

H = orthocenter(A, B, C) [color=orange, layers=orth]
alt_AH = segment(A, H) [color=orange, layers=orth]
alt_BH = segment(B, H) [color=orange, layers=orth]
alt_CH = segment(C, H) [color=orange, layers=orth]

O = circumcenter(A, B, C) [color=purple, layers=circ]
rad_AO = segment(A, O) [color=purple, layers=circ]
rad_BO = segment(B, O) [color=purple, layers=circ]
rad_CO = segment(C, O) [color=purple, layers=circ]
