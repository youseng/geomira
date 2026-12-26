@version 2
@writeup "## USA TSTST 2022 P2\n\nLet $ABC$ be a triangle. Let $\\theta$ be a fixed angle for which\n\n$$\n\\theta<\\frac{1}{2} \\min (\\angle A, \\angle B, \\angle C).\n$$\n\nPoints $S_A$ and $T_A$ lie on segment $BC$ such that $\\angle B AS_A=\\angle T_A A C=\\theta$. Let $P_A$ and $Q_A$ be the feet from $B$ and $C$ to $\\overline{AS_A}$ and $\\overline{AT_A}$ respectively. Then $\\ell_A$ is defined as the perpendicular bisector of $\\overline{P_A Q_A}$. Define $\\ell_B$ and $\\ell_C$ analogously by repeating this construction two more times (using the same value of $\\theta$). Prove that $\\ell_A, \\ell_B$, and $\\ell_C$ are concurrent or all parallel.\n"
@title "USA TSTST 2022 P2 · Add three equations for perpendicular bisectors"
@layer fromB [visible=false]
@layer fromC [visible=false]
@layer angles [visible=true]
@layer first [visible=false]
@layer others [visible=false]
@layer reflections [visible=false]
@layer midpoints [visible=false]
@view read [layers=main,-fromB,-fromC,angles,-first,-others,-reflections,-midpoints] [ask="Let D be the midpoint of BC. How could reflecting B and C help us compare DP_A and DQ_A?"] [note="Use the supporting lines for the feet, which can lie beyond S_A or T_A. Reflect B in AS_A to X and C in AT_A to Y. Each projection is a midpoint. In directed rotations about A, X is the image of B through 2θ and Y the image of C through −2θ, taking ABC counterclockwise."]
@view reflect [layers=main,-fromB,-fromC,-angles,-first,-others,reflections,-midpoints] [ask="P_A and D are midpoints on BX and BC. Which two lengths must agree to put D on ℓ_A?"] [note="We have 2DP_A=CX and 2DQ_A=BY. A rotation through −2θ about A carries CX to YB, so the lengths agree. Thus D lies on ℓ_A."]
@view normal [layers=main,-fromB,-fromC,-angles,first,-others,-reflections,midpoints] [ask="ℓ_A passes through D. Write J for a 90° turn, r=1+cos(2θ), s=sin(2θ). Can you express n_A=2(P_A−Q_A)?"] [note="With point letters as position vectors, n_A=B+X−C−Y. Expand X=A+cos(2θ)(B−A)+sJ(B−A) and use −s for Y. We obtain n_A=r(B−C)+sJ(B+C−2A), a normal vector to ℓ_A."]
@view sum [layers=main,-fromB,-fromC,-angles,-first,-others,-reflections,midpoints] [ask="The cyclic sum of n_A=r(B−C)+sJ(B+C−2A) vanishes. Does the sum of n_A·D also vanish?"] [note="Since D=(B+C)/2, n_A·D=r(|B|²−|C|²)/2−s JA·(B+C). The first terms telescope. In the second terms each pair cancels because JA·B=−JB·A. This is why all three angles had to be the same."]
@view equations [layers=main,-fromB,-fromC,-angles,first,others,-reflections,midpoints] [ask="The three expressions n_A·(Z−D) sum to zero for every Z. What happens where two bisectors cross?"] [note="If two lines are nonparallel, their intersection makes two expressions zero and therefore also the third. If there is no such pair all three lines are parallel. The angle restriction keeps each pair of feet distinct."]
@view test [layers=main,-fromB,-fromC,-angles,first,others,-reflections,-midpoints] [ask="We have concurrency or parallelism. What familiar point appears when θ returns to zero?"] [note="At θ=0 the two projections become B and C, so the bisectors are those of the triangle sides. Their common point is the circumcentre."]
# Equal angles at each vertex and three perpendicular bisectors
# Source: https://web.evanchen.cc/exams/TSTST-2022.pdf

A = (-0.5, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
θ = param(5, 17, 12)
S_A = intersect(rotate(ray(A, B), A, θ), segment(B, C)) [layers=angles]
T_A = intersect(rotate(ray(A, C), A, -θ), segment(B, C)) [layers=angles]
P_A = foot(B, A, S_A)
Q_A = foot(C, A, T_A)
M_A = midpoint(P_A, Q_A) [hidden]
s_A = segment(A, P_A) [color=teal]
t_A = segment(A, Q_A) [color=teal]
p_A = segment(B, P_A) [color=gray]
q_A = segment(C, Q_A) [color=gray]
u_A = segment(P_A, Q_A) [color=gray, dash=dashed]
l_A = perp_bisector(P_A, Q_A) [color=purple, label="ℓ_A", layers=first]
S_B = intersect(rotate(ray(B, C), B, θ), segment(C, A)) [layers=fromB]
T_B = intersect(rotate(ray(B, A), B, -θ), segment(C, A)) [layers=fromB]
P_B = foot(C, B, S_B) [layers=fromB]
Q_B = foot(A, B, T_B) [layers=fromB]
M_B = midpoint(P_B, Q_B) [hidden]
s_B = segment(B, P_B) [color=teal, layers=fromB]
t_B = segment(B, Q_B) [color=teal, layers=fromB]
p_B = segment(C, P_B) [color=gray, layers=fromB]
q_B = segment(A, Q_B) [color=gray, layers=fromB]
u_B = segment(P_B, Q_B) [color=gray, dash=dashed, layers=fromB]
l_B = perp_bisector(P_B, Q_B) [color=purple, label="ℓ_B", label_angle=0, label_dist=7, layers=others]
S_C = intersect(rotate(ray(C, A), C, θ), segment(A, B)) [layers=fromC]
T_C = intersect(rotate(ray(C, B), C, -θ), segment(A, B)) [layers=fromC]
P_C = foot(A, C, S_C) [layers=fromC]
Q_C = foot(B, C, T_C) [layers=fromC]
M_C = midpoint(P_C, Q_C) [hidden]
s_C = segment(C, P_C) [color=teal, layers=fromC]
t_C = segment(C, Q_C) [color=teal, layers=fromC]
p_C = segment(A, P_C) [color=gray, layers=fromC]
q_C = segment(B, Q_C) [color=gray, layers=fromC]
u_C = segment(P_C, Q_C) [color=gray, dash=dashed, layers=fromC]
l_C = perp_bisector(P_C, Q_C) [color=purple, label="ℓ_C", label_angle=165, label_dist=17, layers=others]
i = mark_angle(B, A, S_A) [color=teal, layers=angles]
j = mark_angle(T_A, A, C) [color=teal, layers=angles]
K = intersect(l_B, l_C) [color=orange, layers=others]

D = midpoint(B, C) [color=orange, label_angle=105, label_dist=9]

X = reflect(B, line(A, S_A)) [color=blue, layers=reflections]
Y = reflect(C, line(A, T_A)) [color=teal, layers=reflections]
bx = segment(B, X) [color=blue, layers=reflections]
cy = segment(C, Y) [color=teal, layers=reflections]
cx = segment(C, X) [color=blue, layers=reflections]
by = segment(B, Y) [color=teal, layers=reflections]
claim CX = BY

E = midpoint(C, A) [color=orange, layers=midpoints]
F = midpoint(A, B) [color=orange, layers=midpoints]
med = polygon(D, E, F) [color=orange, layers=midpoints]
claim on(D, l_A)
claim on(E, l_B)
claim on(F, l_C)
claim on(K, l_A)
