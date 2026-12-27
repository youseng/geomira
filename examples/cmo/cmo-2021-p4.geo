@version 2
@writeup "## CMO 2021 P4\n\nAs shown in the figure, an acute triangle $ABC$ is inscribed in circle $\\omega$, with $AB>AC$. Point $M$ is the midpoint of the minor arc $\\widehat{BC}$ of $\\omega$, and $K$ is the point of $\\omega$ diametrically opposite $A$. The line through the center $O$ of $\\omega$ parallel to $AM$ meets segment $AB$ at $D$ and the extension of $CA$ beyond $A$ at $E$. Lines $BM$ and $CK$ meet at $P$, and lines $CM$ and $BK$ meet at $Q$.\n\nProve that $\\angle OEB+\\angle OPB=\\angle ODC+\\angle OQC$.\n"
@title "CMO 2021 P4"
# An arc midpoint, a diameter and a parallel through the center
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=67
# 36th CMO, held in 2020. English translation from Chinese.

# Keep ABC acute with AC shorter than AB. The ray for E extends CA beyond A.

@layer angles
A = (2.6, 4.4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = circumcenter(A, B, C)
M = arc_midpoint(ω, B, C) [color=blue]
K = reflect(A, O) [color=blue]
ak = segment(A, K) [color=blue]
am = segment(A, M)
g = parallel(O, line(A, M)) [hidden]
D = intersect(g, segment(A, B))
E = intersect(g, ray(A, reflect(C, A)))
ae = segment(A, E) [color=gray, dash=dashed]
oe = segment(O, E) [color=teal, width=2]
P = intersect(line(B, M), line(C, K))
Q = intersect(line(C, M), line(B, K))
bm = segment(B, M)
ck = segment(C, K)
bq = segment(B, Q)
cq = segment(C, Q)
op = segment(O, P) [color=purple, layers=angles]
eb = segment(E, B) [color=purple, layers=angles]
oq = segment(O, Q) [color=teal, layers=angles]
dc = segment(D, C) [color=teal, layers=angles]
