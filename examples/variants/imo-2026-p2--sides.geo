@version 2
@writeup "## IMO 2026 P2\n\nLet $ABC$ be a triangle and let points $M$ and $N$ be the midpoints of sides $AB$ and $AC$, respectively. Let points $K$ and $L$ be chosen strictly inside triangles $BMC$ and $BNC$, respectively, such that $K$ lies strictly inside triangle $ABL$ and $L$ lies strictly inside triangle $AKC$. Suppose that\n\n$$\n\\begin{aligned}\n\\angle KBA &= \\angle ACL,\\\\\n\\angle LBK &= \\angle LNC,\\\\\n\\text{and}\\quad\\angle LCK &= \\angle BMK.\n\\end{aligned}\n$$\n\nLet $O$ be the circumcentre of triangle $AKL$. Prove that $OM = ON$.\n"
@title "IMO 2026 P2"
# Moving side cut
# Slide U inside its segment. Check the four strict interior conditions and all three equalities.

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(A, B)
N = midpoint(A, C)
mc = segment(M, C) [color=gray, dash=dashed]
nb = segment(N, B) [color=gray, dash=dashed]
# Drag U on AC to vary the common angle. Keep U and V strictly on the open sides.
# The circle through C,M,V meets BU at K and that through B,N,U meets CV at L.
# Midpoint normals give the corresponding tangent circles even for V=M or U=N.
# Require K strictly inside BMC and ABL, and L strictly inside BNC and AKC.
W = otherwise(intersect(segment(A, C), circle(A, dist(A, B)*dist(A, B)/dist(A, C)), near(C)), C) [hidden]
U = on(segment(A, W), 0.2747470233750643) [color=gray]
V = divide(A, B, dist(A, U)*dist(A, C)/(dist(A, B)*dist(A, B))) [hidden]
p = intersect(perp_bisector(C, M), perp(midpoint(M, V), line(A, B))) [hidden]
q = intersect(perp_bisector(B, N), perp(midpoint(N, U), line(A, C))) [hidden]
K = intersect(segment(B, U), circle(p, M), same_side(B, line(M, C)), same_side(B, line(C, V))) [label_angle=300, label_dist=7]
L = intersect(segment(C, V), circle(q, N), same_side(C, line(B, N)), same_side(C, line(B, U))) [label_angle=12, label_dist=7]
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

claim ∠KBA = ∠ACL
claim ∠LBK = ∠LNC
claim ∠LCK = ∠BMK
claim OM = ON
