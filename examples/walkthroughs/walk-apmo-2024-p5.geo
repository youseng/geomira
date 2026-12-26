@version 2
@writeup "## APMO 2024 P5\n\nLine $\\ell$ intersects sides $BC$ and $AD$ of cyclic quadrilateral $ABCD$ in its interior points $R$ and $S$ respectively, and intersects ray $DC$ beyond point $C$ at $Q$, and ray $BA$ beyond point $A$ at $P$. Circumcircles of the triangles $QCR$ and $QDS$ intersect at $N \\neq Q$, while circumcircles of the triangles $PAS$ and $PBR$ intersect at $M \\neq P$. Let lines $MP$ and $NQ$ meet at point $X$, lines $AB$ and $CD$ meet at point $K$ and lines $BC$ and $AD$ meet at point $L$. Prove that point $X$ lies on line $KL$.\n"
@title "APMO 2024 P5 · Cancel the common quadratic term"
@layer left [visible=true]
@layer right [visible=true]
@layer start [visible=true]
@layer join [visible=false]
@layer goal [visible=false]
@layer rulers [visible=false]
@layer side [visible=false]
@view pair [layers=main,left,right,start,-join,-goal,-rulers,-side] [ask="What do MP and NQ represent for the two pairs of circles? Try finding a line through K on which both power differences cancel."] [note="They are radical axes. Write F = power in PAS minus power in PBR, and G = power in QDS minus power in QCR. At X both vanish. Each difference is affine because the squared terms cancel. To check whether a combination vanishes on KL we want convenient coordinates."]
@view basis [layers=main,-left,-right,-start,-join,-goal,rulers,-side] [ask="Use K as origin and unit vectors along the two lines through K as axes. What simple equation does cyclicity give?"] [note="Use signed coordinates A = (a,0), B = (b,0), P = (p,0), C = (0,c), D = (0,d), Q = (0,q). The axes need not be perpendicular. The power of K in ABCD gives ab = cd."]
@view line [layers=main,-left,-right,-start,-join,-goal,rulers,side] [ask="L belongs to AD and BC. Subtract x/a + y/d = 1 and x/b + y/c = 1. What linear form vanishes on KL?"] [note="Using ab = cd gives (b−a)x + (c−d)y = 0. This equation passes through K and L. We shall recover it by evaluating F and G at K,P,Q."]
@view first [layers=main,left,-right,-start,-join,-goal,rulers,-side] [ask="At K, use secants KPA and KPB for F. Which of F(P) and F(Q) is automatically zero?"] [note="F(K) = pa − pb = p(a−b) and F(P) = 0. At Q use line ℓ. With directed lengths along ℓ we have F(Q) = QP · (QS−QR) = QP · RS. Call this nonzero number z."]
@view other [layers=main,-left,right,-start,-join,-goal,rulers,-side] [ask="Repeat at K and Q for G. Why does evaluating G at P produce the negative of z?"] [note="G(K) = qd − qc = q(d−c), G(Q) = 0 and G(P) = PQ · (PS−PR) = PQ · RS = −z. This is where the same cuts R and S on the common transversal pay off."]
@view affine [layers=main,-left,-right,start,join,-goal,rulers,-side] [ask="Write X = (x,y). Its weights at P and Q are x/p and y/q. If the weight at K is t, what do F(X) = G(X) = 0 become?"] [note="The weights sum to one, so t = 1−x/p−y/q. Affine interpolation gives p(a−b)t + zy/q = 0 and q(d−c)t − zx/p = 0. These work for negative weights too."]
@view eliminate [layers=main,-left,-right,start,join,goal,rulers,-side] [ask="Solve for x and y in terms of t. Which common factor forces the equation of KL?"] [note="We get y = pq(b−a)t/z and x = pq(d−c)t/z. Thus (b−a)x + (c−d)y = 0, giving X on KL. The only step needing ABCD cyclic was converting the equation for L into that linear form."]
# A transversal and four circumcircles

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray, dash=dashed]
A = on(ω, 355)
B = on(ω, 65)
C = on(ω, 238)
D = on(ω, 265)
q = polygon(A, B, C, D)
R = on(segment(B, C), 39/50) [label_angle=155, label_dist=12]
S = on(segment(A, D), 43/100)
l = line(R, S) [color=purple, label="ℓ"]
Q = intersect(l, line(D, C))
P = intersect(l, line(B, A)) [label_angle=335, label_dist=15]
u = circumcircle(Q, C, R) [color=blue, layers=right]
v = circumcircle(Q, D, S) [color=blue, layers=right]
N = intersect(u, v, other(Q)) [layers=right]
g = circumcircle(P, A, S) [color=teal, layers=left]
h = circumcircle(P, B, R) [color=teal, layers=left]
M = intersect(g, h, other(P)) [layers=left]
m = line(M, P) [color=gray, layers=left]
n = line(N, Q) [color=gray, layers=right]
X = intersect(m, n) [layers=start]
K = intersect(line(A, B), line(C, D))
L = intersect(line(B, C), line(A, D))
k = line(K, L) [color=purple, layers=goal]
s_1 = segment(K, B) [color=gray, dash=dashed]
s_2 = segment(K, Q) [color=gray, dash=dashed]
s_3 = segment(L, B) [color=gray, dash=dashed]
s_4 = segment(L, A) [color=gray, dash=dashed]

pm = line(P, M) [color=teal, dash=dashed, layers=join]
qn = line(Q, N) [color=blue, dash=dashed, layers=join]

kp = line(K, P) [color=teal, layers=rulers]
kq = line(K, Q) [color=blue, layers=rulers]

ad = line(A, D) [color=orange, layers=side]
bc = line(B, C) [color=orange, layers=side]

claim on(M, g)
claim on(M, h)
claim on(N, u)
claim on(N, v)
claim collinear(K, L, X)
