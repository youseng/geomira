@version 2
@writeup "## Vietnam TST 2017 P3\n\nTriangle $ABC$ with incircle $(I)$ touches the sides $AB$, $BC$, $AC$ at $F$, $D$, $E$, respectively. $I_b$, $I_c$ are $B$- and $C$-excenters of $ABC$. $P$, $Q$ are midpoints of $I_bE$, $I_cF$. $(PAC)\\cap AB=\\{A,R\\}$, $(QAB)\\cap AC=\\{A,S\\}$.\n\na. Prove that $PR$, $QS$, $AI$ are concurrent.\n\nb. $DE$, $DF$ cut $I_bI_c$ at $K$, $J$, respectively. $EJ\\cap FK=\\{M\\}$. $PE$, $QF$ cut $(PAC)$, $(QAB)$ at $X$, $Y$ respectively. Prove that $BY$, $CX$, $AM$ are concurrent.\n"
@title "Vietnam TST 2017 P3"
# Contacts of an incircle and two excenters
# Source: https://artofproblemsolving.com/community/c6h1411302p7929735

# Day 1, problem 3.

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

B = (-4, 0)
C = (4, 0)
A = (-0.875, 8)
abc = polygon(A, B, C)
I = incenter(A, B, C)
w = incircle(A, B, C) [color=gray]
F = foot(I, line(A, B))
D = foot(I, line(B, C))
E = foot(I, line(A, C))
I_b = excenter(B, C, A)
I_c = excenter(C, A, B)
ib = segment(I_b, E) [color=gray, dash=dashed]
ic = segment(I_c, F) [color=gray, dash=dashed]
P = midpoint(I_b, E)
Q = midpoint(I_c, F) [label_angle=290]
u = circumcircle(P, A, C) [color=blue]
v = circumcircle(Q, A, B) [color=teal]
R = intersect(u, line(A, B), other(A)) [label_angle=180, label_dist=12, layers=part_a]
S = intersect(v, line(A, C), other(A)) [layers=part_a]
pr = line(P, R) [color=blue, layers=part_a]
qs = line(Q, S) [color=teal, layers=part_a]
ai = line(A, I) [color=purple, layers=part_a]
bc = segment(I_b, I_c) [color=gray, layers=part_b]
K = intersect(line(D, E), line(I_b, I_c)) [layers=part_b]
J = intersect(line(D, F), line(I_b, I_c)) [layers=part_b]
dk = segment(D, K) [color=gray, layers=part_b]
dj = segment(D, J) [color=gray, layers=part_b]
ej = segment(E, J) [color=gray, layers=part_b]
fk = segment(F, K) [color=gray, layers=part_b]
M = intersect(line(E, J), line(F, K)) [layers=part_b]
X = intersect(line(P, E), u, other(P)) [layers=part_b]
Y = intersect(line(Q, F), v, other(Q)) [layers=part_b]
ex = segment(E, X) [color=gray, dash=dashed, layers=part_b]
fy = segment(F, Y) [color=gray, dash=dashed, layers=part_b]
by = line(B, Y) [color=teal, layers=part_b]
cx = line(C, X) [color=blue, layers=part_b]
am = line(A, M) [color=purple, layers=part_b]
T = intersect(pr, qs) [label="", color=purple, layers=part_a]
U = intersect(by, cx) [label="", color=purple, layers=part_b]
