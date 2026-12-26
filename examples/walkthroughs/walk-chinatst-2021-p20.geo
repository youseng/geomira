@version 2
@writeup "## China TST 2021 P20\n\nAs shown, acute triangle $ABC$ ($AB<AC$) has incenter $I$ and circumcircle $\\odot O$. Let $M$ and $N$ be the midpoints of arcs $BAC$ and $BC$, respectively. Point $D$ lies on arc $AC$ and satisfies $AD\\parallel BC$. The excircle of $\\triangle ABC$ lying inside $\\angle BAC$ is tangent to side $BC$ at $E$. Point $F$ lies inside $\\triangle ABC$ and satisfies $IF\\parallel BC$ and $\\angle BAF=\\angle CAE$. Let $R$ be the second intersection of line $NF$ with $\\odot O$, let lines $AF$ and $DI$ intersect at $K$, and let lines $AR$ and $IF$ intersect at $L$. Prove that $NK\\perp ML$.\n"
@title "China TST 2021 P20 · Two arc midpoints as a coordinate axis"
@layer excircle [visible=false]
@layer axis [visible=false]
@layer reflectSide [visible=false]
@layer lineR [visible=false]
@layer cutL [visible=false]
@layer cutK [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-excircle,-axis,-reflectSide,-lineR,-cutL,-cutK,-result] [ask="Take N as origin and NM vertical. Scale so A=(x,1). What are D and M, and why can we write I=(tx,t)?"] [note="The diameter MN bisects BC perpendicularly. Thus D=(−x,1), with x ≠ 0. Let M=(0,m). The circle equation U²+V²=mV gives m = 1+x². The arc midpoint N lies on AI, hence I=tA with 0<t<1."]
@view step_2 [layers=main,-excircle,axis,-reflectSide,-lineR,-cutL,-cutK,-result] [ask="Use the arc midpoint lemma NI = NB. Why must BC have height t²? Where is the excircle contact E?"] [note="The lemma follows since ∠IBN = ∠BIN = (A+B)/2. Thus NB² = NI² = t²m. On the circle this means the ordinate of B is t². The contact of the incircle on BC has abscissa tx. Equal tangent lengths put the excircle contact its reflection about the midpoint of BC, so E=(−tx,t²)."]
@view step_3 [layers=main,-excircle,axis,reflectSide,-lineR,-cutL,-cutK,-result] [ask="Write F=(tq,t). Reflect AE in AI. Why is the reflected direction proportional to (x(m−2t),m−t+tx²)?"] [note="The vector from E to A is (1+t)(x,1−t). Reflect the direction v=(x,1−t) in n=(x,1) by forming 2(v·n)n−mv. Since v·n=m−t the result is (x(m−2t),m−t+tx²). It is parallel to A−F by the equal angles and interior condition."]
@view step_4 [layers=main,-excircle,-axis,reflectSide,lineR,-cutL,-cutK,-result] [ask="Comparing coordinates gives q(m−t+tx²)=2x(m−t). What is R, the second cut on the line with direction (q,1)?"] [note="Indeed (x−tq)/(1−t) = x(m−2t)/(m−t+tx²). Now substitute (U,V) = λ(q,1) in the circle equation. The nonzero root gives R = m(q,1)/(1+q²). This is the same parametrization as A, with q in place of x."]
@view step_5 [layers=main,-excircle,-axis,-reflectSide,lineR,cutL,-cutK,-result] [ask="Verify that AR has equation (x+q)U+(1−xq)V=m. Where does it meet the horizontal through I?"] [note="The coordinates of A and R satisfy the equation separately. Therefore L = ((m−t+txq)/(x+q),t). The parameter q has the same nonzero sign as x, so this division is valid. We now want a direction for NK, with no need to compute its length."]
@view step_6 [layers=main,-excircle,-axis,-reflectSide,-lineR,-cutL,cutK,-result] [ask="Match the heights of A+λ(F−A) and D+λ(I−D). Why does K have direction (x(x+q),3x−q) from N?"] [note="The two expressions have equal ordinates 1+λ(t−1). Equating abscissas gives λ = 2x/[2x+t(x−q)]. Substitute this into the first expression. Both coordinates have the factor t/[2x+t(x−q)], leaving the stated direction."]
@view step_7 [layers=main,-excircle,-axis,-reflectSide,-lineR,cutL,cutK,result] [ask="Take the dot product of that direction with ML. Which earlier identity makes it vanish?"] [note="The product is x(m−t+txq)+(3x−q)(t−m) = q(m−t+tx²)−2x(m−t), exactly zero by the reflected direction. Hence NK ⟂ ML. The two arc midpoints allowed both the circle equation and the horizontal heights to use the same parameter."]
# An excircle contact and the midpoints of the two arcs between B and C
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=80
# Test 4, Day 1, Problem 2. English translation from Chinese.

O = (0, 0) [label_angle=265]
ω = circle(O, 5) [color=blue]
A = on(ω, 120)
B = on(ω, 201)
C = on(ω, 339)
abc = polygon(A, B, C)
I = incenter(A, B, C) [color=teal]
M = intersect(ω, perp_bisector(B, C), same_side(A, line(B, C)))
N = reflect(M, O)
D = reflect(A, line(M, N))
ad = segment(A, D)
J = excenter(A, B, C) [hidden]
E = foot(J, B, C) [color=teal]
u = circle(J, E) [color=teal, dash=dashed, layers=excircle]
ae = segment(A, E) [color=teal, dash=dashed]
F = intersect(line(A, reflect(E, line(A, I))), parallel(I, line(B, C))) [color=teal, label_angle=43]
R = intersect(ω, line(N, F), other(N))
nr = segment(N, R)
K = intersect(line(A, F), line(D, I)) [color=purple]
ak = segment(A, K) [color=teal]
dk = segment(D, K)
L = intersect(line(A, R), line(I, F)) [color=purple]
al = segment(A, L)
il = segment(I, L) [color=teal]
nk = line(N, K) [color=purple, width=2, layers=result]
ml = line(M, L) [color=purple, width=2, layers=result]

axis_MN = segment(M, N) [color=orange, layers=axis]
axis_NI = segment(N, I) [color=orange, layers=axis]
axis_NB = segment(N, B) [color=orange, layers=axis]

T = reflect(E, line(A, I)) [color=orange, layers=reflectSide]
iso_AT = segment(A, T) [color=orange, layers=reflectSide]
iso_AE = segment(A, E) [color=orange, layers=reflectSide]
iso_AF = segment(A, F) [color=orange, layers=reflectSide]
m_BAF = mark_angle(B, A, F) [color=orange, layers=reflectSide]
m_CAE = mark_angle(C, A, E) [color=orange, layers=reflectSide]

ray_NR = segment(N, R) [color=teal, layers=lineR]
ray_AR = segment(A, R) [color=teal, layers=lineR]

cut_IL = segment(I, L) [color=orange, layers=cutL]
cut_ML = segment(M, L) [color=orange, layers=cutL]
cut_AL = segment(A, L) [color=orange, layers=cutL]

meet_DI = segment(D, I) [color=teal, layers=cutK]
meet_AF = segment(A, F) [color=teal, layers=cutK]
meet_NK = segment(N, K) [color=teal, layers=cutK]
