@version 2
@writeup "## IMO 2026 P2\n\nLet $ABC$ be a triangle and let points $M$ and $N$ be the midpoints of sides $AB$ and $AC$, respectively. Let points $K$ and $L$ be chosen strictly inside triangles $BMC$ and $BNC$, respectively, such that $K$ lies strictly inside triangle $ABL$ and $L$ lies strictly inside triangle $AKC$. Suppose that\n\n$$\n\\begin{aligned}\n\\angle KBA &= \\angle ACL,\\\\\n\\angle LBK &= \\angle LNC,\\\\\n\\text{and}\\quad\\angle LCK &= \\angle BMK.\n\\end{aligned}\n$$\n\nLet $O$ be the circumcentre of triangle $AKL$. Prove that $OM = ON$.\n"
@title "IMO 2026 P2"
# Two interior points and a circumcentre

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(A, B)
N = midpoint(A, C)
mc = segment(M, C) [color=gray, dash=dashed]
nb = segment(N, B) [color=gray, dash=dashed]
# K is a numerical position. After dragging, the last two equalities can change.
# Move K such that angle LBK = angle LNC and angle LCK = angle BMK
K = (-2.593994582655318, 1.6759306152224331) [label_angle=184, label_dist=7]
L = on(ray(C, rotate(A, C, angle(K, B, A))), 3/8) [label_angle=12, label_dist=7]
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

claim OM = ON
