@version 2
@writeup "## Vietnam TST 2017 P4\n\nTriangle $ABC$ is inscribed in circle $(O)$. $A$ varies on $(O)$ such that $AB>BC$. $M$ is the midpoint of $AC$. The circle with diameter $BM$ intersects $(O)$ at $R$. $RM$ intersects $(O)$ at $Q$ and intersects $BC$ at $P$. The circle with diameter $BP$ intersects $AB$, $BO$ at $K$, $S$ in this order.\n\na. Prove that $SR$ passes through the midpoint of $KP$.\n\nb. Let $N$ be the midpoint of $BC$. The radical axis of circles with diameters $AN$, $BM$ intersects $SR$ at $E$. Prove that $ME$ always passes through a fixed point.\n"
@title "Vietnam TST 2017 P4 · Project a midpoint between two circles"
@layer links [visible=false]
@layer median [visible=false]
@layer part [visible=false]
@layer feet [visible=false]
@layer aux [visible=false]
@layer result [visible=false]
@layer last [visible=false]
@view read [layers=main,-links,-median,-part,-feet,-aux,-result,-last] [ask="Why is Q the antipode of B? Which of the two moving circles also passes through R?"] [note="BR⊥RM, so BR⊥RQ and BQ is a diameter of (O). As P lies on RQ, the circle with diameter BP also passes through R. Its other intersections with BA, BC and BQ are K,P and S."]
@view project [layers=main,links,-median,-part,-feet,-aux,-result,-last] [ask="A line through B hits (O) at U and the BP circle at V. Why is the map U↦V a direct similarity centred at R?"] [note="Use B as origin and let Q,P be the diameter endpoints. If e is a unit direction then U=(Q·e)e and V=(P·e)e, orthogonal projections on Be. In complex form U=(Q+Q̄e²)/2 and V=(P+P̄e²)/2. Eliminating e² gives a fixed complex affine map. It fixes R by taking line BR."]
@view mid [layers=main,links,median,-part,-feet,-aux,-result,-last] [ask="The map sends A,C,Q to K,P,S. Where does the midpoint M of AC go, and what happens to the line RQ?"] [note="As a direct similarity the map preserves midpoints, so M goes to T, the midpoint of KP. Since M lies on RQ, its image T lies on RS. This proves part a."]
@view axis [layers=main,-links,-median,part,feet,-aux,-result,-last] [ask="Let F be the foot of C on AB. For any point X, subtract the powers on the AN and BM circles. What is the radical axis?"] [note="The difference (X−A)·(X−N)−(X−B)·(X−M) reduces to (C−X)·(A−B)/2. The radical axis is therefore CF. To identify E we want the intersection of RS and CF."]
@view orthocentre [layers=main,-links,-median,part,feet,aux,-result,-last] [ask="Since PK∥CF, project KP from R onto CF. Where do P and K go?"] [note="P goes to the orthocentre H because H=2M−Q by the usual orthocentre vector formula, so H lies on RP and CF. K goes to Z, the second hit of CF with (O). Indeed for Z=RK∩CF we have ∠RZC=∠RKP=∠RBP=∠RBC modulo 180°, using the BP circle."]
@view foot [layers=main,-links,median,part,-feet,aux,result,-last] [ask="E is therefore the midpoint of HZ. Why is it F? Which fixed circle contains E?"] [note="The projection between parallel lines is a homothety centred at R, hence carries T to the midpoint E. Reflection of H in AB lies on (O) by ∠AHB=180°−∠ACB in directed form. This is Z. Thus E=F, and E lies on the circle of diameter BC."]
@view fixed [layers=main,-links,median,part,-feet,-aux,result,last] [ask="Take X as the foot of C on BO. Why does ∠XEC equal ∠MEC modulo 180°? Which point is fixed?"] [note="The diameter circle gives ∠XEC=∠XBC. By tangent-chord, dir BC−dir BO=dir AC−dir AB+90° modulo 180°, equal to ∠ECM. Since M is the midpoint of the hypotenuse AC in right triangle AEC, ME=MC and ∠ECM=∠MEC. Thus E,M,X are collinear. X depends only on the given circle and B,C. Coincident auxiliary points follow by continuity where the original lines exist."]
# Circles on three diameters and a moving vertex
# Source: https://artofproblemsolving.com/community/c6h1411386p7930359

# Day 2, problem 1.

B = (-4, 0)
C = (4, 0)
O = on(perp_bisector(B, C), 1/4)
w = circle(O, B) [color=gray]
A = on(w, 47)
abc = polygon(A, B, C)
M = midpoint(A, C)
u = diameter_circle(B, M) [color=blue]
bm = segment(B, M) [color=blue, dash=dashed]
R = intersect(u, w, other(B))
Q = intersect(line(R, M), w, other(R))
P = intersect(line(R, M), line(B, C))
rq = segment(R, Q) [color=gray]
v = diameter_circle(B, P) [color=teal]
K = intersect(v, line(A, B), other(B))
S = intersect(v, line(B, O), other(B)) [label_angle=345, label_dist=10]
bs = segment(B, S) [color=teal]
kp = segment(K, P) [color=teal]
T = midpoint(K, P) [color=teal, layers=median]
sr = line(S, R) [color=purple, layers=median]
N = midpoint(B, C) [layers=part]
s = diameter_circle(A, N) [color=blue, layers=part]
an = segment(A, N) [color=blue, dash=dashed, layers=part]
r = radical_axis(s, u) [color=blue, layers=part]
E = intersect(r, sr) [layers=result]
me = line(M, E) [color=purple, layers=last]

bq = segment(B, Q) [color=orange, layers=links]
rk = segment(R, K) [color=teal, layers=links]
ra = segment(R, A) [color=blue, layers=links]
claim on(R, v)
claim on(O, bq)

claim on(T, sr)

F = foot(C, A, B) [color=orange, layers=feet]
cf = segment(C, F) [color=orange, layers=feet]
claim on(F, r)

H = orthocenter(A, B, C) [color=orange, layers=aux]
Z = reflect(H, line(A, B)) [color=orange, layers=aux]
hz = segment(H, Z) [color=orange, layers=aux]
rz = line(R, Z) [color=teal, layers=aux]
claim on(Z, w)
claim on(K, rz)

small = diameter_circle(B, C) [color=orange, layers=result]
claim on(E, small)
claim on(E, line(A, B))

X = foot(C, B, O) [color=teal, layers=last]
cx = segment(C, X) [color=teal, layers=last]
claim on(X, me)
