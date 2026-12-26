@version 2
@writeup "## Vietnam TST 2016 P3\n\nLet $ABC$ be a triangle inscribed in a circle $(O)$ with $B$, $C$ fixed and $A$ moving on the arc $BC$ of $(O)$. The angle bisectors $AD$, $BE$, $CF$ meet at $I$. The circle through $D$ tangent to $OA$ at $A$ meets $(O)$ at $G$. The lines $GE$, $GF$ meet $(O)$ for the second time at $M$, $N$. The lines $BM$ and $CN$ meet at $H$.\n\na) Prove that $AH$ passes through a fixed point.\n\nb) The lines $BE$, $CF$ meet $(O)$ at $K$, $L$, respectively. The lines $AH$ and $KL$ meet at $P$. Let $Q$ be a point on $EF$ such that $QP=QI$. Let $J$ be a point on $(BIC)$ such that $IJ\\perp IQ$. Prove that the midpoint of $IJ$ moves on a fixed circle.\n"
@title "Vietnam TST 2016 P3 · Project a harmonic quadruple twice"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer tangent_circle [visible=true]
@layer arcs [visible=false]
@layer inversion [visible=false]
@layer rays [visible=false]
@layer coords [visible=false]
@layer axis [visible=false]
@layer fixed [visible=false]
@view read [layers=main,part_a,-part_b,tangent_circle,-arcs,-inversion,-rays,-coords,-axis,-fixed] [viewport=0.45,0.65,28] [frame=370,380] [ask="Let W be the midpoint of the arc BC missing A, V its antipode. Why should D,G,V be collinear?"] [note="The tangent-chord theorem gives dir GD−dir GA=dir AD−dir OA modulo 180°. Since AD is AW, writing radial arguments θ gives dir GD=(θG+θW)/2 modulo 180°. This is exactly the direction of GV, since θV=θW+180°."]
@view harmonic [layers=main,part_a,-part_b,-tangent_circle,arcs,-inversion,-rays,-coords,-axis,-fixed] [viewport=0.45,0.65,28] [frame=370,380] [ask="Now GD bisects ∠BGC. What does BG/GC=BD/DC=AB/AC say about the four points on the circle?"] [note="As D lies inside BC and V is an arc midpoint, the bisector at G is internal. The two equal ratios say (B,C | A,G)=−1. Indeed the absolute cross-ratio is (BA/CA)/(BG/CG), and the two pairs separate one another on the circle. This is the harmonic condition."]
@view invert [layers=main,part_a,-part_b,-tangent_circle,arcs,inversion,-rays,-coords,-axis,-fixed] [viewport=0.45,0.65,28] [frame=370,380] [ask="Use inversion of signed power EA·EC at E. Which pairs does it exchange? What harmonic relation results?"] [note="Every line through E cuts the circumcircle in points with this signed product. Thus inversion swaps A,C and B,K and G,M. It preserves the harmonic cross-ratio, here also clear from cancellation of distance factors in the chord ratios. We obtain (K,A | C,M)=−1."]
@view project [layers=main,part_a,-part_b,-tangent_circle,arcs,inversion,rays,-coords,-axis,-fixed] [viewport=0.45,0.65,28] [frame=370,380] [ask="Project from B onto AI. Why does this identify the same point on AI as projecting the analogous relation from C?"] [note="The projected relation is (I,A | D,BM∩AI)=−1, since BK passes through I. The analogous inversion at F swaps A,B and C,L and G,N. Projection from C gives (I,A | D,CN∩AI)=−1. Uniqueness of the harmonic conjugate puts H on AI, so AH passes through the fixed W."]
@view bisect [layers=main,-part_a,part_b,-tangent_circle,-arcs,-inversion,rays,-coords,-axis,-fixed] [viewport=0.45,0.65,28] [frame=370,380] [ask="Why is KL the perpendicular bisector of AI? If A=(0,0) and I=(i,0), what does this imply for Q?"] [note="The arc midpoint K satisfies KA=KI because ∠KAI=∠AIK=(A+B)/2, with A,B denoting vertex angles. Similarly LA=LI. Hence P=(i/2,0) and QP=QI gives Q=(3i/4,y)."]
@view coordinates [layers=main,-part_a,part_b,-tangent_circle,-arcs,-inversion,-rays,coords,-axis,-fixed] [viewport=0.45,0.65,28] [frame=370,380] [ask="Set B=c(p,q), C=b(p,−q), p²+q²=1, a=BC and s=a+b+c. How do the bisector lengths give an equation for EF?"] [note="The incenter has i=2bcp/s. The points E=bc(p,−q)/(a+c) and F=bc(p,q)/(a+b) yield (2a+b+c)x/p+(b−c)y/q=2bc. Thus Q has y=bcq(b+c−2a)/(2s(b−c))."]
@view orthogonal [layers=main,-part_a,part_b,-tangent_circle,-arcs,-inversion,-rays,coords,axis,-fixed] [viewport=0.45,0.65,28] [frame=370,380] [ask="The centre is O=((b+c)/(4p),(c−b)/(4q)). Can you show that (O−I)·(Q−I)=0?"] [note="The cosine law gives 4bcp²=s(b+c−a), hence O−I=((2a−b−c)/(4p),(c−b)/(4q)). Its dot product with (−i/4,y) vanishes by the preceding formula. Thus IJ is the line IO."]
@view fixed [layers=main,-part_a,part_b,-tangent_circle,-arcs,-inversion,-rays,-coords,axis,fixed] [viewport=0.45,0.65,28] [frame=370,380] [ask="Why is W the centre of (BIC)? What fixed circle contains S, the midpoint of IJ?"] [note="The same arc midpoint argument gives WI=WB=WC. Therefore S is the projection of W onto IJ=IO. The circle of diameter OW contains S and is fixed for the chosen arc. We assume the stated intersections exist throughout."]
# Three angle bisectors and two fixed vertices
# Source: https://nguyenvanlinh.wordpress.com/wp-content/uploads/2016/03/vn-tst-2016.pdf#page=1

