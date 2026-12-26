@version 2
@writeup "## ISL 2020 G5\n\nLet $ABCD$ be a cyclic quadrilateral with no two sides parallel. Let $K$, $L$, $M$, and $N$ be points lying on sides $AB$, $BC$, $CD$, and $DA$, respectively, such that $KLMN$ is a rhombus with $KL\\parallel AC$ and $LM\\parallel BD$. Let $\\omega_1$, $\\omega_2$, $\\omega_3$, and $\\omega_4$ be the incircles of triangles $ANK$, $BKL$, $CLM$, and $DMN$, respectively.\n\nProve that the internal common tangents to $\\omega_1$ and $\\omega_3$ and the internal common tangents to $\\omega_2$ and $\\omega_4$ are concurrent.\n"
@title "ISL 2020 G5 · Balancing two pairs of incircles"
@layer small [visible=true]
@layer blue [visible=false]
@layer bigger [visible=false]
@layer cross [visible=false]
@layer power [visible=false]
@layer other [visible=false]
@layer first [visible=false]
@layer compare [visible=false]
@layer second [visible=false]
@layer teal [visible=false]
@layer ends [visible=false]
@view step_1 [layers=main,small,-blue,-bigger,-cross,-power,-other,-first,-compare,-second,-teal,-ends] [ask="For the two blue circles, how do the radii locate the crossing of their internal common tangents?"] [note="Call their centers H and J in the order ω₁,ω₃. The crossing divides HJ internally in the ratio of the radii. Indeed each tangent has the centers on opposite sides with signed distances equal to the radii in magnitude, so it passes through that division point. Seek the same point for the teal pair by expressing the small centers in terms of larger triangles."]
@view step_2 [layers=main,small,blue,bigger,-cross,-power,-other,-first,-compare,-second,-teal,-ends] [ask="Put s = AK/AB and t = BK/AB. If U,V are the incenters of ABD,CBD, how do H,J depend on U,V?"] [note="Here s + t = 1. Since KN ∥ BD and KL ∥ AC, triangles AKN and BKL are scaled copies of ABD and BAC by factors s and t. Thus BL/BC = t, giving CL/CB = s and similarly DM/DC = t. So triangles CLM and DMN have factors s and t too. Write u,v for the inradii of ABD,CBD. In position vectors H = tA + sU, J = tC + sV, with radii su and sv."]
@view step_3 [layers=main,-small,-blue,bigger,cross,-power,-other,-first,-compare,-second,-teal,-ends] [ask="H=tA+sU, J=tC+sV. With u,v the inradii at U,V, how can X = UV ∩ BD help divide HJ in the ratio u to v?"] [note="The incenter heights above and below BD are u and v, so UX/XV = u/v. Thus X = (vU + uV)/(u + v). Let Y₀ divide AC in the same ratio, AY₀/Y₀C = u/v. The blue crossing (vH + uJ)/(u + v) is tY₀ + sX. The goal is to recognize Y₀ as the analogous point for the teal pair. First learn how X divides BD."]
@view step_4 [layers=main,-small,-blue,bigger,cross,power,-other,first,-compare,-second,-teal,-ends] [ask="Let (DUV) and (BUV) meet BD again at P,Q respectively. How does power at X encode BX/XD?"] [note="The chords UV and BD cross at X, so P is on ray XB and Q is on ray XD. Intersecting chords give XP·XD = XU·XV = XQ·XB. Hence BX/XD = XP/XQ. The base UV shared by triangles VUP and VUQ suggests comparing their heights."]
@view step_5 [layers=main,-small,-blue,bigger,cross,power,other,first,compare,-second,-teal,-ends] [ask="Let W,Z be the incenters of ABC,ADC. Why are triangles VUP and CAW similar?"] [note="Use directed angles modulo 180°. On (DUV), ∠UVP = ∠UDP = ∠ADB/2 since DU bisects ADB. On (ABCD), ∠ADB = ∠ACB, so this is ∠ACW. Also ∠VUP = ∠VDP = ∠CDB/2 = ∠CAB/2 = ∠CAW. Thus VUP and CAW are similar. Replacing D,P by B,Q gives ∠UVQ = ∠UBD = ∠ACZ and ∠VUQ = ∠VBD = ∠CAZ, so VUQ is similar to CAZ. Both similarities scale UV to AC."]
@view step_6 [layers=main,-small,-blue,bigger,cross,-power,other,first,compare,second,-teal,-ends] [ask="Write w,z for the distances from W,Z to AC. The two similarities have equal scale. What is XP/XQ?"] [note="The ratio of the distances from P and Q to UV is w/z, the ratio of the corresponding heights in CAW and CAZ. As P,X,Q are collinear, this is XP/XQ. Hence BX/XD = w/z. These are precisely the inradii of ABC and ADC, the large triangles behind the teal circles."]
@view step_7 [layers=main,-small,-blue,-bigger,-cross,-power,other,-first,-compare,-second,teal,-ends] [ask="By switching diagonals, what two ratios describe Y = WZ ∩ AC? How do they identify the blue crossing?"] [note="The incenter heights give WY/YZ = w/z. The result just obtained, with the vertices advanced cyclically, gives AY/YC = u/v. Thus Y is the point Y₀ from the blue calculation, so the blue crossing is tY + sX. We also know BX/XD = w/z, ready for the teal calculation."]
@view step_8 [layers=main,small,-blue,-bigger,-cross,-power,-other,-first,-compare,-second,-teal,ends] [ask="The blue crossing is tY + sX. Why does the teal calculation agree, and where did we use equal rhombus sides?"] [note="The teal centers are sB + tW and sD + tZ, with radii tw,tz. Their division point in ratio w to z is s(zB + wD)/(w + z) + t(zW + wZ)/(w + z) = sX + tY. This is the blue crossing, so all four tangents concur. We used only the parallel sides, so the argument works for the corresponding inscribed parallelogram too."]
# Four incircles around a rhombus

