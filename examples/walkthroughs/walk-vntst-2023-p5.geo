@version 2
@writeup "## Vietnam TST 2023 P5\n\nLet $ABCD$ be a convex quadrilateral with $\\angle B < \\angle A < 90^{o}$.  Let $I$ be the midpoint of $AB$ and $S$ the intersection of $AD$ and $BC$. Let $R$ be a variable point inside the triangle $SAB$ such that $\\angle ASR = \\angle BSR$. On the straight lines $AR, BR$ , take the points $E, F$, respectively so that $BE , AF$ are parallel to $RS$. Suppose that $EF$ intersects the circumcircle of triangle $SAB$ at points $H, K$. On the segment $AB$, take points $M , N$ such that $\\angle AHM =\\angle BHI$ , $\\angle BKN = \\angle AKI$.\n\na) Prove that the center $J$ of the circumcircle of triangle $SMN$ lies on a fixed line.\n\nb) On $BE, AF$ , take the points $P, Q$ respectively so that $CP$ is parallel to $SE$ and $DQ$ is parallel to $SF$. The lines $SE, SF$ intersect the circle $(SAB)$, respectively, at $U, V$. Let $G$ be the intersection of $AU$ and $BV$. Prove that the median of vertex $G$ of the triangle $GPQ$ always passes through a fixed point .\n"
@title "Vietnam TST 2023 P5 · Use the bisector twice"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer chords [visible=false]
@layer splay [visible=false]
@layer axis [visible=false]
@layer mid [visible=false]
@layer align [visible=false]
@layer median [visible=false]
@view read [layers=main,part_a,-part_b,-chords,-splay,-axis,-mid,-align,-median] [ask="Put S at the origin, A=a(−u,v), B=b(u,v) with u²+v²=1, R=(0,t). Why are E=b(u,m), F=a(−u,m)?"] [note="Since the base angles are acute, S lies beyond C,D. Choose positive u,v. On AR the abscissa bu gives height (1+b/a)t−bv. Similarly the other height is (1+a/b)t−av. Thus m=(a+b)t/(ab)−v. The same parameter handles both parallel lines."]
@view ratios [layers=main,part_a,-part_b,chords,-splay,-axis,-mid,-align,-median] [ask="Now AF/BE=a/b. Why is AH·AK divided by BH·BK also a/b? How does the isogonal pair HI,HM enter?"] [note="In triangle AHK the height to HK is AH·AK/(2ρ), with ρ the radius of (SAB), by the area formula. The heights from A,B are in ratio AF/BE as AF∥BE. Also AM/MB=(AH/BH)² since HI is a median and HM reflects it across the angle bisector. This follows by taking the product of the sine-rule ratios for both cevians."]
@view product [layers=main,part_a,-part_b,chords,splay,-axis,-mid,-align,-median] [ask="Similarly AN/NB=(AK/BK)². Why does (AM/MB)(AN/NB)=(a/b)² say that SM,SN are isogonal?"] [note="For X on AB, AX/XB=(a/b)sin ASX/sin XSB. The sine ratio strictly increases with ∠ASX, and reflecting across SR reciprocates it. Hence SM and SN are reflections across SR."]
@view axis [layers=main,part_a,-part_b,-chords,splay,axis,-mid,-align,-median] [ask="SM and SN reflect in SR, just as SA and SB do. What does that say about the tangents at S and the line of centres?"] [note="By the tangent-chord theorem the tangent direction of (SMN) is dir SM+dir SN−dir MN modulo 180°. By isogonality and MN along AB this is dir SA+dir SB−dir AB, the tangent of (SAB). The common normal through S contains J and is fixed."]
@view switch [layers=main,-part_a,part_b,-chords,-splay,-axis,-mid,-align,-median] [ask="For part b use C=c(u,v), D=d(−u,v). Call the midpoints of EF and PQ L and W. What is W−L?"] [note="The parallel through C gives P=(bu,cv+(b−c)m) and similarly Q=(−au,dv+(a−d)m). Thus L=((b−a)u,(a+b)m)/2 and W=L+(0,(c+d)(v−m)/2). Look for G on SL to make a weighted average."]
@view circle [layers=main,-part_a,part_b,-chords,-splay,-axis,mid,-align,-median] [ask="The circle is x²+y²=(b−a)x/(2u)+(a+b)y/(2v). For U=k(u,m) find k. What would place μ(2L) on AU?"] [note="Substitute the ray into the circle. Then 2vk(u²+m²)=(b−a)v+(a+b)m. Setting det(2μL−A,U−A)=0 and cancelling au gives μ[2km+(b−a)v+(a+b)m]=k(m+v)."]
@view factor [layers=main,-part_a,part_b,-chords,-splay,-axis,mid,align,-median] [ask="Use m+v(u²+m²)=(m+v)(u²+mv). Why is G=L/g for g=u²+mv, and what is 1−g?"] [note="Substitute the equation for k to get 2μg=1, since k≠0 for a second intersection and m>−v. Exchanging a,b and reflecting the x-axis coordinate gives the identical condition for BV. Thus G=L/g when the intersection is finite, and 1−g=v(v−m)."]
@view check [layers=main,-part_a,part_b,-chords,-splay,-axis,mid,-align,median] [ask="Hence W=gG+(1−g)Z for Z=(0,(c+d)/(2v)). Which fixed circle through S identifies this point?"] [note="Z is the second meet of SR with (SCD), by the circle equation with a,b replaced by d,c. Thus the median line GW passes through a fixed arc midpoint. Notice that the coordinates of C,D enter only in W and the final point."]
# A moving angle bisector point in a quadrilateral
# Source: https://artofproblemsolving.com/community/c6h3052614p27506327

