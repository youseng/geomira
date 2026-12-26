@version 2
@writeup "## APMO 2016 P3\n\nLet $AB$ and $AC$ be two distinct rays not lying on the same line, and let $\\omega$ be a circle with center $O$ that is tangent to ray $AC$ at $E$ and ray $AB$ at $F$. Let $R$ be a point on segment $EF$. The line through $O$ parallel to $EF$ intersects line $AB$ at $P$. Let $N$ be the intersection of lines $PR$ and $AC$, and let $M$ be the intersection of line $AB$ and the line through $R$ parallel to $AC$. Prove that line $MN$ is tangent to $\\omega$.\n"
@title "APMO 2016 P3 · Find the excircle hidden by the chord"
@layer slice [visible=false]
@layer cut [visible=false]
@layer normal [visible=false]
@layer triangleSides [visible=false]
@layer touch [visible=false]
@view aim [layers=main,-slice,-cut,-normal,-triangleSides,-touch] [ask="First take R inside EF. If M and N are before the contact points on the two rays, what role would ω play for AMN?"] [note="It would be the excircle opposite A. Scale AF = AE to 1. The tangent length from A to that excircle is the semiperimeter of AMN. Try proving that the semiperimeter is 1."]
@view parameter [layers=main,slice,-cut,-normal,-triangleSides,-touch] [ask="Call AM = m and AN = n. Because MR is parallel to AE, what are the coordinates of R using unit axes AF and AE?"] [note="In the oblique basis of unit vectors along AF and AE, let A be the origin. Then F = (1,0), E = (0,1). The line through M parallel to AE fixes the first coordinate, so R = (m,1−m), with 0 < m < 1."]
@view intercept [layers=main,slice,cut,-normal,-triangleSides,-touch] [ask="Let p = AP. Write the intercept equation of PN at R. What relation must m,n,p satisfy?"] [note="The straight line through (p,0) and (0,n) has x/p + y/n = 1. Thus m/p + (1−m)/n = 1, or 1−m−n + mn/p = 0. We need p in terms of the angle at A."]
@view projection [layers=main,-slice,-cut,normal,-triangleSides,-touch] [ask="Let θ be half the angle at A. Why is OP perpendicular to AO? Compare the two right triangles AFO and AOP."] [note="AE = AF and OE = OF, so AO is perpendicular to EF and hence to OP. From AF = 1 we have AO = 1/cos θ and p = AP = AO/cos θ = 1/cos² θ. Thus p > 1 and n = p(1−m)/(p−m) lies strictly between 0 and 1."]
@view length [layers=main,-slice,cut,-normal,triangleSides,-touch] [ask="Compare MN² from the cosine rule with (2−m−n)². Can the intercept equation make the difference vanish?"] [note="Subtracting m² + n² − 2mn cos(2θ) from (2−m−n)² gives 4(1−m−n + mn cos² θ) = 0. Both lengths are positive, so MN = 2−m−n and the semiperimeter is 1."]
@view identify [layers=main,-slice,-cut,-normal,triangleSides,touch] [ask="What identifies ω uniquely as the excircle of AMN? Do the two endpoints of EF require the same argument?"] [note="The A-excircle touches the rays at distance 1 from A by equal tangent lengths. Those points are F and E, and their normals determine O. Hence MN is tangent. At R = E we have M = A, N = E. At R = F we get M = F, N = A. These give the two original tangents."]
# A chord of contact and two parallels

A = (-5, 0)
B = (5, 0)
C = (0, 8)
b = ray(A, B)
c = ray(A, C)
O = on(ray(A, incenter(A, B, C)), 4/5)
E = foot(O, A, C)
F = foot(O, A, B)
ω = circle(O, E) [color=blue, label="ω"]
s_1 = segment(E, F) [color=teal]
R = on(segment(E, F), 2/3)
h = parallel(O, line(E, F)) [color=gray]
P = intersect(h, line(A, B))
g = line(P, R) [color=gray]
N = intersect(g, line(A, C)) [label_angle=200, label_dist=12]
k = parallel(R, line(A, C)) [color=teal, dash=dashed]
M = intersect(k, line(A, B)) [label_angle=335, label_dist=11]
m = line(M, N) [color=purple]

ar = segment(A, R) [color=teal, layers=slice]
mf = segment(M, F) [color=orange, layers=slice]

ap = segment(A, P) [color=blue, layers=cut]
pn = segment(P, N) [color=purple, layers=cut]

of = segment(O, F) [color=orange, layers=normal]
ao = segment(A, O) [color=orange, layers=normal]
op = segment(O, P) [color=orange, layers=normal]

tri = polygon(A, M, N) [color=purple, layers=triangleSides]

T = foot(O, M, N) [color=orange, layers=touch]
ot = segment(O, T) [color=orange, layers=touch]

claim AE = AF
claim OT = OF
claim on(T, ω)
claim tangent(m, ω)
