@version 2
@writeup "## China TST 2019 P19\n\nCyclic quadrilateral $ABCD$ has circumcircle $(O)$. Points $M$ and $N$ are the midpoints of $BC$ and $CD$, and  $E$ and $F$ lie on $AB$ and $AD$ respectively such that $EF$ passes through $O$ and $EO=OF$.  Let $EN$ meet $FM$ at $P$. Denote $S$ as the circumcenter of $\\triangle PEF$. Line $PO$ intersects $AD$ and $BA$ at $Q$ and $R$ respectively. Suppose $OSPC$ is a parallelogram.  Prove that $AQ=AR$.\n"
@title "China TST 2019 P19 · Parallel chords from a translated radius"
@layer circumcircle [visible=true]
@layer first [visible=false]
@layer second [visible=false]
@layer diagonal [visible=false]
@layer secants [visible=false]
@layer parallel [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,circumcircle,-first,-second,-diagonal,-secants,-parallel,-goal] [ask="Use the unit circle with O = 0, F = e > 0, E = −e and S = is above EF. Why is u = e+is a unit number?"] [note="Write a,b,c,d,p for A,B,C,D,P. The parallelogram gives p = c+is. Since SP = OC = 1 and SF = SE = SP, we have e²+s² = 1. Take u = e+is with argument θ in (0°,90°). Write u* for its conjugate."]
@view step_2 [layers=main,circumcircle,first,-second,-diagonal,-secants,-parallel,-goal] [ask="Take J = E−S = −u and K = E+S = −u*. Why does EN through P give DK ∥ CJ when D differs from K?"] [note="All four points lie on the unit circle. Since N is the midpoint of CD, 2(N−E) = (c−J)+(d−K). The first term equals p−E, parallel to N−E. Thus so is the second. A chord with ends x,y on the unit circle has direction quotient (x−y)/(x*−y*) = −xy. Consequently dK = cJ, or d = cu²."]
@view step_3 [layers=main,circumcircle,-first,second,-diagonal,-secants,-parallel,-goal] [ask="Now G = F+S = u and H = F−S = u*. In the same way what does FM through P imply for b?"] [note="We have 2(M−F) = (c−H)+(b−G), with c−H = p−F. Hence BG ∥ CH and bG = cH, giving b = c(u*)² if B differs from G. Neither C = J nor C = H is possible since P,E,F define a circle."]
@view step_4 [layers=main,circumcircle,first,second,-diagonal,-secants,-parallel,-goal] [ask="Could DK or BG shrink to a point? If D = K, which short arc must contain C?"] [note="Then D has argument 180°−θ. Since F lies inside the circle on AD, A is below EF and to the right of F. As E is inside on AB, B is above EF and to the left of E. Thus B differs from G and has argument between 180°−θ and 180°. By cyclic order C must lie on that short arc DB. But c = bu² advances B by 2θ, missing it. Reflect across OS and exchange B,D to rule out B = G."]
@view step_5 [layers=main,circumcircle,-first,-second,diagonal,-secants,-parallel,-goal] [ask="Now b = c(u*)² and d = cu². Why does this suggest proving OP ∥ AC?"] [note="B and D are reflections across OC, so CB = CD. Hence AC bisects ∠BAD by equal arcs. A parallel to this bisector cuts the two sidelines at equal distances from A. It remains to get the direction of OP, using E and F once more."]
@view step_6 [layers=main,circumcircle,-first,-second,-diagonal,secants,-parallel,-goal] [ask="Put k = 1−2s². From a+b = −e(1+ab) and a+d = e(1+ad), what do adding and subtracting yield?"] [note="A unit-circle chord through x,y has equation z+xy z* = x+y. Substitute E into AB and F into AD. Use b+d = 2kc and d−b = 4iesc. Adding gives a+kc = 2ise²ac. Subtracting and cancelling 2e gives 2isc = 1+kac."]
@view step_7 [layers=main,circumcircle,-first,-second,diagonal,secants,parallel,-goal] [ask="Thus a+c = 2ise²ac+2s²c = is(ac−1). What does this tell us about p+ac p*?"] [note="Since p = c+is, we obtain p+ac p* = c+is+a−isac = 0. This is exactly the equation of the parallel through O to chord AC. It also explains why the same chord equation appeared twice."]
@view step_8 [layers=main,circumcircle,-first,-second,diagonal,-secants,parallel,goal] [ask="Why does reflecting in AC give equal lengths even when Q and R are on opposite rays relative to A?"] [note="The reflection interchanges AD and AB and preserves the direction along AC. A line parallel to the mirror is taken to its centrally opposite parallel through a half-turn about A. Thus the image of Q is 2A−R, proving AQ = AR. The argument uses full sidelines, with no assumption about the order of the intercepts."]
# A parallelogram involving two circumcenters
# Source: https://artofproblemsolving.com/community/c6h1818480p12139797
# Test 4, Day 1, Problem 1.

