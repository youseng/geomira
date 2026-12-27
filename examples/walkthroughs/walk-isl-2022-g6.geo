@version 2
@writeup "## ISL 2022 G6\n\nIn an acute-angled triangle $ABC$, point $H$ is the foot of the altitude from $A$. Let $P$ be a moving point such that the bisectors $k$ and $\\ell$ of angles $PBC$ and $PCB$, respectively, intersect each other on the line segment $AH$. Let $k$ and $AC$ meet at $E$, let $\\ell$ and $AB$ meet at $F$, and let $EF$ and $AH$ meet at $Q$.\n\nProve that, as $P$ varies, the line $PQ$ passes through a fixed point.\n"
@title "ISL 2022 G6 · A moving point with a fixed twin"
@layer mirror [visible=false]
@layer axes [visible=false]
@layer ray [visible=false]
@layer other [visible=false]
@layer fixed [visible=false]
@layer trace [visible=false]
@view read [layers=main,-mirror,-axes,-ray,-other,-fixed,-trace] [ask="M is the intersection of the bisectors. If M replaces P as the moving input, how would you recover P?"] [note="M is the incenter of PBC. Reflect BC across BM and CM. The reflected lines meet at P. Move M a little on AH and reset. A fixed point of the family is easier to spot if we run this same construction at another height."]
@view twin [layers=main,mirror,-axes,-ray,-other,fixed,-trace] [ask="Use A in place of M. The reflected lines now meet at a fixed K. Why is it reasonable to test K on PQ?"] [note="A and M lie on the same altitude. The line EF uses both heights symmetrically, since swapping A with M interchanges E and F. Seek a symmetric expression for the intercept of PK on AH."]
@view axes [layers=main,-mirror,axes,-ray,-other,-fixed,-trace] [ask="Take H as origin, B = (−u,0), C = (v,0), A = (0,a), M = (0,m). At E, add y/a = 1 − x/v to y/m = 1 + x/u. What happens at F?"] [note="F gives y/a = 1 + x/u and y/m = 1 − x/v. Thus both points satisfy y(1/a + 1/m) = 2 + x(1/u − 1/v), the line EF. Its intercept is Q = (0, 2am/(a + m))."]
@view reflect [layers=main,-mirror,axes,ray,-other,-fixed,-trace] [ask="Q has height 2am/(a + m). For height t, find the reflected line at B without dividing by a slope. Which vector doubles the angle?"] [note="The direction (u,t) makes the angle to be doubled with the horizontal. The double-angle vector is (u² − t², 2ut), so the reflected line satisfies (u² − t²)y = 2ut(x + u). At C the direction to use is (v² − t², −2vt)."]
@view add [layers=main,-mirror,axes,ray,other,-fixed,-trace] [ask="Divide the two reflected equations by u and v, then add. Where is their intersection R(t) if w = uv and d = u − v?"] [note="The second equation is (v² − t²)y = 2vt(v − x). The x terms cancel on addition, giving y = 2wt/(w − t²). Substitute to get x = dt²/(w − t²). Here m² < w since ∠BMC > 90°, while a² > w since ∠BAC < 90°."]
@view line [layers=main,mirror,-axes,-ray,-other,fixed,trace] [ask="P = R(m), K = R(a). Test the equation d((a + m)y − 2am) = 2(w + am)x. Which familiar factor appears?"] [note="Multiply through by w − t². The difference of the sides is −2dw(t − a)(t − m). Thus the equation describes the line PK. It also holds at Q. Derive it by asking for a line through Q whose substituted quadratic has roots a and m."]
@view finish [layers=main,-mirror,-axes,-ray,-other,fixed,trace] [ask="The same line contains Q, P and the fixed point K. What would break if we had divided by u − v?"] [note="When u = v the original triangle is isosceles. The equation still says x = 0. The reflected construction places both P and K on the axis, and Q lies there too. The single fixed point was found by extending the construction outside the moving range."]
# A moving point and two angle bisectors

A = (-1, 7)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = foot(A, B, C)
# Move M along AH to vary P.
# The acute triangle puts the upper limit strictly between H and A.
W_0 = intersect(ray(H, A), circle(H, sqrt(dist(B, H) * dist(H, C))), near(A)) [hidden]
M = on(segment(H, W_0), 0.3614784456460256)
k = line(B, M) [color=blue]
u = line(C, M) [color=teal, label="ℓ"]
P = intersect(reflect(ray(B, C), k), reflect(ray(C, B), u))
s_1 = segment(B, P) [color=gray]
s_2 = segment(C, P) [color=gray]
s_3 = segment(A, H) [color=gray]
E = intersect(k, line(A, C))
F = intersect(u, line(A, B))
Q = intersect(line(E, F), line(A, H)) [label_angle=25, label_dist=12]
s_4 = segment(E, F) [color=gray]
p = line(P, Q) [color=purple]

la = reflect(line(B, C), line(A, B)) [color=orange, dash=dashed, layers=mirror]
lb = reflect(line(B, C), line(A, C)) [color=orange, dash=dashed, layers=mirror]

hx = line(B, C) [color=gray, dash=dashed, layers=axes]
hy = line(A, H) [color=gray, dash=dashed, layers=axes]
me = segment(M, E) [color=purple, layers=axes]
mf = segment(M, F) [color=purple, layers=axes]

rb = segment(B, P) [color=orange, layers=ray]
ab1 = mark_angle(C, B, M) [color=orange, layers=ray]
ab2 = mark_angle(M, B, P) [color=orange, layers=ray]

rc = segment(C, P) [color=purple, layers=other]
ac1 = mark_angle(B, C, M) [color=purple, layers=other]
ac2 = mark_angle(M, C, P) [color=purple, layers=other]

K = intersect(la, lb) [color=orange, layers=fixed]

kp = segment(K, P) [color=orange, layers=trace]

claim collinear(P, Q, K)
