@version 2
@writeup "## ISL 2007 G7\n\nGiven an acute triangle $ABC$ with angles $\\alpha$, $\\beta$ and $\\gamma$ at vertices $A$, $B$ and $C$, respectively, such that $\\beta>\\gamma$. Point $I$ is the incenter, and $R$ is the circumradius. Point $D$ is the foot of the altitude from vertex $A$. Point $K$ lies on line $AD$ such that $AK=2R$, and $D$ separates $A$ and $K$. Finally, lines $DI$ and $KI$ meet sides $AC$ and $BC$ at $E$ and $F$, respectively.\n\nProve that if $IE=IF$ then $\\beta\\le3\\gamma$.\n"
@title "ISL 2007 G7 · Converting a diameter length into an angle bound"
@layer maincase [visible=true]
@layer same [visible=false]
@layer incentre [visible=false]
@layer flipped [visible=false]
@layer similar [visible=false]
@layer contacts [visible=false]
@layer shape [visible=false]
@view target [layers=main,maincase,-same,-incentre,-flipped,-similar,-contacts,-shape] [ask="Why does the angle between AI and the altitude satisfy δ = ∠IAD = (β − γ)/2? What does the target become?"] [note="∠BAD = 90° − β, so δ = α/2 − (90° − β) = (β − γ)/2 > 0. The target becomes δ ≤ γ. The equal distances from I suggest comparing γ with the angle between the lines IE and IF. We first want ∠KID = δ."]
@view mirror [layers=main,maincase,-same,incentre,-flipped,-similar,-contacts,-shape] [ask="We need δ ≤ γ. Put h = AD, with inradius r. Reflect D in the foot T of I on AD to D′. What would make AKI and AID′ similar?"] [note="The incircle sits between BC and the parallel through A, so h > 2r. We have DT = r, giving AD′ = h − 2r. With the angle at A common, it suffices to have AI² = AK · AD′ = 2R(h − 2r)."]
@view identity [layers=main,maincase,-same,incentre,flipped,-similar,-contacts,-shape] [ask="We need AI² = 2R(h − 2r). For sides a,b,c and semiperimeter s, how do AI² = bc(s − a)/s and bc = 2Rh help?"] [note="For the first identity use AI = r/sin(α/2), r² = (s − a)(s − b)(s − c)/s from Heron, and sin²(α/2) = (s − b)(s − c)/(bc) by the cosine rule. Also area = ah/2 = abc/(4R) = rs. Thus bc = 2Rh and abc/s = 4Rr. Subtracting gives AI² = 2R(h − 2r)."]
@view similar [layers=main,maincase,-same,-incentre,flipped,similar,-contacts,-shape] [ask="AI² = AK · AD′ gives ∠AIK = ∠AD′I. Since ID′ = ID, why is ∠AIK supplementary to ∠IDA?"] [note="The angles AD′I and DD′I are supplementary. In the isosceles triangle IDD′ we have ∠DD′I = ∠IDD′ = ∠IDA. Therefore ∠AIK = 180° − ∠IDA."]
@view subtract [layers=main,maincase,-same,-incentre,flipped,similar,-contacts,shape] [ask="From ∠AIK = 180° − ∠IDA subtract ∠AID to get ∠KID = δ. In CFIE, what are the angles at I and C?"] [note="The incentre is on the C side of AD. Its foot U on BC lies between D and C, and KI crosses DU at F. Since E lies beyond I on DI, CFIE is convex. Its angles at I and C are 180° − δ and γ. Thus we need the angles at F and E to sum to at most 180°."]
@view compare [layers=main,maincase,-same,-incentre,-flipped,-similar,contacts,-shape] [ask="∠FIE = 180° − δ, ∠FCE = γ. Drop IU ⟂ BC and IV ⟂ AC. How does IE = IF link ∠IFC and ∠IEC?"] [note="IU = IV = r and the hypotenuses agree, so the triangles are congruent. F lies between D and U, making ∠IFC = ∠IFU acute. The angle ∠IEC equals this acute angle or its supplement, depending on which side of E contains V."]
@view sum [layers=main,maincase,-same,-incentre,-flipped,-similar,-contacts,shape] [ask="By congruence ∠IFC and ∠IEC are equal and acute, or supplementary. What does their sum tell us about γ and δ?"] [note="We have γ + 180° − δ ≥ 180°, giving γ ≥ δ = (β − γ)/2 and hence β ≤ 3γ. Equality occurs when the two compared angles are supplementary, equivalently when C, F, I, E are cyclic."]
@view equality [layers=main,-maincase,same,-incentre,-flipped,-similar,-contacts,-shape] [ask="So β ≤ 3γ. Try β = 75°, γ = 25°. Why do C, F, I, E now lie on a circle, and why is IE = IF?"] [note="Here α = 80° and δ = γ = 25°. We found ∠FIE = 180° − δ independently of IE = IF. It now supplements ∠FCE, putting all four points on one circle. As CI bisects ∠FCE, the chords IF and IE subtend equal angles at C and have equal length. Thus the bound is attained."]
# A diameter length on the altitude through A