O = (0, 0)
V = (0, 5) [hidden]
ω = circle(O, V) [color=blue]
s = param(0.54, 0.616, 0.603)
T = homothety(V, O, s) [hidden]
U = homothety(V, O, s*s*s/(1-2*s*s)) [hidden]
F = homothety(rotate(V, O, -90), O, sqrt(1-s*s))
E = reflect(F, O) [label_angle=55, label_dist=8]
A = intersect(ω, perp(U, line(O, V)), same_side(F, line(O, V)))
B = intersect(ω, line(A, E), other(A))
D = intersect(ω, line(A, F), other(A))
X = translate(E, T, O) [hidden]
Y = translate(D, T, reflect(T, O)) [hidden]
C = intersect(ω, line(X, Y), other(X))
abcd = polygon(A, B, C, D)
M = midpoint(B, C) [label_angle=35, label_dist=8]
N = midpoint(C, D)
ef = segment(E, F)
en = segment(E, N)
fm = segment(F, M)
P = intersect(en, fm)
S = circumcenter(P, E, F) [color=teal, label_angle=70, label_dist=8]
u = circumcircle(P, E, F) [color=teal, dash=dashed, layers=circumcircle]
p = polygon(O, S, P, C) [color=teal]
Q = intersect(line(P, O), line(A, D)) [color=purple]
R = intersect(line(P, O), line(B, A)) [color=purple]
pq = segment(P, Q) [color=purple]
aq = segment(A, Q) [color=purple, width=2, layers=goal]
ar = segment(A, R) [color=purple, width=2, layers=goal]

J = translate(E, S, O) [color=orange, label_angle=160, label_dist=8, layers=first]
K = translate(E, O, S) [color=orange, layers=first]
fir_CJ = segment(C, J) [color=orange, layers=first]
fir_DK = segment(D, K) [color=orange, layers=first]
fir_JK = segment(J, K) [color=orange, layers=first]

G = translate(F, O, S) [color=purple, layers=second]
H = translate(F, S, O) [color=purple, layers=second]
sec_CH = segment(C, H) [color=purple, layers=second]
sec_BG = segment(B, G) [color=purple, layers=second]
sec_GH = segment(G, H) [color=purple, layers=second]

dia_AC = segment(A, C) [color=orange, layers=diagonal]
dia_OC = segment(O, C) [color=orange, layers=diagonal]
dia_CB = segment(C, B) [color=orange, layers=diagonal]
dia_CD = segment(C, D) [color=orange, layers=diagonal]

t_AB = segment(A, B) [color=purple, layers=secants]
t_AD = segment(A, D) [color=purple, layers=secants]
t_EF = segment(E, F) [color=purple, layers=secants]

pa_OP = segment(O, P) [color=teal, layers=parallel]
pa_AC = segment(A, C) [color=teal, layers=parallel]
