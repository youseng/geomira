@version 2
@writeup "## CMO 2024 P5\n\nIn acute $\\triangle ABC$, $K$ is on the extension of segment $BC$. $P,Q$ are two points such that $KP\\parallel AB$, $BK=BP$ and $KQ\\parallel AC$, $CK=CQ$. The circumcircle of $\\triangle KPQ$ intersects $AK$ again at $T$. Prove that\n\n(1) $\\angle BTC+\\angle APB=\\angle CQA$.\n\n(2) $AP\\cdot BT\\cdot CQ=AQ\\cdot CT\\cdot BP$.\n"
@title "CMO 2024 P5"
# An exterior point and two parallels in an acute triangle
# Source: https://artofproblemsolving.com/community/c6h3207010p29308043
# 39th CMO, held in 2023. Proposed by Yijie He and Yijuan Yao.

@layer lengths
A = (-1.95, 6.5)
B = (-4, 0) [label_angle=270]
C = (4, 0)
abc = polygon(A, B, C)
K = on(ray(C, reflect(B, C)), 11/20)
ck = segment(C, K) [dash=dashed]
P = reflect(K, perp(B, line(A, B))) [color=teal]
Q = reflect(K, perp(C, line(A, C))) [color=teal]
pk = segment(P, K) [color=teal]
qk = segment(Q, K) [color=teal]
bp = segment(B, P)
cq = segment(C, Q)
ω = circumcircle(K, P, Q) [color=blue]
T = intersect(ω, line(A, K), other(K)) [color=blue, label_angle=262]
ak = segment(A, K) [color=blue]
ap = segment(A, P) [color=purple, layers=lengths]
aq = segment(A, Q) [color=purple, layers=lengths]
bt = segment(B, T) [color=purple, layers=lengths]
ct = segment(C, T) [color=purple, layers=lengths]
