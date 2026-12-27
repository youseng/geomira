@version 2
@writeup "## Vietnam TST 2016 P3\n\nLet $ABC$ be a triangle inscribed in a circle $(O)$ with $B$, $C$ fixed and $A$ moving on the arc $BC$ of $(O)$. The angle bisectors $AD$, $BE$, $CF$ meet at $I$. The circle through $D$ tangent to $OA$ at $A$ meets $(O)$ at $G$. The lines $GE$, $GF$ meet $(O)$ for the second time at $M$, $N$. The lines $BM$ and $CN$ meet at $H$.\n\na) Prove that $AH$ passes through a fixed point.\n\nb) The lines $BE$, $CF$ meet $(O)$ at $K$, $L$, respectively. The lines $AH$ and $KL$ meet at $P$. Let $Q$ be a point on $EF$ such that $QP=QI$. Let $J$ be a point on $(BIC)$ such that $IJ\\perp IQ$. Prove that the midpoint of $IJ$ moves on a fixed circle.\n"
@title "Vietnam TST 2016 P3"
# Three angle bisectors and two fixed vertices
# Source: https://nguyenvanlinh.wordpress.com/wp-content/uploads/2016/03/vn-tst-2016.pdf#page=1

# Keep J distinct from I. Hold B,C and O fixed for motion along the circumcircle.

# English translation of the Vietnamese text.

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

B = (-4, 0)
C = (4, 0)
O = on(perp_bisector(B, C), 3/32)
w = circle(O, B) [color=gray]
A = on(w, 121) [label_angle=155, label_dist=11]
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=235, label_dist=11]
D = intersect(line(A, I), segment(B, C)) [label_angle=210, label_dist=10]
E = intersect(line(B, I), segment(C, A))
F = intersect(line(C, I), segment(A, B))
ad = segment(A, D) [color=gray, dash=dashed]
be = segment(B, E) [color=gray, dash=dashed]
cf = segment(C, F) [color=gray, dash=dashed]
U = intersect(perp_bisector(A, D), perp(A, line(O, A))) [hidden]
# Show tangent_circle in Layers to see the whole circle through A, D and G.
@layer tangent_circle [visible=false]
v = circle(U, A) [color=blue, layers=tangent_circle]
G = intersect(v, w, other(A)) [layers=part_a]
dg = segment(D, G) [color=blue, dash=dashed, layers=part_a]
oa = segment(O, A) [color=blue, layers=part_a]
M = intersect(line(G, E), w, other(G)) [layers=part_a]
N = intersect(line(G, F), w, other(G)) [layers=part_a]
gm = segment(G, M) [color=teal, layers=part_a]
gn = segment(G, N) [color=teal, layers=part_a]
bm = line(B, M) [color=blue, layers=part_a]
cn = line(C, N) [color=blue, layers=part_a]
H = intersect(bm, cn) [label_angle=140, label_dist=12]
ah = line(A, H) [color=purple]
K = intersect(line(B, E), w, other(B)) [layers=part_b]
L = intersect(line(C, F), w, other(C)) [layers=part_b]
ek = segment(E, K) [color=gray, dash=dashed, layers=part_b]
fl = segment(F, L) [color=gray, dash=dashed, layers=part_b]
kl = segment(K, L) [color=teal, layers=part_b]
P = intersect(ah, line(K, L)) [layers=part_b]
Q = intersect(line(E, F), perp_bisector(P, I)) [layers=part_b]
ef = segment(E, F) [color=teal, layers=part_b]
pq = segment(P, Q) [color=teal, layers=part_b]
qi = segment(Q, I) [color=teal, layers=part_b]
u = circumcircle(I, B, C) [color=blue, layers=part_b]
S = foot(center(u), perp(I, line(I, Q))) [label="", color=purple, layers=part_b]
J = reflect(I, S) [layers=part_b]
ij = segment(I, J) [color=purple, layers=part_b]