O = (0, 0) [hidden]
w = circle(O, 5) [color=gray]
A = on(w, 130)
B = on(w, 210)
C = on(w, 302)
D = on(w, 15)
q = polygon(A, B, C, D)
ba = segment(B, A) [layers=small]
K = on(ba, dist(B, D)/(dist(A, C)+dist(B, D))) [layers=small]
L = intersect(parallel(K, line(A, C)), line(B, C)) [layers=small]
M = intersect(parallel(L, line(B, D)), line(C, D)) [layers=small]
N = intersect(parallel(M, line(A, C)), line(D, A)) [layers=small]
r = polygon(K, L, M, N) [layers=small]
ω_1 = incircle(A, N, K) [color=blue, layers=small]
ω_2 = incircle(B, K, L) [color=teal, layers=small]
ω_3 = incircle(C, L, M) [color=blue, layers=small]
ω_4 = incircle(D, M, N) [color=teal, layers=small]
a = tangent(ω_1, ω_3, along(+), orient(+)) [color=blue, layers=ends]
b = tangent(ω_1, ω_3, along(+), orient(-)) [color=blue, layers=ends]
c = tangent(ω_2, ω_4, along(+), orient(+)) [color=teal, layers=ends]
d = tangent(ω_2, ω_4, along(+), orient(-)) [color=teal, layers=ends]

H = center(ω_1) [color=blue, layers=blue]
J = center(ω_3) [color=blue, layers=blue]
hj = segment(H, J) [color=blue, layers=blue]

U = incenter(A, B, D) [color=orange, layers=bigger]
V = incenter(C, B, D) [color=orange, layers=bigger]
bd = segment(B, D) [color=gray, dash=dashed, layers=bigger]
uv = segment(U, V) [color=orange, layers=bigger]

X = intersect(line(U, V), line(B, D)) [color=purple, layers=cross]
footU = segment(U, foot(U, B, D)) [color=orange, layers=cross]
footV = segment(V, foot(V, B, D)) [color=orange, layers=cross]

duv = circumcircle(D, U, V) [color=blue, layers=power]
buv = circumcircle(B, U, V) [color=teal, layers=power]

W = incenter(A, B, C) [color=blue, layers=other]
Z = incenter(A, D, C) [color=teal, layers=other]
ac = segment(A, C) [color=gray, dash=dashed, layers=other]

P = intersect(line(B, D), circumcircle(D, U, V), other(D)) [color=blue, layers=first]
Q = intersect(line(B, D), circumcircle(B, U, V), other(B)) [color=teal, label_angle=100, label_dist=8, layers=first]
c_VP = segment(V, P) [color=blue, layers=first]
c_UP = segment(U, P) [color=blue, layers=first]

c_CW = segment(C, W) [color=blue, layers=compare]
c_AW = segment(A, W) [color=blue, layers=compare]

c_VQ = segment(V, Q) [color=teal, layers=second]
c_UQ = segment(U, Q) [color=teal, layers=second]
c_CZ = segment(C, Z) [color=teal, layers=second]
c_AZ = segment(A, Z) [color=teal, layers=second]

Y = intersect(line(W, Z), line(A, C)) [color=purple, layers=teal]
wz = segment(W, Z) [color=purple, layers=teal]
footW = segment(W, foot(W, A, C)) [color=blue, layers=teal]
footZ = segment(Z, foot(Z, A, C)) [color=teal, layers=teal]

T = intersect(a, b) [color=purple, layers=ends]
