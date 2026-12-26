@version 2
@writeup "## Vietnam TST 2019 P5\n\nGiven a scalene triangle $ABC$ inscribed in the circle $(O)$. Let $(I)$ be its incircle and $BI,CI$ cut $AC,AB$ at $E,F$ respectively. A circle passes through $E$ and touches $OB$ at $B$ cuts $(O)$ again at $M$. Similarly, a circle passes through $F$ and touches $OC$ at $C$ cuts $(O)$ again at $N$. $ME,NF$ cut $(O)$ again at $P,Q$. Let $K$ be the intersection of $EF$ and $BC$ and let $PQ$ cuts $BC$ and $EF$ at $G,H$, respectively. Show that the median correspond to $G$ of the triangle $GHK$ is perpendicular to $IO$.\n"
@title "Vietnam TST 2019 P5 · Reflect a vector to locate the median"
@layer tangent_circles [visible=true]
@layer opposite [visible=false]
@layer axis [visible=false]
@layer reflect [visible=false]
@layer normals [visible=false]
@layer goal [visible=false]
@view read [layers=main,tangent_circles,-opposite,-axis,-reflect,-normals,-goal] [viewport=-6,4.8,14] [frame=370,395] [ask="Let U be the second point of BI on (O). How does the tangent at B of (BEM) compare the directions MP and BM?"] [note="The tangent-chord theorem on (BEM) gives dir MP−dir BM=dir BE−dir BO modulo 180°. On (O), a chord direction is half the sum of the radial arguments plus 90°. Write θ with a subscript for a radial argument."]
@view arc [layers=main,tangent_circles,opposite,-axis,-reflect,-normals,-goal] [viewport=-6,4.8,14] [frame=370,395] [ask="Thus (θₚ−θᵦ)/2=(θᵤ−θᵦ)/2+90° modulo 180°. What does this identify about P and Q?"] [note="P is antipodal to U, the midpoint of the arc AC missing B. Likewise Q is antipodal to V, the midpoint of the arc AB missing C. This characterisation works for obtuse angles too."]
@view axes [layers=main,-tangent_circles,opposite,axis,-reflect,-normals,-goal] [viewport=-6,4.8,14] [frame=370,395] [ask="Set A at zero and B=c(p,q), C=b(p,−q) with p,q>0, p²+q²=1. Why is PQ perpendicular to AI?"] [note="The radius OP is perpendicular to AC towards the half-plane containing B, so its vector is R(q,p), with R the circumradius. Likewise OQ is R(q,−p). Thus PQ is vertical and AI horizontal."]
@view target [layers=main,-tangent_circles,-opposite,-axis,reflect,-normals,-goal] [viewport=-6,4.8,14] [frame=370,395] [ask="Let W be the second hit of AI on (O), and X the reflection of I in W. How could OX⊥EF help us?"] [note="Put u=W−O, v=I−W, k=K−G and h=H−G. Then u⊥k since W is an arc midpoint of BC. Also v⊥h since AI⊥PQ. Now X−O=u−v, so (X−O)·(K−H)=−(u+v)·(k+h). This last dot product tests the median against OI."]
@view point [layers=main,-tangent_circles,-opposite,-axis,reflect,normals,-goal] [viewport=-6,4.8,14] [frame=370,395] [ask="Write a=BC. The circumcentre is O=((b+c)/(4p),(c−b)/(4q)). What are the coordinates of W,I and X?"] [note="Intersect the x-axis with the circle to get W=((b+c)/(2p),0). Incentre weights a,b,c give I=(2bcp/(a+b+c),0). Hence X=(2bcp/(b+c−a),0) using (b+c)²−a²=4bcp²."]
@view perpendicular [layers=main,-tangent_circles,-opposite,-axis,reflect,normals,-goal] [viewport=-6,4.8,14] [frame=370,395] [ask="Use AE=bc/(a+c), AF=bc/(a+b). Why is EF perpendicular to OX?"] [note="The angle bisector theorem gives those lengths. Thus E−F is proportional to d=((b−c)p,−(2a+b+c)q). We obtain O·d=(b−c)(a+b+c)/2 and X·d=2bcp²(b−c)/(b+c−a). These coincide by the same cosine-law identity."]
@view check [layers=main,-tangent_circles,-opposite,-axis,-reflect,-normals,goal] [viewport=-6,4.8,14] [frame=370,395] [ask="Let J be the midpoint of HK. Why did reflecting I make the sum K+H appear in the proof?"] [note="The reflection changes u+v into u−v. Since the pure products u·k and v·h vanish, (u−v)·(k−h)=0 forces (u+v)·(k+h)=0. This reads (I−O)·2(J−G)=0. Thus the median GJ is perpendicular to IO."]
# Two circles tangent to radii and a median
# Source: https://artofproblemsolving.com/community/c6h1812767p12082667

B = (-3, -1) [label_angle=300, label_dist=18]
C = (3, 1)
A = (-10.25, 5.375)
abc = polygon(A, B, C)

O = circumcenter(A, B, C) [label_angle=180, label_dist=8]
w = circle(O, A) [color=gray]
I = incenter(A, B, C) [label_angle=335, label_dist=6]
i = incircle(A, B, C) [color=gray]
E = intersect(line(B, I), segment(A, C)) [label_angle=20, label_dist=14]
F = intersect(line(C, I), segment(A, B)) [label_angle=170, label_dist=13]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
ob = segment(O, B) [color=gray, dash=dashed]
oc = segment(O, C) [color=gray, dash=dashed]
# Show tangent_circles in Layers to inspect the two larger circles.
U = intersect(perp(B, line(O, B)), perp_bisector(B, E)) [hidden]
V = intersect(perp(C, line(O, C)), perp_bisector(C, F)) [hidden]
u = circle(U, B) [color=blue, layers=tangent_circles]
v = circle(V, C) [color=teal, layers=tangent_circles]
M = intersect(u, w, other(B))
N = intersect(v, w, other(C)) [label_angle=215, label_dist=10]
P = intersect(line(M, E), w, other(M)) [label_angle=10, label_dist=8]
Q = intersect(line(N, F), w, other(N))
mp = segment(M, P) [color=blue]
nq = segment(N, Q) [color=teal]
K = intersect(line(E, F), line(B, C))
G = intersect(line(P, Q), line(B, C)) [label_angle=300, label_dist=8]
H = intersect(line(P, Q), line(E, F)) [label_angle=115, label_dist=27]
kc = segment(K, C)
ke = segment(K, E)
gq = segment(G, Q) [color=gray]
J = midpoint(H, K) [color=purple, layers=goal]
gj = segment(G, J) [color=purple, layers=goal]
io = line(I, O) [color=purple, layers=goal]

U1 = intersect(line(B, I), w, other(B)) [label="U", color=blue, layers=opposite]
V1 = intersect(line(C, I), w, other(C)) [label="V", color=teal, layers=opposite]
pu = segment(P, U1) [color=blue, layers=opposite]
qv = segment(Q, V1) [color=teal, layers=opposite]
claim on(O, pu)
claim on(O, qv)

ai = line(A, I) [color=orange, layers=axis]
claim perpendicular(ai, gq)

W = intersect(line(A, I), w, other(A)) [color=orange, layers=reflect]
X = reflect(I, W) [color=orange, layers=reflect]
ax = segment(A, X) [color=orange, layers=reflect]
ow = segment(O, W) [color=orange, layers=reflect]
claim perpendicular(ow, kc)
claim IW = WX

ox = line(O, X) [color=purple, layers=normals]
claim perpendicular(ox, ke)

claim perpendicular(gj, io)