# English translation of the Vietnamese text.

# In Layers, switch between part_a and part_b for the two figures.

B = (-4, 0)
C = (4, 0)
O = on(perp_bisector(B, C), 3/32)
w = circle(O, B) [color=gray]
A = on(w, 121) [label_angle=80, label_dist=11]
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=235, label_dist=11]
D = intersect(line(A, I), segment(B, C)) [label_angle=210, label_dist=10]
E = intersect(line(B, I), segment(C, A))
F = intersect(line(C, I), segment(A, B)) [label_angle=260, label_dist=11]
ad = segment(A, D) [color=gray, dash=dashed]
be = segment(B, E) [color=gray, dash=dashed]
cf = segment(C, F) [color=gray, dash=dashed]
U = intersect(perp_bisector(A, D), perp(A, line(O, A))) [hidden]
# Show tangent_circle in Layers to see the whole circle through A, D and G.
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
H = intersect(bm, cn) [label_angle=197, label_dist=11]
ah = line(A, H) [color=purple, layers=rays]
K = intersect(line(B, E), w, other(B)) [layers=part_b]
L = intersect(line(C, F), w, other(C)) [layers=part_b]
ek = segment(E, K) [color=gray, dash=dashed, layers=part_b]
fl = segment(F, L) [color=gray, dash=dashed, layers=part_b]
kl = segment(K, L) [color=teal, layers=part_b]
P = intersect(ah, line(K, L)) [label_angle=25, label_dist=10, layers=part_b]
Q = intersect(line(E, F), perp_bisector(P, I)) [layers=part_b]
ef = segment(E, F) [color=teal, layers=part_b]
pq = segment(P, Q) [color=teal, layers=part_b]
qi = segment(Q, I) [color=teal, layers=part_b]
u = circumcircle(I, B, C) [color=blue, layers=part_b]
J = intersect(perp(I, line(I, Q)), u, other(I)) [layers=part_b]
ij = segment(I, J) [color=purple, layers=part_b]
S = midpoint(I, J) [color=purple, layers=fixed]

W1 = intersect(line(A, I), w, other(A)) [label="W", color=orange, layers=arcs]
V = reflect(W1, O) [color=orange, layers=arcs]
wv = segment(W1, V) [color=orange, layers=arcs]
gv = line(G, V) [color=orange, layers=arcs]
claim on(D, gv)
claim dist(B, W1) = dist(C, W1)

K1 = intersect(line(B, E), w, other(B)) [label="K", color=blue, layers=inversion]
bk = segment(B, K1) [color=blue, layers=inversion]
ec = segment(E, C) [color=blue, layers=inversion]

aw = segment(A, H) [color=orange, layers=rays]
claim on(H, line(A, I))

axis1 = line(A, I) [color=orange, layers=coords]
claim perpendicular(axis1, kl)
claim AP = IP
claim QP = QI

oi = line(O, I) [color=orange, layers=axis]
claim perpendicular(oi, qi)
claim on(J, oi)

W = center(u) [color=blue, layers=fixed]
ws = segment(W, S) [color=blue, layers=fixed]
last = diameter_circle(O, W) [color=purple, layers=fixed]
claim on(S, last)
claim on(W, w)
