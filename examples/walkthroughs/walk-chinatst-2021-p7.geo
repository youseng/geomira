@version 2
@writeup "## China TST 2021 P7\n\nAs shown, quadrilateral $ABCD$ is inscribed in circle $\\Gamma$ and $AB+BC=AD+DC$. Let $E$ be the midpoint of arc $BCD$ and $F$ the point diametrically opposite $A$ ($F$ does not coincide with $C$). Let $I$ be the incenter of $\\triangle ABC$, $J$ the excenter of $\\triangle ABC$ lying inside $\\angle BAC$, and $K$ the incenter of $\\triangle BCD$. Point $P$ is such that $\\triangle BIC$ and $\\triangle KPJ$ are directly similar (vertices correspond in the indicated order). Prove that the intersection of lines $EK$ and $PF$ lies on circle $\\Gamma$.\n"
@title "China TST 2021 P7 · Discovering a second direct similarity"
@layer target [visible=false]
@layer sides [visible=false]
@layer midpoints [visible=false]
@layer other [visible=false]
@layer given [visible=false]
@layer answer [visible=false]
@view step_1 [layers=main,-target,-sides,-midpoints,-other,-given,-answer] [ask="Write T = EK ∩ PF. What relation between triangles ECK and FCP would place T on the circumcircle?"] [note="It would suffice to have a direct similarity fixing C and sending E to F and K to P. Then (EK,FP) = (EC,FC) modulo 180°, which is the same-chord test at T and C for the chord EF. We will show (P−F)/(C−F) = (K−E)/(C−E) in complex coordinates."]
@view step_2 [layers=main,target,-sides,-midpoints,-other,-given,-answer] [ask="Normalize E = 1 on the unit circle. Take B=b², D=1/b², C=c², A=a² with b,c,a of arguments −β,γ,θ. What ranges fit the order?"] [note="Use counterclockwise order B,C,D,A. The symmetric arc through E gives 0 < β < 90°, −β < γ < β and β < θ < 180°−β. Hence F = −a². The side equality compares 2sin(θ+β)+2sin(γ+β) with 2sin(θ−β)+2sin(β−γ)."]
@view step_3 [layers=main,-target,sides,-midpoints,-other,-given,-answer] [ask="The equality reduces to cos θ sin β + sin γ cos β = 0. What polynomial relation follows using the unit complex numbers?"] [note="Write the equality as (a+1/a)(1−b²)+(c−1/c)(1+b²) = 0. Thus W = c(1−b²)(a²+1)+a(c²−1)(1+b²) vanishes. Also C ≠ E, since γ = 0 would give θ = 90° and F = C. The same argument in reverse shows F ≠ E."]
@view step_4 [layers=main,-target,-sides,midpoints,-other,-given,-answer] [ask="Let M = bc be the midpoint of arc BC away from A. Why are I = bc+a(c−b) and J = bc−a(c−b)?"] [note="By the arc midpoint lemma M lies between I,J and MI = MJ = MB. Indeed at B the angles IBM and BIM both equal (A+B)/2 in triangle ABC, and the external bisector at B gives the second equal distance to J. The vector a(c−b) has length |c−b| = MB and points along MA, as follows by subtracting the unit exponentials using the angle ranges. Thus it gives MI."]
@view step_5 [layers=main,-target,-sides,midpoints,other,-given,-answer] [ask="Use the other arc midpoint G = −1 for triangle BCD. How does K simplify? What is J−K?"] [note="G is the midpoint of arc BD away from C. Hence GK = GB = 2 cos β and the ray GC has unit direction c. Thus K = −1+(b+1/b)c. Subtracting from J yields J−K = (b−c)(a+1/b). This product will combine with the given similarity."]
@view step_6 [layers=main,-target,-sides,-midpoints,other,given,-answer] [ask="From the given similarity, (P−K)/(J−K) = (I−B)/(C−B). Why does the expression on the right reduce to (a+b)/(b+c)?"] [note="I−B = (a+b)(c−b) and C−B = (b+c)(c−b). Thus P = K+(b−c)(a+b)(a+1/b)/(b+c). This also shows the algebra is using the indicated orientation, as no conjugation enters the ratio."]
@view step_7 [layers=main,target,-sides,-midpoints,-other,given,-answer] [ask="Test the desired similarity by expanding Z = (P−F)(C−E)−(K−E)(C−F). Can you identify the side relation W?"] [note="Substitute C = c², E = 1, F = −a². We have Z = (K+a²)(c²−1)−(K−1)(c²+a²)+(c²−1)(b−c)(a+b)(a+1/b)/(b+c). Collecting terms gives b(b+c)Z = (b−c)[c(1−b²)(a²+1)+a(c²−1)(1+b²)] = (b−c)W = 0."]
@view step_8 [layers=main,target,-sides,-midpoints,-other,-given,answer] [ask="Where did we need F ≠ C? Why does the second similarity now determine a point on Γ?"] [note="We can divide by both C−E and C−F. Since K is interior, K ≠ E and the new equality also gives P ≠ F. The angle from EK to FP equals that from EC to FC, which is nonzero modulo 180° as E,C,F are distinct on Γ. Thus the lines meet. If they meet at either endpoint E or F we are done. Otherwise ∠ETF = ∠ECF modulo 180° puts T on Γ."]
# Directly similar triangles in a cyclic quadrilateral with equal sums of sides
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=77
# Test 2, Day 1, Problem 1. English translation from Chinese.

