@version 1
@title "IMO 2026 P2 · Two more midpoints"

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
