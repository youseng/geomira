@version 2
@writeup "## Vietnam TST 2026 P4\n\nLet $ABC$ be a triangle with $O$ being the midpoint of $BC$. Draw the tangents $AE, AF$ to the circle $(O)$ with diameter $BC$, where $E, F \\in (O)$. The rays $AE, AF$ intersect $BC$ at points $K, L$, respectively. Let $KF, LE$ intersect $(O)$ again at points $M, N$, respectively. The circumcircle of triangle $MON$ intersects the circles with diameters $AB, AC$ again at points $X, Y$, respectively. Prove that $\\angle XAB = \\angle YAC$.\n"
@title "Vietnam TST 2026 P4 · Pass from a Pascal line to reflected chords"
@layer ring [visible=true]
@layer sides [visible=true]
@layer shown [visible=true]
@layer initial [visible=true]
@layer maincircle [visible=false]
@layer finish [visible=false]
@layer hex [visible=false]
@layer centres [visible=false]
@layer chords [visible=false]
@layer height [visible=false]
@view read [layers=main,ring,sides,shown,initial,-maincircle,-finish,-hex,-centres,-chords,-height] [viewport=3.85,1.5,16] [frame=370,420] [ask="Let H be the foot from A to BC. Both diameter circles contain H. How could Pascal help show (MON) contains H too?"] [note="We want the common chord MN of (O) and (MON) to meet BC on EF. Try a hexagon on (O) with the tangency points E,F each used twice. If H=O, symmetry across AO already interchanges the two constructions and proves the angle equality."]
@view pascal [layers=main,ring,sides,-shown,-initial,-maincircle,-finish,hex,-centres,-chords,-height] [viewport=-0.3,1.5,11.8] [frame=370,420] [ask="Use the hexagon E,E,N,M,F,F. What are the intersections of its three pairs of opposite sides?"] [note="The tangent EE meets MF at K, EN meets the tangent FF at L, and NM meets FE at G. Pascal puts G on KL=BC. For H≠O, EF is not parallel to BC because EF⊥OA."]
@view polar [layers=main,ring,sides,-shown,-initial,-maincircle,-finish,hex,-centres,-chords,height] [viewport=-0.3,1.5,11.8] [frame=370,420] [ask="We have G on EF and BC. Since OE⊥AE and OF⊥AF, what is the dot product OG·OA in vector notation?"] [note="At E and F the product with vector OA equals the squared radius ρ² of (O), so by linearity this holds along EF. Since OH is the projection of OA onto BC, we get the directed product OG·OH=ρ²."]
@view power [layers=main,ring,-sides,-shown,-initial,maincircle,-finish,hex,-centres,-chords,height] [viewport=-4.5,2.2,15.7] [frame=370,420] [ask="Thus OG·OH=ρ². Compare the power of G in (O) with the product GO·GH. What does this prove?"] [note="The directed products satisfy GM·GN=GO²−ρ²=GO·GH. The converse of the secant theorem puts H on (MON). Equivalently, inversion in (O) sends G to H and MN to (MON)."]
@view centres [layers=main,-ring,-sides,-shown,initial,maincircle,-finish,-hex,centres,-chords,height] [viewport=-0.2,2.4,26] [frame=370,420] [ask="Write U,V for the midpoints of AB,AC and W for the centre of (MON). Why does the perpendicular bisector of OH exchange U,V?"] [note="UV is parallel to BC, and its midpoint is the midpoint of AO. The latter projects to the midpoint of OH on BC. Thus the two perpendicular bisectors coincide. W lies on that line since WO=WH."]
@view chords [layers=main,-ring,-sides,shown,-initial,-maincircle,-finish,-hex,centres,chords,height] [viewport=-0.2,2.4,26] [frame=370,420] [ask="The lines WU,WV are mirror images. What symmetry does this give the common chords HX,HY?"] [note="The common chords are perpendicular to WU and WV. Thus their directions are reflected in the bisector of OH. For unoriented lines this gives the same reflected directions as reflection across BC. Both pass through H, so HX and HY are mirror images across BC."]
@view angles [layers=main,-ring,-sides,shown,initial,-maincircle,finish,-hex,-centres,chords,height] [viewport=-0.2,2.4,26] [frame=370,420] [ask="Since HX and HY reflect across BC, which two cyclic quadrilaterals give ∠XAB=∠YAC? Why are supplementary angles safe?"] [note="Modulo 180°, ∠XAB=∠XHB=∠CHY=∠CAY by the two diameter circles and the reflection. The ordinary angles at A are acute or zero because AXB and AYC are right triangles when nondegenerate. Thus their magnitudes agree. Isolated auxiliary coincidences follow by continuity where the named objects exist."]
# A circle through the midpoint and two second intersections
# Source: https://nttuan.org/2026/03/26/vietnamtst2026/

B = (-4, 0)
C = (4, 0)
A = (-1.15, 4.55)
abc = polygon(A, B, C)

O = midpoint(B, C) [label_angle=30, label_dist=7]
w = circle(O, B) [color=gray]
u_1 = diameter_circle(A, O) [hidden]
E = intersect(w, u_1, same_side(B, line(A, O))) [layers=ring]
F = intersect(w, u_1, other(E)) [label_angle=15, label_dist=11, layers=ring]
K = intersect(ray(A, E), line(B, C)) [layers=sides]
L = intersect(ray(A, F), line(B, C)) [layers=sides]
kl = segment(K, L) [layers=sides]
ak = segment(A, K) [layers=sides]
al = segment(A, L) [layers=sides]
kf = segment(K, F) [color=blue, layers=sides]
le = segment(L, E) [color=teal, layers=sides]
M = intersect(line(K, F), w, other(F)) [label_angle=345, label_dist=14, layers=ring]
N = intersect(line(L, E), w, other(E)) [label_angle=20, label_dist=13, layers=ring]
u = circumcircle(M, O, N) [color=purple, layers=maincircle]
v = diameter_circle(A, B) [color=blue, layers=initial]
s = diameter_circle(A, C) [color=teal, layers=initial]
H = foot(A, line(B, C)) [color=orange, layers=height]
X = intersect(u, v, other(H)) [layers=shown]
Y = intersect(u, s, other(H)) [layers=shown]
ax = segment(A, X) [color=blue, layers=finish]
ay = segment(A, Y) [color=teal, layers=finish]

G = intersect(line(E, F), line(B, C)) [color=orange, layers=hex]
eg = segment(E, G) [color=orange, layers=hex]
fg = segment(F, G) [color=orange, layers=hex]
gm = segment(G, N) [color=purple, layers=hex]
claim collinear(G, M, N)

U = midpoint(A, B) [color=blue, layers=centres]
V = midpoint(A, C) [color=teal, layers=centres]
W = center(u) [color=purple, layers=centres]
s0 = perp_bisector(O, H) [color=orange, dash=dashed, layers=centres]
wu = segment(W, U) [color=blue, layers=centres]
wv = segment(W, V) [color=teal, layers=centres]
claim on(W, s0)
claim WU = WV

hx = segment(H, X) [color=blue, layers=chords]
hy = segment(H, Y) [color=teal, layers=chords]
claim perpendicular(wu, hx)
claim perpendicular(wv, hy)
claim angle(X, A, B) = angle(Y, A, C)

ah = segment(A, H) [color=orange, layers=height]
claim on(H, u)