O = (0, 0) [hidden]
Γ = circle(O, 5) [color=blue]
U = on(Γ, 0) [hidden]
V = reflect(U, O) [hidden]
name = text(V, "Γ") [color=blue, label_angle=180, label_dist=16]
A = on(Γ, 278)
B = on(Γ, 347)
C = reflect(A, line(O, U))
r = dist(B, V) * dist(U, A) / dist(V, A)
D = intersect(Γ, circle(U, r), same_side(A, line(O, U)))
p = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
E = intersect(Γ, perp_bisector(B, D), same_side(C, line(B, D)))
F = reflect(A, O)
af = segment(A, F) [dash=dashed, color=gray]
I = incenter(A, B, C) [color=teal]
J = excenter(A, B, C) [color=teal]
K = incenter(B, C, D) [color=teal]
P = spiral(I, B, C, K, J) [color=teal]
bi = segment(B, I) [color=teal]
ic = segment(I, C) [color=teal]
kpj = polygon(K, P, J) [color=teal]
T = intersect(line(E, K), line(P, F)) [color=purple, layers=answer]
et = segment(E, T) [color=purple, width=2, layers=answer]
tf = segment(T, F) [color=purple, width=2, layers=answer]

pair_EC = segment(E, C) [color=orange, layers=target]
pair_FC = segment(F, C) [color=orange, layers=target]

edge_AB = segment(A, B) [color=orange, layers=sides]
edge_BC = segment(B, C) [color=orange, layers=sides]
edge_AD = segment(A, D) [color=orange, layers=sides]
edge_DC = segment(D, C) [color=orange, layers=sides]

M = intersect(Γ, perp_bisector(B, C), opposite_side(A, line(B, C))) [color=orange, layers=midpoints]
mid_MI = segment(M, I) [color=orange, layers=midpoints]
mid_MJ = segment(M, J) [color=orange, layers=midpoints]
mid_MB = segment(M, B) [color=orange, layers=midpoints]

G = reflect(E, O) [color=orange, layers=other]
arc_GK = segment(G, K) [color=orange, layers=other]
arc_GB = segment(G, B) [color=orange, layers=other]
arc_GC = segment(G, C) [color=orange, layers=other]

sim_IB = segment(I, B) [color=purple, layers=given]
sim_IC = segment(I, C) [color=purple, layers=given]
sim_KP = segment(K, P) [color=purple, layers=given]
sim_PJ = segment(P, J) [color=purple, layers=given]
