@version 2
@writeup "## Vietnam TST 2018 P6\n\nLet $ABC$ be an acute triangle inscribed in $(O)$ and let $(J)$ be the $A$-excircle of the triangle. Let $D$, $E$, $F$ be the points of tangency of $(J)$ with $BC$, $CA$, $AB$, respectively.\n\na) Let $L$ be the midpoint of $BC$. The circle with diameter $LJ$ meets $DE$, $DF$ at $K$, $H$. Prove that $(BDK)$ and $(CDH)$ intersect on $(J)$.\n\nb) Suppose $EF$ meets $BC$ at $G$ and $GJ$ meets $AB$, $AC$ at $M$, $N$, respectively. Let $P$, $Q$ be points on $JB$, $JC$ such that $\\angle PAB=\\angle QAC=90^\\circ$. Let $T$ be the intersection of $PM$, $QN$ and $S$ the midpoint of the major arc $BC$ of $(O)$. Let $I$ be the incenter of triangle $ABC$. Prove that $SI$ meets $AT$ at a point on $(O)$.\n"
@title "Vietnam TST 2018 P6 · Find a common chord and a reciprocal slope"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer contacts [visible=false]
@layer result [visible=false]
@layer first [visible=false]
@layer circle [visible=false]
@layer goal [visible=false]
@view read [layers=main,part_a,-part_b,-contacts,-result,-first,-circle,-goal] [viewport=0,0,14] [frame=350,405] [ask="Take D=(0,0), J=(0,1), B=(−b,0), C=(c,0), L=(l,0). What are the equations of DE,DF and the diameter circle?"] [note="The contact chord DE is the polar of C, so (x,y−1)·(c,−1)=1 gives y=cx. Likewise DF is y=−bx. The diameter circle has equation x²+y²=lx+y."]
@view radical [layers=main,part_a,-part_b,contacts,-result,-first,-circle,-goal] [viewport=0,0,14] [frame=350,405] [ask="Write (BDK) as x²+y²+bx+uy=0. What does K give for u? Compare the radical axes with the excircle."] [note="Substitute y=cx and x²+y²=lx+y to get u=−1−(l+b)/c. Likewise (CDH) has linear terms −cx+(−1+(l−c)/b)y. Subtract the excircle equation x²+y²−2y=0. Both axes are bcx+(c−l−b)y=0."]
@view second [layers=main,part_a,-part_b,contacts,result,-first,-circle,-goal] [viewport=0,0,14] [frame=350,405] [ask="Why is there a second point W on this common chord? What if L moved on BC?"] [note="The line through D is not the tangent y=0 since bc≠0. Its other meet with the excircle is on both circles. The argument did not use the midpoint property, so any L on BC works whenever the circles are defined."]
@view switch [layers=main,-part_a,part_b,-contacts,-result,-first,-circle,-goal] [viewport=3.5,0,8.5] [frame=390,420] [ask="Reset A=(0,0), J=(1,0), B=(u,tu), C=(v,−tv). Write w=1/(1+t²), s=u+v,r=uv,d=u−v. Why is w=s−r?"] [note="EF is x=w by projection. The line BC has equation sx−dy/t=2r. Its distance from J equals the exradius t√w, hence (s−2r)²=w(t²s²+d²)=s²−4wr. Cancel 4r to obtain w=s−r. In particular 0<u,v<w<1 since F,E are beyond B,C."]
@view slope [layers=main,-part_a,part_b,-contacts,-result,first,-circle,-goal] [viewport=3.5,0,8.5] [frame=390,420] [ask="Put g=slope JG and write P=(p,−p/t), Q=(q,q/t). Why does tg=(p+q)/(q−p)?"] [note="At G we have x=w and y=t(sw−2r)/d, so g=(2r−sw)/(tdw). Intersect JB with y=−x/t to get p=−u(1−v)/v, using 1−w=(1−u)(1−v). Similarly q=−v(1−u)/u. Then (p+q)/(q−p)=(2r−sw)/(dw). The construction of G requires d≠0."]
@view cross [layers=main,-part_a,part_b,-contacts,-result,first,-circle,-goal] [viewport=3.5,0,8.5] [frame=390,420] [ask="Write M=(m,tm), N=(n,−tn). Since 1/m=1−t/g, 1/n=1+t/g, how can the two lines through T give slope AT?"] [note="PM has equation (x+ty)/m+(t²x−ty)/p=1+t². For QN change t to −t and m,p to n,q. Subtraction and division by t yield 2(y−x/g)+tx(1/p−1/q)−y(1/p+1/q)=0. Use tg=(p+q)/(q−p) to get (2−1/p−1/q)(y−x/g)=0. Since p,q<0, slope AT is 1/g."]
@view chord [layers=main,-part_a,part_b,-contacts,-result,-first,circle,-goal] [viewport=3.5,0,8.5] [frame=390,420] [ask="Let R be the other meet of SI with (O). We have O=(s/(4w),d/(4tw)). Why is dir AR=dir AO+dir SI modulo 180°?"] [note="The centre formula follows by dotting O with B,C. The second bisector hit through A is the minor arc midpoint of BC. Its antipode S=(0,d/(2tw)) lies on the external bisector, so AS is vertical. The tangent-chord theorem gives dir AR=dir tangent at A−dir AS+dir SR=dir AO+dir SI."]
@view check [layers=main,-part_a,part_b,-contacts,-result,-first,-circle,goal] [viewport=3.5,0,8.5] [frame=390,420] [ask="As BC=(s−2r)/√w, the bisector formula gives AI/AJ=r/w. Can you check the predicted slope 1/g?"] [note="The ratio is (AB+AC−BC)/(AB+AC+BC)=r/w. Thus the slopes of AO and SI are d/(ts) and −d/(2tr). Adding their angles gives slope AR=td(2r−s)/(2rst²+d²). Now w(2rst²+d²)=(2r−s)(2r−sw) by w=s−r and d²=s²−4r. This proves slope AR=tdw/(2r−sw)=1/g."]
# An excircle and the midpoint of the major arc
# Source: https://diendantoanhoc.org/topic/181155-vn-tst-2018/

