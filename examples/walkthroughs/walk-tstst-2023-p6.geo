@version 2
@writeup "## USA TSTST 2023 P6\n\nLet $ABC$ be a scalene triangle and let $P$ and $Q$ be two distinct points in its interior. Suppose that the angle bisectors of $\\angle PAQ, \\angle PBQ$, and $\\angle PCQ$ are the altitudes of triangle $ABC$. Prove that the midpoint of $\\overline{PQ}$ lies on the Euler line of $ABC$.\n\n(The Euler line is the line through the circumcenter and orthocenter of a triangle.)\n"
@title "USA TSTST 2023 P6 · Let the three altitude conditions cancel"
@layer rays [visible=true]
@layer line [visible=false]
@layer radius [visible=false]
@layer offset [visible=false]
@view read [layers=main,rays,-line,-radius,-offset] [ask="The three bisectors are altitudes. On the unit circumcircle with centre O, how can a product encode one bisected angle?"] [note="Write a,b,c,p,q for the complex coordinates. Each altitude points into the triangle, so ABC is acute and H is interior. For example the product (p−a)(q−a) has argument twice the direction of AH. Thus its quotient by (h−a)² is real."]
@view altitude [layers=main,-rays,-line,radius,-offset] [ask="On the unit circle h=a+b+c. Which simple complex number has the direction of (h−a)²?"] [note="Indeed (b+c)/(b−c) is purely imaginary, proving the altitude formula cyclically. Since conjugation sends b,c to their reciprocals, (h−a)/(h̄−ā)=(b+c)/(1/b+1/c)=bc. Thus (h−a)²=bc |h−a|²."]
@view expand [layers=main,-rays,-line,-radius,offset] [ask="Put x=p−h, y=q−h. Expand (x+h−a)(y+h−a)/(bc), which is real. Which terms survive in its imaginary part?"] [note="The constant term |h−a|² is real. Also (h−a)/(bc)=h̄−ā and 1/(bc)=a/(abc). Hence axy/(abc)+(x+y)(h̄−ā) is real. The other vertices give identical formulas with b or c replacing a and abc unchanged."]
@view weights [layers=main,-rays,-line,radius,offset] [ask="For a,b,c we know axy/(abc)+(x+y)(h̄−ā) is real. Which real weights cancel the terms in both a and ā?"] [note="Take the barycentric coordinates u,v,w of O. They sum to one and ua+vb+wc=0. Their conjugate combination vanishes too. Taking this weighted sum of the three real expressions leaves the real number (x+y)h̄."]
@view line [layers=main,-rays,line,-radius,offset] [ask="Since (x+y)h̄ is real, which two vectors are parallel? Why can we divide by h?"] [note="Scalene ABC has H≠O, since equality would make each altitude a perpendicular bisector. Thus (x+y)/h is real. The vector from H to M is (x+y)/2, so M lies on OH, including the case M=H."]
@view check [layers=main,-rays,line,radius,-offset] [ask="The weighted sum put M on OH. Would the cancellation work if O had a negative barycentric coordinate?"] [note="Yes. Only real coefficients summing to one were used. The altitude hypotheses themselves force an acute triangle here, but the cancellation argument works just as well for signed weights."]
# Three altitudes as angle bisectors
# Source: https://web.evanchen.cc/exams/TSTST-2023.pdf

A = (-1, 5.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C) [label_angle=0, label_dist=18]
O = circumcenter(A, B, C)
e = line(O, H) [color=purple, layers=line]
a = segment(A, foot(A, B, C)) [color=gray, dash=dashed]
b = segment(B, foot(B, C, A)) [color=gray, dash=dashed]
c = segment(C, foot(C, A, B)) [color=gray, dash=dashed]

t = param(0.15, 0.72, 0.44)
U = intersect(reflect(line(B, A), line(B, H)), reflect(line(C, A), line(C, H))) [hidden]
V = divide(H, midpoint(A, U), t) [hidden]
J = spiral(V, H, A, H, V) [hidden]
K = translate(J, divide(H, U, t), H) [hidden]
W = intersect(bisector(A, H, K), circle(H, sqrt(dist(H, A)*dist(H, K))), near(A)) [hidden]
P = translate(V, H, W)
Q = reflect(P, V)
ap = segment(A, P) [color=blue, layers=rays]
bp = segment(B, P) [color=blue, layers=rays]
cp = segment(C, P) [color=blue, layers=rays]
aq = segment(A, Q) [color=teal, layers=rays]
bq = segment(B, Q) [color=teal, layers=rays]
cq = segment(C, Q) [color=teal, layers=rays]
pq = segment(P, Q)
M = midpoint(P, Q) [label_angle=27, label_dist=22]

circ = circumcircle(A, B, C) [color=gray, layers=radius]
oa = segment(O, A) [color=purple, layers=radius]
ob = segment(O, B) [color=purple, layers=radius]
oc = segment(O, C) [color=purple, layers=radius]
claim OA = OB
claim OB = OC

hp = segment(H, P) [color=blue, layers=offset]
hq = segment(H, Q) [color=teal, layers=offset]
hm = segment(H, M) [color=orange, layers=offset]
claim MP = MQ
claim on(M, e)
