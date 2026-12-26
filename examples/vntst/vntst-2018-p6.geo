@version 2
@writeup "## Vietnam TST 2018 P6\n\nLet $ABC$ be an acute triangle inscribed in $(O)$ and let $(J)$ be the $A$-excircle of the triangle. Let $D$, $E$, $F$ be the points of tangency of $(J)$ with $BC$, $CA$, $AB$, respectively.\n\na) Let $L$ be the midpoint of $BC$. The circle with diameter $LJ$ meets $DE$, $DF$ at $K$, $H$. Prove that $(BDK)$ and $(CDH)$ intersect on $(J)$.\n\nb) Suppose $EF$ meets $BC$ at $G$ and $GJ$ meets $AB$, $AC$ at $M$, $N$, respectively. Let $P$, $Q$ be points on $JB$, $JC$ such that $\\angle PAB=\\angle QAC=90^\\circ$. Let $T$ be the intersection of $PM$, $QN$ and $S$ the midpoint of the major arc $BC$ of $(O)$. Let $I$ be the incenter of triangle $ABC$. Prove that $SI$ meets $AT$ at a point on $(O)$.\n"
@title "Vietnam TST 2018 P6"
# An excircle and the midpoint of the major arc
# Source: https://diendantoanhoc.org/topic/181155-vn-tst-2018/

# English translation of the Vietnamese text.

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

B = (-4, 0)
C = (4, 0)
A = (-2.125, 9.5)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [layers=part_a]
w = circle(O, A) [color=gray]
J = excenter(A, B, C)
D = foot(J, line(B, C)) [layers=part_a]
E = foot(J, line(C, A))
F = foot(J, line(A, B))
j = circle(J, D) [color=teal]
bf = segment(B, F)
ce = segment(C, E)
L = midpoint(B, C) [layers=part_a]
u = diameter_circle(L, J) [color=blue, layers=part_a]
lj = segment(L, J) [color=blue, dash=dashed, layers=part_a]
K = intersect(line(D, E), u, other(D)) [layers=part_a]
H = intersect(line(D, F), u, other(D)) [layers=part_a]
de = segment(D, E) [color=gray, layers=part_a]
df = segment(D, F) [color=gray, layers=part_a]
v = circumcircle(B, D, K) [color=purple, layers=part_a]
z = circumcircle(C, D, H) [color=purple, layers=part_a]
W = intersect(v, z, other(D)) [label="", color=purple, layers=part_a]
G = intersect(line(E, F), line(B, C)) [layers=part_b]
fg = segment(F, G) [color=gray, layers=part_b]
cg = segment(C, G) [layers=part_b]
gj = line(G, J) [color=gray, layers=part_b]
M = intersect(gj, line(A, B)) [layers=part_b]
N = intersect(gj, line(A, C)) [layers=part_b]
fm = segment(F, M) [layers=part_b]
en = segment(E, N) [layers=part_b]
P = intersect(line(J, B), perp(A, line(A, B))) [layers=part_b]
Q = intersect(line(J, C), perp(A, line(A, C))) [layers=part_b]
jp = segment(J, P) [color=gray, layers=part_b]
jq = segment(J, Q) [color=gray, layers=part_b]
ap = segment(A, P) [color=gray, layers=part_b]
aq = segment(A, Q) [color=gray, layers=part_b]
T = intersect(line(P, M), line(Q, N)) [layers=part_b]
pt = segment(P, T) [color=blue, layers=part_b]
qt = segment(Q, T) [color=blue, layers=part_b]
S = intersect(perp_bisector(B, C), w, same_side(A, line(B, C))) [layers=part_b]
I = incenter(A, B, C) [layers=part_b]
i = incircle(A, B, C) [color=teal, layers=part_b]
si = line(S, I) [color=purple, layers=part_b]
at = line(A, T) [color=purple, layers=part_b]
R = intersect(si, at) [label="", color=purple, layers=part_b]