B = (-4, 0)
C = (4, 0)
# Use α = 68° and sin((β − γ)/2) = tan(28°) sin(34°) for this example.
m = tan(28)*sin(34)
p = 1/2 - m*sqrt(1-m*m)/sin(68)
q = (sin(56)*sin(56) - m*m)/sin(68)
A = translate(divide(B, C, p), B, rotate(divide(B, C, q), B, 90)) [layers=maincase]
abc = polygon(A, B, C) [layers=maincase]
I = incenter(A, B, C) [layers=maincase]
w = circumcircle(A, B, C) [hidden]
R = radius(w)
D = foot(A, B, C) [layers=maincase]
K = intersect(ray(A, D), circle(A, 2*R), far_from(A)) [layers=maincase]
E = intersect(line(D, I), segment(A, C)) [layers=maincase]
F = intersect(line(K, I), segment(B, C)) [layers=maincase]
s_1 = segment(A, K) [color=gray, layers=maincase]
s_2 = segment(D, E) [color=gray, layers=maincase]
s_3 = segment(K, I) [color=gray, layers=maincase]
s_4 = segment(I, E) [color=teal, layers=maincase]
s_5 = segment(I, F) [color=teal, layers=maincase]

A_2 = intersect(rotate(line(B, C), B, 75), rotate(line(C, B), C, -25)) [label="A", layers=same]
I_2 = incenter(A_2, B, C) [label="I", layers=same]
D_2 = foot(A_2, B, C) [label="D", layers=same]
K_2 = intersect(ray(A_2, D_2), circle(A_2, 2*radius(circumcircle(A_2, B, C))), far_from(A_2)) [label="K", layers=same]
E_2 = intersect(line(D_2, I_2), segment(A_2, C)) [label="E", layers=same]
F_2 = intersect(line(K_2, I_2), segment(B, C)) [label="F", layers=same]
caseABC = polygon(A_2, B, C) [layers=same]
caseAK = segment(A_2, K_2) [color=gray, layers=same]
caseDE = segment(D_2, E_2) [color=teal, layers=same]
caseKI = segment(K_2, I_2) [color=teal, layers=same]
caseCI = segment(C, I_2) [color=orange, layers=same]
caseCircle = circumcircle(C, F_2, I_2) [color=orange, layers=same]

g = incircle(A, B, C) [color=orange, layers=incentre]
T = foot(I, A, D) [label_dist=10, layers=incentre]
it = segment(I, T) [color=orange, layers=incentre]
ai = segment(A, I) [color=purple, layers=incentre]
tt = mark_right(A, T, I) [layers=incentre]

D_1 = reflect(D, foot(I, A, D)) [label="D′", label_angle=150, label_dist=17, layers=flipped]
di = segment(D_1, I) [color=orange, layers=flipped]
dm = mark_segment(D_1, I) [layers=flipped]
im = mark_segment(D, I) [layers=flipped]

aki = polygon(A, K, I) [color=orange, layers=similar]
aid = polygon(A, I, D_1) [color=teal, layers=similar]

U = foot(I, B, C) [layers=contacts]
V = foot(I, A, C) [layers=contacts]
iu = segment(I, U) [color=orange, layers=contacts]
iv = segment(I, V) [color=orange, layers=contacts]
ru = mark_right(I, U, F) [layers=contacts]
rv = mark_right(I, V, E) [layers=contacts]

cfie = polygon(C, F, I, E) [color=orange, layers=shape]
ia = segment(I, A) [color=teal, layers=shape]
