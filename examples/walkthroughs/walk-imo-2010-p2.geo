@version 2
@writeup "## IMO 2010 P2\n\nLet $I$ be the incentre of triangle $ABC$ and let $\\Gamma$ be its circumcircle. Let the line $AI$ intersect $\\Gamma$ again at $D$. Let $E$ be a point on the arc $\\widehat{BDC}$ and $F$ a point on the side $BC$ such that\n\n$$\n\\angle BAF = \\angle CAE < \\frac{1}{2}\\angle BAC.\n$$\n\nFinally, let $G$ be the midpoint of the segment $IF$. Prove that the lines $DG$ and $EI$ intersect on $\\Gamma$.\n"
@title "IMO 2010 P2 · Make a midpoint with Menelaus"
@layer line [visible=false]
@layer arcs [visible=false]
@layer little [visible=false]
@layer helper [visible=false]
@layer equal [visible=false]
@view read [layers=main,-line,-arcs,-little,-helper,-equal] [ask="Name the other meeting of EI with Γ as X. Which single fact about where DX crosses IF would settle the problem?"] [note="We want DX to bisect IF. Set T = AF ∩ DX and L = AI ∩ BC. In triangle AIF the transversal DTX already meets AI beyond I. Menelaus gives a useful target on AF."]
@view ratio [layers=main,line,-arcs,-little,-helper,-equal] [ask="By Menelaus the midpoint condition is TF/AT = ID/AD. What parallel through I could turn the left side into IL/AI?"] [note="IT ∥ BC would make AT/AF = AI/AL and hence TF/AT = IL/AI. Seek this parallel using the equal-angle hypothesis. Extend AF back to the circle at K, distinct from A."]
@view arcs [layers=main,line,arcs,-little,-helper,-equal] [ask="Equal angles at A give equal arcs BK and CE, so KE ∥ BC. How could a second circle turn KE into IT?"] [note="First check that DX and AK meet. EX crosses AD at I, so X lies on arc DA through B. Since KE ∥ BC and I lies on its A side, X lies on arc KA away from D. Thus DX crosses AK. Use the chord ED on Γ. The symmetry at A gives ∠IAT = ∠DAK = ∠EAD = ∠EXD = ∠IXT as directed line angles. Hence I,A,X,T are cyclic."]
@view parallel [layers=main,line,arcs,little,-helper,-equal] [ask="Transfer ∠ITA first to X, then to K. Why does this give the parallel through I that we wanted?"] [note="∠ITA = ∠IXA = ∠EXA = ∠EKA. As TA is KA, IT ∥ KE ∥ BC. Since I lies between A and L, T lies between A and F. Thus TF/AT = IL/AI. It remains to evaluate this last ratio using the incenter."]
@view incircle [layers=main,line,-arcs,-little,helper,-equal] [ask="Apply the angle-bisector theorem to ACL. What does it give for IL/AI? Which triangles connect this with D?"] [note="CI bisects ∠ACL, so IL/AI = CL/CA. Now ∠DCL = ∠DCB = ∠DAB = ∠DAC, while ∠CDL = ∠CDA. Thus DCL ∼ DAC, giving CL/CA = DC/DA."]
@view midpoint [layers=main,line,-arcs,-little,helper,equal] [ask="At the midpoint D of arc BC we have DC = DI. Put the ratios together. What does Menelaus now guarantee?"] [note="DC = DI follows from ∠DCI = ∠DIC = (A + C)/2. Hence TF/AT = IL/AI = CL/CA = DI/DA. The transversal through D and T cuts IF in the ratio 1, at G. So X lies on DG and EI as required."]
@view finish [layers=main,line,-arcs,-little,-helper,equal] [ask="Which part of the proof would you reuse in a new problem asking for a midpoint on a secant?"] [note="Introduce the second intersection first, then use the midpoint as a target ratio instead of an assumption. The extra circle supplied a parallel to the base. The incenter supplied the numerical value of the ratio."]
# Equal angles at A and the midpoint of IF

A = (-1.6, 5.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
D = intersect(line(A, I), Γ, other(A))
F = on(segment(B, C), 1/5)
E = intersect(line(A, reflect(F, line(A, I))), Γ, other(A))
s_1 = segment(A, D) [color=gray]
s_2 = segment(A, F) [color=gray]
s_3 = segment(A, E) [color=gray]
s_4 = segment(I, F) [color=gray]
G = midpoint(I, F)
l = line(D, G) [color=teal, layers=equal]
n = line(E, I) [color=purple]

X = intersect(n, Γ, other(E)) [color=orange, layers=line]
L = intersect(line(A, I), line(B, C)) [layers=line]
dx = line(D, X) [color=orange, layers=line]
T = intersect(dx, line(A, F)) [layers=line]

K = intersect(line(A, F), Γ, other(A)) [layers=arcs]
ke = segment(K, E) [color=purple, layers=arcs]
ak = segment(A, K) [color=gray, layers=arcs]

aux = circumcircle(A, X, I) [color=orange, dash=dashed, layers=little]
it = segment(I, T) [color=purple, layers=little]

ci = segment(C, I) [color=teal, layers=helper]
dc = segment(D, C) [color=purple, layers=helper]
cl = segment(C, L) [color=orange, layers=helper]

ig = mark_segment(I, G) [color=teal, layers=equal]
fg = mark_segment(F, G) [color=teal, layers=equal]
id = segment(I, D) [color=purple, layers=equal]

claim parallel(KE, BC)
claim on(T, aux)
claim parallel(IT, BC)
claim DC = DI
claim collinear(D, G, X)
claim on(intersect(DG, EI), Γ)
