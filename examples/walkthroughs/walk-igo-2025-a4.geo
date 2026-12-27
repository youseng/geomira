@version 2
@writeup "## IGO 2025 Advanced P4\n\nGiven an isosceles triangle $ABC$ with $AB=AC$, let points $M$ and $N$ lie on side $BC$ such that $\\angle{MAN}=\\frac{1}{2}\\angle{BAC}$, and $M$ lies between $B$ and $N$. $P$ is the center of the circumcircle of triangle $AMN$. The perpendicular bisectors of $AM$ and $AN$ intersect $BC$ at points $R$ and $Q$, respectively. Points $S$ and $T$ lie on $PR$ and $PQ$, such that $ST \\perp PA$. $K$ and $L$ are the reflections of $A$ with respect to lines $QS$ and $RT$, respectively. Prove that the circumcircles $(CMK)$ and $(BNL)$ intersect on the perpendicular bisector of side $BC$.\n"
# Explore with A, M. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2025 Advanced P4 · The other crossings of the symmetry axis"
@layer first [visible=false]
@layer chord [visible=false]
@layer upper [visible=false]
@layer second [visible=false]
@layer radii [visible=false]
@layer vectors [visible=false]
@layer answer [visible=false]
@view start [layers=main,-first,-chord,-upper,-second,-radii,-vectors,-answer] [ask="Use BC as horizontal axis and set A = (0,1), B = (−b,0), C = (b,0), M = (m,0), N = (n,0). How does the angle condition read?"] [note="The directions of AM and AN measured from the downward vertical are arctan m and arctan n. Their difference is arctan b. Thus b = (n−m)/(1+mn). For nondegenerate interior points m < 0 < n. An endpoint choice forces M or N to the origin and one perpendicular bisector has no finite intercept."]
@view mirror [layers=main,first,-chord,-upper,-second,-radii,-vectors,-answer] [ask="Since QA = QN and QS reflects A to K, where else does the circle centered at Q through K meet BC?"] [note="It passes through A,N,K. Its diameter along BC has ends N and D. Power at the origin is −1, using the vertical chord through A, so D = (−1/n,0). Write q = (n−1/n)/2 for the abscissa of Q."]
@view cross [layers=main,first,chord,-upper,-second,-radii,-vectors,-answer] [ask="Let V = DK ∩ h, with h the vertical symmetry axis. How can we prove that V belongs to (CMK)?"] [note="KN is perpendicular to DK. Projecting the vector DN onto line DV gives the directed product DK·DV = DN·DO, with O the origin. Now DN·DO = (1+n²)/n², while DM·DC = (1+mn)(1+bn)/n² has exactly that value by the angle condition. The converse secant theorem gives V on (CMK). The vertical at D is tangent to (ANK), so DK cannot be vertical. K = D or K = N would make (CMK) degenerate."]
@view power [layers=main,first,chord,upper,-second,-radii,-vectors,-answer] [ask="If V = (0,v), the other crossing of (CMK) has height u = mb/v. How can we express v from the direction QS?"] [note="The product uv = mb is power at O. The inscribed angle ADK equals half the central angle AQK, hence equals the turn from QA to QS modulo 180° by reflection. The directions of DA and QA are arctan n and 2 arctan n. Thus the direction of DK is that of QS minus arctan n."]
@view slope [layers=main,first,chord,-upper,-second,radii,-vectors,-answer] [ask="Write S = (s,j) and w = 2s−m−n. Since SA = SM, what are j and the slope nv of DK?"] [note="Equating squares gives 2j = 1+mn+mw. Rotate the direction (s−q,j) of QS by −arctan n. Then nv = [j−n(s−q)]/[s−q+nj]. Twice the numerator is (m−n)w, twice the denominator is (1+mn)(1+n²+nw)/n. Thus v = −bw/(1+n²+nw)."]
@view swap [layers=main,first,-chord,upper,second,-radii,-vectors,-answer] [ask="So u = −mn−m(1+n²)/w. For T of abscissa t set z = 2t−m−n. What does exchanging M,N predict for (BNL)?"] [note="Exchange m,n and simultaneously b,−b. This interchanges Q,R and the two reflection constructions. The same calculation gives height −mn−n(1+m²)/z. A zero w or z means S or T equals P, forcing a reflected point onto BC and an undefined circle."]
@view compare [layers=main,-first,-chord,-upper,-second,radii,vectors,-answer] [ask="Use ST ⟂ PA to show n(1+m²)w = m(1+n²)z. Why does this finish?"] [note="P is the intersection of the perpendicular bisectors, hence 2P = (m+n,1+mn). Thus 2PS and 2PT as vectors are w(1,m) and z(1,n). Dot their difference with 2PA = (−m−n,1−mn). The stated equality follows. Dividing by wz shows that the two predicted heights coincide."]
@view check [layers=main,-first,-chord,upper,second,-radii,-vectors,answer] [ask="Why look first for V rather than the common point U?"] [note="V comes directly from the right angle DKN, so one directed projection locates it. The power at the origin exchanges the two axis intersections. It is the second height u that becomes symmetric under the perpendicularity condition."]
# Two reflections and two circumcircles in an isosceles triangle

B = (-4, 0)
C = (4, 0)
h = perp_bisector(B, C) [color=gray, dash=dashed]
A = on(h, 13/32) [label_angle=0, label_dist=9]
abc = polygon(A, B, C)
M = on(segment(B, C), 21/64) [label_angle=280, label_dist=9]
N = intersect(segment(B, C), rotate(ray(A, M), A, angle(B, A, C) / 2))
am = segment(A, M) [color=gray]
an = segment(A, N) [color=gray]
P = circumcenter(A, M, N) [label_angle=270, label_dist=6]
R = intersect(perp_bisector(A, M), line(B, C)) [label_angle=225]
Q = intersect(perp_bisector(A, N), line(B, C))
pr = segment(P, R) [color=gray]
pq = segment(P, Q) [color=gray]
S = on(pr, 7/25)
T = intersect(pq, perp(S, line(P, A)))
st = segment(S, T) [color=purple]
qs = segment(Q, S) [color=blue]
rt = segment(R, T) [color=teal]
K = reflect(A, line(Q, S))
L = reflect(A, line(R, T))
ak = segment(A, K) [color=blue, dash=dashed]
al = segment(A, L) [color=teal, dash=dashed]
ap = segment(A, P) [color=purple]
u = circumcircle(C, M, K) [color=blue, layers=upper]
v = circumcircle(B, N, L) [color=teal, layers=second]

O = midpoint(B, C) [color=orange, label_angle=180, label_dist=7, layers=first]
D = reflect(N, Q) [color=orange, layers=first]
db = segment(D, B) [color=gray, layers=first]
w = circle(Q, N) [color=orange, dash=dashed, layers=first]

V = intersect(line(D, K), h) [color=orange, label_angle=300, label_dist=8, layers=chord]
dk = segment(D, K) [color=orange, layers=chord]
kv = segment(K, V) [color=orange, layers=chord]
kn = segment(K, N) [color=orange, layers=chord]

sa = segment(S, A) [color=blue, layers=radii]
sm = segment(S, M) [color=blue, layers=radii]
ta = segment(T, A) [color=teal, layers=radii]
tn = segment(T, N) [color=teal, layers=radii]

ps = segment(P, S) [color=blue, width=3, layers=vectors]
pt = segment(P, T) [color=teal, width=3, layers=vectors]

U = intersect(h, radical_axis(u, v)) [color=purple, layers=answer]
