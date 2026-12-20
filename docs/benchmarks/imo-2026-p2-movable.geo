@version 2
@writeup "## IMO 2026 P2\n\nIn triangle $ABC$, let $M$ bisect $AB$ and $N$ bisect $AC$.\n\nChoose $K$ strictly inside both $BMC$ and $ABL$. Choose $L$ strictly inside both $BNC$ and $AKC$. The angles satisfy\n\n$$\n\\begin{aligned}\n\\angle KBA &= \\angle ACL,\\\\\n\\angle LBK &= \\angle LNC,\\\\\n\\angle LCK &= \\angle BMK.\n\\end{aligned}\n$$\n\nIf $O$ is the circumcentre of $AKL$, show that $OM=ON$.\n\n\n### A movable construction\n\nMove $P$ a little along $AC$, or move $A$. Stay on the branch where $K,L$ lie in the specified interiors. You can check all three angle conditions in Objects → Claims.\n\nUse **What is special?** to search for the conclusion. It has been left out of the saved claims.\n\n### How the construction works\n\nLet $Q$ be the second intersection of $AB$ with the circle through $B,C,P$. The lines $BP$ and $CQ$ give the first angle equality.\n\nThe circle through $C,M,Q$ cuts $BP$ at $K$ nearer $B$. The circle through $B,N,P$ cuts $CQ$ at $L$ nearer $C$. The two inscribed angle relations give the remaining conditions on this branch.\n\nNeither construction uses $O$. The circumcenter comes last."
@title "IMO 2026 P2 · Movable construction"

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(A, B)
N = midpoint(A, C)
mc = segment(M, C) [color=gray, dash=dashed]
nb = segment(N, B) [color=gray, dash=dashed]
P = on(segment(A, C), 0.202682230358654) [color=teal, label_angle=45]
Q = intersect(line(A, B), circumcircle(B, C, P), other(B)) [hidden]
u = line(B, P) [hidden]
v = line(C, Q) [hidden]
K = intersect(u, circumcircle(C, M, Q), near(B)) [label_angle=184, label_dist=7]
L = intersect(v, circumcircle(B, N, P), near(C)) [label_angle=12, label_dist=7]
ak = segment(A, K) [color=gray]
al = segment(A, L) [color=gray]
kl = segment(K, L) [color=gray]
bk = segment(B, K) [color=blue]
cl = segment(C, L) [color=blue]
bl = segment(B, L) [color=teal]
ck = segment(C, K) [color=teal]
mk = segment(M, K) [color=gray]
nl = segment(N, L) [color=gray]
O = circumcenter(A, K, L)
om = segment(O, M) [color=purple]
onl = segment(O, N) [color=purple]

claim angle(K,B,A) = angle(A,C,L)
claim angle(L,B,K) = angle(L,N,C)
claim angle(L,C,K) = angle(B,M,K)