# English translation of the Vietnamese text.

# In Layers, switch between part_a and part_b for the two figures.

B = (-4, 0)
C = (4, 0)
A = (-2, 10) [label_angle=145, label_dist=11]
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [layers=part_a]
w = circle(O, A) [color=gray]
J = excenter(A, B, C)
D = foot(J, line(B, C)) [label_angle=312, label_dist=10, layers=part_a]
E = foot(J, line(C, A)) [label_angle=95, label_dist=10]
F = foot(J, line(A, B)) [label_angle=180, label_dist=10]
j = circle(J, D) [color=teal]
bf = segment(B, F)
ce = segment(C, E)
L = midpoint(B, C) [label_angle=135, label_dist=11, layers=part_a]
u = diameter_circle(L, J) [color=blue, layers=part_a]
lj = segment(L, J) [color=blue, dash=dashed, layers=part_a]
K = intersect(line(D, E), u, other(D)) [layers=part_a]
H = intersect(line(D, F), u, other(D)) [layers=part_a]
de = segment(D, E) [color=gray, layers=part_a]
df = segment(D, F) [color=gray, layers=part_a]
v = circumcircle(B, D, K) [color=purple, layers=part_a]
z = circumcircle(C, D, H) [color=purple, layers=part_a]
W = intersect(v, z, other(D)) [color=purple, layers=result]
G = intersect(line(E, F), line(B, C)) [layers=part_b]
fg = segment(F, G) [color=gray, layers=part_b]
cg = segment(C, G) [layers=part_b]
gj = line(G, J) [color=gray, layers=part_b]
M = intersect(gj, line(A, B)) [label_angle=255, label_dist=11, layers=part_b]
N = intersect(gj, line(A, C)) [label_angle=310, label_dist=11, layers=part_b]
fm = segment(F, M) [layers=part_b]
en = segment(E, N) [layers=part_b]
P = intersect(line(J, B), perp(A, line(A, B))) [layers=part_b]
Q = intersect(line(J, C), perp(A, line(A, C))) [layers=part_b]
jp = segment(J, P) [color=gray, layers=part_b]
jq = segment(J, Q) [color=gray, layers=part_b]
ap = segment(A, P) [color=gray, layers=part_b]
aq = segment(A, Q) [color=gray, layers=part_b]
T = intersect(line(P, M), line(Q, N)) [layers=part_b]
pt = segment(P, T) [color=blue, layers=part_b]
qt = segment(Q, T) [color=blue, layers=part_b]
S = intersect(perp_bisector(B, C), w, same_side(A, line(B, C))) [label_angle=60, label_dist=11, layers=part_b]
I = incenter(A, B, C) [label_angle=185, label_dist=10, layers=part_b]
i = incircle(A, B, C) [color=teal, layers=part_b]
si = line(S, I) [color=purple, layers=part_b]
at = line(A, T) [color=purple, layers=goal]
R = intersect(si, at) [color=purple, label_angle=210, label_dist=10, layers=goal]

jk = segment(J, K) [color=orange, layers=contacts]
jh = segment(J, H) [color=orange, layers=contacts]
axis = radical_axis(v, j) [color=purple, layers=contacts]

claim on(W, j)
claim on(W, axis)

aj = line(A, J) [color=orange, layers=first]
claim perpendicular(aj, fg)

O2 = circumcenter(A, B, C) [label="O", color=orange, label_angle=20, label_dist=10, layers=circle]
ao = segment(A, O2) [color=orange, layers=circle]
as1 = segment(A, S) [color=orange, layers=circle]
tga = tangent(A, w) [color=orange, layers=circle]
R1 = intersect(si, w, other(S)) [label="R", color=orange, layers=circle]
ar = segment(A, R1) [color=teal, layers=circle]
claim perpendicular(as1, line(A, J))

claim on(R, w)
