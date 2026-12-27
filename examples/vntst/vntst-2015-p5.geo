@version 2
@writeup "## Vietnam TST 2015 P5\n\nLet $ABC$ be an acute triangle with a point $P$ inside the triangle such that $\\angle APB=\\angle APC=\\alpha$ and $\\alpha>180^\\circ-\\angle BAC$. The circumcircle of triangle $APB$ cuts $AC$ at $E$, the circumcircle of triangle $APC$ cuts $AB$ at $F$. Let $Q$ be the point inside triangle $AEF$ such that $\\angle AQE=\\angle AQF=\\alpha$. Let $D$ be the reflection of $Q$ in $EF$. The bisector of angle $EDF$ cuts $AP$ at $T$.\n\na) Prove that $\\angle DET=\\angle ABC$, $\\angle DFT=\\angle ACB$.\n\nb) The line $PA$ cuts the lines $DE$, $DF$ at $M$, $N$, respectively. Let $I$, $J$ be the incenters of triangles $PEM$, $PFN$, respectively, and $K$ the circumcenter of triangle $DIJ$. The line $DT$ cuts $(K)$ at $H$. Prove that $HK$ passes through the incenter of triangle $DMN$.\n"
@title "Vietnam TST 2015 P5"
# Equal angles at two interior points
# Source: https://nguyenvanlinh.wordpress.com/wp-content/uploads/2015/03/vn-tst-2015-p5.pdf#page=1

# Keep ABC acute and slide X strictly inside BC in parameter. Require P and Q interior and all cuts defined. Use full lines AC, AB and AP. Part (b) may fail for other orders. Check gap independently.

# English translation of the Vietnamese text.

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

B = (-4, 0) [layers=part_a]
C = (4, 0) [layers=part_a]
A = (-2, 3.6)
abc = polygon(A, B, C) [layers=part_a]
δ = dist(rotate(B, A, -90), C) - dist(rotate(B, A, 90), C)
σ = δ / sqrt(δ*δ)
@layer parameter [visible=false]
X = on(segment(B, C), 1/3) [color=purple, layers=parameter]
k = (1 + ratio(B, X, B, C))/2
α = 180 - k * angle(B, A, C)
U_1 = intersect(perp_bisector(A, B), rotate(line(A, B), A, σ*(90 - α))) [hidden]
V_1 = intersect(perp_bisector(A, C), rotate(line(A, C), A, σ*(α - 90))) [hidden]
P = reflect(A, line(U_1, V_1))
u = circle(U_1, A) [color=blue, opacity=0.65, layers=part_a]
v = circle(V_1, A) [color=teal, opacity=0.65, layers=part_a]
pb = segment(P, B) [color=gray, layers=part_a]
pc = segment(P, C) [color=gray, layers=part_a]
E = intersect(line(A, C), u, other(A))
F = intersect(line(A, B), v, other(A))
aef = polygon(A, E, F)
Q = homothety(reflect(P, ext_bisector(B, A, C)), A, ratio(A, E, A, B)) [label_angle=210, label_dist=21, layers=part_a]
qe = segment(Q, E) [color=gray, layers=part_a]
qf = segment(Q, F) [color=gray, layers=part_a]
qa = segment(Q, A) [color=gray, layers=part_a]
D = reflect(Q, line(E, F))
dq = segment(D, Q) [color=gray, dash=dashed, layers=part_a]
de = segment(D, E)
df = segment(D, F)
T = intersect(bisector(E, D, F), line(A, P)) [label_angle=75, label_dist=8]
dt = segment(D, T) [color=teal]
pt = segment(P, T) [color=blue, layers=part_a]
et = segment(E, T) [color=purple, layers=part_a]
ft = segment(F, T) [color=purple, layers=part_a]
M = intersect(line(P, A), line(D, E)) [layers=part_b]
N = intersect(line(P, A), line(D, F)) [layers=part_b]
em = segment(E, M) [layers=part_b]
fn = segment(F, N) [layers=part_b]
pm = segment(P, M) [color=blue, layers=part_b]
pe = segment(P, E) [color=blue, layers=part_b]
pf = segment(P, F) [color=blue, layers=part_b]
I = incenter(P, E, M) [layers=part_b]
J = incenter(P, F, N) [layers=part_b]
K = circumcenter(D, I, J) [layers=part_b]
w = circle(K, D) [color=teal, layers=part_b]
H = intersect(line(D, T), w, other(D)) [label_angle=340, label_dist=12, layers=part_b]
dh = segment(D, H) [color=teal, layers=part_b]
hk = line(H, K) [color=purple, layers=part_b]
U = incenter(D, M, N) [label="", color=purple, layers=part_b]
gap = dist(U, hk)