# In Layers, switch between part_a and part_b for the two figures.

A = (-4, 0)
B = (4, 0)
C = (-17/16, 141/16)
D = (-201/64, 517/64)
abcd = polygon(A, B, C, D)
I = midpoint(A, B) [layers=part_a]
S = intersect(line(A, D), line(B, C))
ds = segment(D, S)
cs = segment(C, S)
T = intersect(bisector(A, S, B), segment(A, B)) [hidden]
R = on(segment(S, T), 11/16)
sr = segment(S, T) [color=gray, dash=dashed]
E = intersect(line(A, R), parallel(B, line(R, S)))
F = intersect(line(B, R), parallel(A, line(R, S)))
ae = segment(A, E) [color=gray]
bf = segment(B, F) [color=gray]
be = segment(B, E) [color=blue]
af = segment(A, F) [color=teal]
w = circumcircle(S, A, B) [color=gray]
ef = line(E, F) [layers=part_a]
H = intersect(ef, w, along(+)) [layers=part_a]
K = intersect(ef, w, other(H)) [layers=part_a]
M = intersect(reflect(line(H, I), bisector(A, H, B)), segment(A, B)) [layers=part_a]
N = intersect(reflect(line(K, I), bisector(A, K, B)), segment(A, B)) [layers=part_a]
ha = segment(H, A) [color=gray, layers=part_a]
hb = segment(H, B) [color=gray, layers=part_a]
ka = segment(K, A) [color=gray, layers=part_a]
kb = segment(K, B) [color=gray, layers=part_a]
hm = segment(H, M) [color=blue, layers=part_a]
hi = segment(H, I) [color=blue, layers=part_a]
kn = segment(K, N) [color=teal, layers=part_a]
ki = segment(K, I) [color=teal, layers=part_a]
J = circumcenter(S, M, N) [color=purple, layers=axis]
j = circle(J, M) [color=purple, layers=axis]
P = intersect(line(B, E), parallel(C, line(S, E))) [layers=part_b]
Q = intersect(line(A, F), parallel(D, line(S, F))) [label_angle=155, label_dist=10, layers=part_b]
cp = segment(C, P) [color=blue, dash=dashed, layers=part_b]
dq = segment(D, Q) [color=teal, dash=dashed, layers=part_b]
U = intersect(line(S, E), w, other(S)) [layers=part_b]
V = intersect(line(S, F), w, other(S)) [layers=part_b]
su = segment(S, U) [color=blue, layers=part_b]
sv = segment(S, V) [color=teal, layers=part_b]
au = segment(A, U) [layers=part_b]
bv = segment(B, V) [layers=part_b]
G = intersect(line(A, U), line(B, V)) [layers=part_b]
gpq = polygon(G, P, Q) [layers=part_b]
W = midpoint(P, Q) [color=purple, layers=part_b]
gw = line(G, W) [color=purple, layers=median]

hk = segment(H, K) [color=orange, layers=chords]
claim parallel(af, be)

sm = segment(S, M) [color=blue, layers=splay]
sn = segment(S, N) [color=teal, layers=splay]
claim angle(A, S, M) = angle(N, S, B)

axisLine = line(S, center(w)) [color=orange, layers=axis]
ts = tangent(S, w) [color=orange, layers=axis]
claim on(J, axisLine)
claim perpendicular(ts, axisLine)

L = midpoint(E, F) [color=blue, label_angle=240, label_dist=11, layers=mid]
ef2 = segment(E, F) [color=blue, layers=mid]
lw = segment(L, W) [color=orange, layers=mid]
claim parallel(lw, sr)

sl = line(S, L) [color=orange, layers=align]
claim on(G, sl)

aux = circumcircle(S, C, D) [color=orange, layers=median]
Z = intersect(line(S, R), aux, other(S)) [color=orange, layers=median]
claim on(Z, gw)
claim ZD = ZC
