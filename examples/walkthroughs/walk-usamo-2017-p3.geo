@version 2
@writeup "## USAMO 2017 P3\n\nLet $ABC$ be a scalene triangle with circumcircle $\\Omega$ and incenter $I$. Ray $AI$ meets $\\overline{BC}$ at $D$ and meets $\\Omega$ again at $M$; the circle with diameter $\\overline{DM}$ cuts $\\Omega$ again at $K$. Lines $MK$ and $BC$ meet at $S$, and $N$ is the midpoint of $\\overline{IS}$. The circumcircles of $\\triangle KID$ and $\\triangle MAN$ intersect at points $L_1$ and $L_2$. Prove that $\\Omega$ passes through the midpoint of either $\\overline{IL_1}$ or $\\overline{IL_2}$.\n"
@title "USAMO 2017 P3 · Search for a nine-point circle"
@layer check1 [visible=true]
@layer given [visible=true]
@layer origin [visible=false]
@layer frame [visible=false]
@layer larger [visible=false]
@layer foot [visible=false]
@layer circle [visible=true]
@layer powers [visible=false]
@layer final [visible=false]
@layer solution [visible=false]
@view start [layers=main,check1,given,-origin,-frame,-larger,-foot,circle,-powers,-final,-solution] [ask="Take X opposite M on Ω, and W the midpoint of BC. What are two altitudes in triangle DMX?"] [note="M is the arc midpoint of BC, so DW ⟂ MX. Also ∠MKD and ∠MKX are right angles. Hence D,K,X are collinear and MS ⟂ DX. The two altitudes meet at S. Thus SX ⟂ DM. Since ∠MAX = 90°, we have X,A,S collinear."]
@view arc [layers=main,-check1,-given,origin,frame,-larger,-foot,-circle,-powers,-final,-solution] [ask="Why does MI² equal MW·MX? First compare MI and MB using the bisectors."] [note="The exterior angle ∠BIM of AIB is (∠A+∠B)/2. Also ∠IBM = ∠IBC+∠CBM = ∠B/2+∠A/2 by the equal arcs. Thus MB = MI. The right triangle MBX has altitude BW to its hypotenuse, so MB² = MW·MX."]
@view second [layers=main,-check1,-given,origin,frame,larger,-foot,-circle,-powers,-final,-solution] [ask="Reflect I about M to J. With M as origin, show (S−I)·(X−J) = 0."] [note="We have J = −I, S·X = MW·MX = |I|² by projection and (S−X)·I = 0 since SX ⟂ MI. Expanding gives zero. Thus SI ⟂ XJ. Also JI ⟂ XS, so I is the orthocenter of XSJ."]
@view nine [layers=main,-check1,-given,origin,-frame,larger,foot,circle,-powers,-final,-solution] [ask="Let L be the foot from X to SJ, hence on XI. Which four points on the nine-point circle of XSJ do we know?"] [note="A and L are altitude feet. M and N are midpoints of IJ and IS, segments from the orthocenter to vertices. Thus A,M,N,L lie on the nine-point circle and L lies on (MAN)."]
@view power [layers=main,check1,-given,origin,frame,-larger,foot,-circle,powers,-final,-solution] [ask="To put L on (KID), compare XD·XK and XI·XL. Can you bridge them with XW·XM and XA·XS?"] [note="Take directed products on lines through X. The right angles at K,W make D,K,M,W cyclic. The right angles at W,A make S,W,M,A cyclic. Finally S,A,I,L are cyclic by the right angles at A and L. Thus XD·XK = XW·XM = XA·XS = XI·XL. The converse secant theorem puts L on (KID)."]
@view midpoint [layers=main,-check1,-given,origin,-frame,larger,foot,-circle,-powers,final,-solution] [ask="Now L is one of the given intersections. Let T bisect IL. What does the midpoint theorem in ILJ say?"] [note="M bisects IJ, so MT ∥ LJ. Also XT lies on XL perpendicular to LJ. Hence ∠MTX = 90° and T lies on the circle of diameter MX, namely Ω."]
@view check [layers=main,check1,given,-origin,-frame,-larger,-foot,circle,-powers,-final,solution] [ask="Why did the problem only need one of the two intersections?"] [note="The altitude foot picks out L before the two circles are compared. The midpoint argument uses L on XI and LJ perpendicular to XI. It makes no assertion about the other intersection."]
# Two intersections of circles through an angle bisector
# Source: https://artofproblemsolving.com/community/c5h1433973p8108375

A = (-3, 3.5)
B = (-4, 0) [label_angle=205, label_dist=9]
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
I = incenter(A, B, C)
D = intersect(ray(A, I), segment(B, C)) [label_angle=240, label_dist=11]
M = intersect(ray(A, I), Ω, other(A))
am = segment(A, M) [color=gray]
w = diameter_circle(D, M) [color=gray]
K = intersect(w, Ω, other(M))
S = intersect(line(M, K), line(B, C))
sm = segment(S, M) [color=gray]
sb = segment(S, B) [color=gray]
si = segment(S, I) [color=gray]
N = midpoint(I, S)
u = circumcircle(K, I, D) [color=teal, layers=check1]
v = circumcircle(M, A, N) [color=purple, layers=circle]
L_1 = intersect(u, v, orient(+)) [layers=given]
L_2 = intersect(u, v, other(L_1)) [layers=given]

X = reflect(M, center(Ω)) [color=orange, layers=origin]

W = midpoint(B, C) [color=orange, layers=frame]
mx = segment(M, X) [color=orange, layers=frame]
sx = line(S, X) [color=teal, dash=dashed, layers=frame]
xd = line(X, D) [color=orange, dash=dashed, layers=frame]

J = reflect(I, M) [color=purple, layers=larger]
tri = polygon(X, S, J) [color=purple, layers=larger]
ij = segment(I, J) [color=orange, layers=larger]

L = foot(X, S, J) [color=orange, layers=foot]
xl = line(X, I) [color=orange, layers=foot]
sj = line(S, J) [color=purple, layers=foot]
right = mark_right(X, L, S) [color=orange, layers=foot]

w1 = diameter_circle(S, M) [color=gray, dash=dashed, layers=powers]
w2 = diameter_circle(S, I) [color=teal, dash=dashed, layers=powers]

T = midpoint(I, L) [color=orange, layers=final]
mt = segment(M, T) [color=orange, width=2, layers=final]
xt = segment(X, T) [color=orange, layers=final]

il = segment(I, L) [color=orange, width=2, layers=solution]
P_1 = midpoint(I, L) [label="T", color=orange, label_angle=0, label_dist=9, layers=solution]
