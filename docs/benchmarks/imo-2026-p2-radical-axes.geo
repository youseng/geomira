@version 2
@writeup "## IMO 2026 P2 · Two radical axes\n\nOpen **Objects → Claims** for the checks. This exercise follows the angle construction. Move $P$ a little along $AC$ to try another position. Large moves can change the branch.\n\n### Two extra midpoints\n\nIn this drawing $P$ and $Q$ lie on $AC$ and $AB$. The lines $BP$ and $CQ$ contain $K$ and $L$. Take $U,V$ as the midpoints of $BQ,CP$ and let $w$ be the circle through $A,U,V$. The useful step is that $K$ and $L$ lie on $w$.\n\nThe angles give circles $BCPQ$, $CMQK$ and $BNPL$ on this branch. Power of $A$ gives $AB\\cdot AQ=AC\\cdot AP$. Halving gives $AM\\cdot AQ=AN\\cdot AP$, so $M,N,P,Q$ are concyclic.\n\n### Why $K$ belongs to $w$\n\nLet $H$ be the midpoint of $AP$. Since $AC\\cdot AH=AM\\cdot AQ$, the circle $g$ through $C,M,Q,K$ also contains $H$.\n\nAt $B$ the powers to $w$ and $g$ are equal. They are $BA\\cdot BU=BM\\cdot BQ$. At $P$ they are equal again. Both are negative, with $PA\\cdot PV=PH\\cdot PC$. Thus $BP$ is their radical axis. As $K$ is on both $BP$ and $g$, it belongs to $w$.\n\n### Why $L$ belongs to $w$\n\nThe midpoint $J$ of $AQ$ lies on the circle $h$ through $B,N,P,L$. At $C$, use $CA\\cdot CV=CN\\cdot CP$. At $Q$, both powers are negative, with $QA\\cdot QU=QJ\\cdot QB$. The radical axis is $CQ$, so $L$ also belongs to $w$.\n\n### Equal powers at $M$ and $N$\n\nNow $w$ has center $O$, the circumcenter of $AKL$. Since $MU=AQ/2$ and $NV=AP/2$, we have\n\n$$\nMA\\cdot MU=\\frac{MA\\cdot AQ}{2}=\\frac{NA\\cdot AP}{2}=NA\\cdot NV.\n$$\n\nBoth points lie inside $w$. With radius $R$, their powers are $OM^2-R^2=-MA\\cdot MU$ and $ON^2-R^2=-NA\\cdot NV$. Hence $OM=ON$."
@title "IMO 2026 P2 · Two radical axes"

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(A, B)
N = midpoint(A, C)
mc = segment(M, C) [color=gray, dash=dashed]
nb = segment(N, B) [color=gray, dash=dashed]
P = on(segment(A, C), 0.202682230358654) [color=teal, label_angle=45]
Q on segment AB such that angle ACQ = angle PBA, closest to A
K on segment BP such that angle CKM = angle AQC, closest to B
L on segment CQ such that angle BLN = angle BPA, closest to C
style Q [color=teal, label_angle=135]
style K [label_angle=184, label_dist=7]
style L [label_angle=12, label_dist=7]
ak = segment(A, K) [color=gray]
al = segment(A, L) [color=gray]
kl = segment(K, L) [color=gray]
bp = segment(B, P) [color=blue]
cq = segment(C, Q) [color=blue]
bl = segment(B, L) [color=teal]
ck = segment(C, K) [color=teal]
mk = segment(M, K) [color=gray]
nl = segment(N, L) [color=gray]
O = circumcenter(A, K, L)
om = segment(O, M) [color=purple]
onl = segment(O, N) [color=purple]
U = midpoint(B, Q) [color=teal, label_angle=177]
V = midpoint(C, P) [color=teal, label_angle=7]
H = midpoint(A, P) [color=gray, label_angle=20]
J = midpoint(A, Q) [color=gray, label_angle=149]
w = circumcircle(A, U, V) [color=purple]
g = circumcircle(C, M, Q) [color=blue, dash=dashed]
h = circumcircle(B, N, P) [color=teal, dash=dashed]

claim concyclic(B, C, P, Q)
claim concyclic(M, N, P, Q)
claim concyclic(C, M, Q, K, H)
claim concyclic(B, N, P, L, J)
claim BA·BU = BM·BQ
claim PA·PV = PH·PC
claim on(B, radical_axis(w, g))
claim on(P, radical_axis(w, g))
claim on(K, w)
claim CA·CV = CN·CP
claim QA·QU = QJ·QB
claim on(C, radical_axis(w, h))
claim on(Q, radical_axis(w, h))
claim on(L, w)
claim concyclic(A, K, L, U, V)
claim MA·MU = NA·NV
claim OM = ON
