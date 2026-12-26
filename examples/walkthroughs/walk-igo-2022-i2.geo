@version 2
@writeup "## IGO 2022 Intermediate P2\n\nTwo circles $\\omega_1$ and $\\omega_2$ with equal radius intersect at two points $E$ and $X$. Arbitrary points $C, D$ lies on $\\omega_1, \\omega_2$. Parallel lines to $XC, XD$ from $E$ intersect $\\omega_2, \\omega_1$ at $A, B$, respectively. Suppose that $CD$ intersect $\\omega_1, \\omega_2$ again at $P, Q$, respectively. Prove that $ABPQ$ is concyclic.\n"
@title "IGO 2022 Intermediate P2 · A half-turn and two chord midpoints"
@layer centres [visible=false]
@layer turn [visible=false]
@layer pairs [visible=false]
@layer feet [visible=false]
@layer pairmid [visible=false]
@layer axis [visible=false]
@layer circle [visible=false]
@view start [layers=main,-centres,-turn,-pairs,-feet,-pairmid,-axis,-circle] [ask="What symmetry could exchange the two equal circles and at the same time take X to E?"] [note="Let U,V be the two centres and H the midpoint of EX. Both centres are on the perpendicular bisector of the common chord. Since EU = EV, the midpoint of UV lies on EX as well. Thus H bisects both segments and a half-turn about H exchanges the circles."]
@view turn [layers=main,centres,turn,-pairs,-feet,-pairmid,-axis,-circle] [ask="A half-turn about H, the midpoint of EX, swaps the circles. Which point must be the image of C? Where does D go?"] [note="Line XC maps to the parallel through E. The image of C is on the second circle and distinct from E, hence it is A. Likewise the image of D is B. Thus AB is the image of CD, so the two lines are parallel in the pictured case."]
@view project [layers=main,centres,turn,pairs,feet,-pairmid,-axis,-circle] [ask="Project H to Z on CD. Take signed coordinates c,d,p,q there with origin Z. What are the coordinates of the feet from U,V?"] [note="The foot from U bisects chord CP, giving (c+p)/2, and the foot from V bisects DQ, giving (d+q)/2. Projection preserves the midpoint H of UV, so the two coordinates add to zero. Therefore p+q = −(c+d)."]
@view balance [layers=main,-centres,turn,-pairs,feet,pairmid,-axis,-circle] [ask="Since p+q = −(c+d), how are the midpoints K of PQ and S of CD related to Z? Where is the midpoint R of AB?"] [note="The signed coordinates of K and S are opposites, so Z bisects SK. The half-turn takes S to R, so H bisects SR. The two midpoint relations let us compare RK to the perpendicular HZ."]
@view axis [layers=main,-centres,turn,pairs,-feet,pairmid,axis,-circle] [ask="Z and H bisect SK and SR. Why is RK a common perpendicular bisector of AB and PQ?"] [note="As vectors KR = 2ZH by subtraction, valid even if S = K. For H off CD this gives RK perpendicular to CD and hence to AB. It passes through both midpoints R and K. Now try to locate a point on this axis equidistant from A and P."]
@view circle [layers=main,-centres,-turn,pairs,-feet,pairmid,axis,circle] [ask="The centre of the circle through A,B,P lies on RK. Why does Q lie on this circle too? What if CD goes through H?"] [note="When H is off CD, P is off AB and this circle exists. Its centre O lies on the perpendicular bisector RK of AB, so OP = OQ as well. If CD passes through H then the half-turn takes CD to itself, so AB and CD coincide. Check what this means for the named points."]
@view check [layers=main,centres,turn,pairs,-feet,-pairmid,-axis,-circle] [ask="Which coincidences must be excluded when CD passes through H? Can the four requested points then be distinct but collinear?"] [note="On the common line A must be D or Q, and B must be C or P. The usual distinct-point reading excludes this. If coincidences of other labels are allowed, take U = (−1,0), V = (1,0), radius √5 and E,X = (0,±2). Put C = (√5−1,0), D = (1−√5,0). Then A = D and B = C, whereas P = (−1−√5,0) and Q = (1+√5,0). Thus A,B,P,Q are distinct but collinear, so the unrestricted reading fails."]
# Parallel chords of two circles of equal radius

U = (-1.8, 0) [layers=centres]
V = (1.8, 0) [layers=centres]
ω_1 = circle(U, 4) [color=blue, label="ω_1"]
ω_2 = circle(V, 4) [color=teal, label="ω_2"]
E = intersect(ω_1, ω_2, orient(+))
X = intersect(ω_1, ω_2, orient(-))
C = on(ω_1, 5)
D = on(ω_2, 333)
xc = segment(X, C) [color=blue]
xd = segment(X, D) [color=teal]
A = intersect(ω_2, parallel(E, xc), other(E))
B = intersect(ω_1, parallel(E, xd), other(E))
ea = segment(E, A) [color=blue]
eb = segment(E, B) [color=teal]
cd = line(C, D)
P = intersect(cd, ω_1, other(C))
Q = intersect(cd, ω_2, other(D)) [label_angle=190, label_dist=12]

H = midpoint(E, X) [color=orange, layers=turn]
ex = segment(E, X) [color=gray, dash=dashed, layers=turn]
uv = segment(U, V) [color=orange, width=2, layers=turn]

ca = segment(C, A) [color=blue, width=2, layers=pairs]
db = segment(D, B) [color=teal, width=2, layers=pairs]
ab = segment(A, B) [color=orange, width=2, layers=pairs]

Z = foot(H, cd) [color=orange, layers=feet]
hz = segment(H, Z) [color=orange, width=2, layers=feet]
ui = segment(U, midpoint(C, P)) [color=blue, width=2, layers=feet]
vj = segment(V, midpoint(D, Q)) [color=teal, width=2, layers=feet]

S = midpoint(C, D) [color=purple, layers=pairmid]
K = midpoint(P, Q) [color=purple, layers=pairmid]
sk = segment(S, K) [color=purple, width=2, layers=pairmid]

R = midpoint(A, B) [color=orange, layers=axis]
sr = segment(S, R) [color=orange, dash=dashed, layers=axis]
rk = line(R, K) [color=purple, dash=dashed, layers=axis]

O = circumcenter(A, B, P) [color=purple, layers=circle]
ring = circle(O, A) [color=purple, layers=circle]
op = segment(O, P) [color=teal, layers=circle]
oa = segment(O, A) [color=teal, layers=circle]
