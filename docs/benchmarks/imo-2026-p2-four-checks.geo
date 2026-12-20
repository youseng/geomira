@version 2
@writeup "## IMO 2026 P2\n\nIn triangle $ABC$, let $M$ bisect $AB$ and $N$ bisect $AC$.\n\nChoose $K$ strictly inside both $BMC$ and $ABL$. Choose $L$ strictly inside both $BNC$ and $AKC$. The angles satisfy\n\n$$\n\\begin{aligned}\n\\angle KBA &= \\angle ACL,\\\\\n\\angle LBK &= \\angle LNC,\\\\\n\\angle LCK &= \\angle BMK.\n\\end{aligned}\n$$\n\nIf $O$ is the circumcentre of $AKL$, show that $OM=ON$.\n\n### What changes when you move K?\n\nOpen **Objects → Claims**. All four checks start true. Move K a little, keeping both points in the stated interiors. For a repeatable small move, open **Text**, find K and change only its first coordinate from `-2.593994582655318` to `-2.583994582655318`. Choose **Apply text** and return to **Objects**.\n\nThe ray carrying L preserves the first angle equality. The other two angle pairs separate, and OM and ON have different lengths. Undo to return to the original position.\n\nThe four claims check the drawing. They leave K free to move. To keep all three angle conditions during a small drag, compare the separate angle construction and move P instead.\n"
@title "IMO 2026 P2 · Four checks"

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

claim angle(K,B,A) = angle(A,C,L)
claim angle(L,B,K) = angle(L,N,C)
claim angle(L,C,K) = angle(B,M,K)
claim OM = ON
