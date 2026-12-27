@version 2
@writeup "## Vietnam TST 2018 P1\n\nLet $ABC$ be an acute, non-isosceles triangle with $D$, $E$, $F$ the midpoints of $BC$, $CA$, $AB$, respectively. Denote by $(O)$ and $(O')$ the circumcircle and the Euler circle of triangle $ABC$. Consider a point $P$ inside triangle $DEF$, and let $DP$, $EP$, $FP$ meet $(O')$ again at $D'$, $E'$, $F'$, respectively. Let $A'$ be the point such that $D'$ is the midpoint of $AA'$. Define $B'$, $C'$ similarly.\n\na) Prove that if $PO=PO'$ then $O\\in (A'B'C')$.\n\nb) Let $X$ be the reflection of $A'$ across the line $OD$. Define $Y$, $Z$ similarly. Let $H$ be the orthocenter of triangle $ABC$ and let $XH$, $YH$, $ZH$ meet $BC$, $CA$, $AB$ at $M$, $N$, $K$, respectively. Prove that $M$, $N$, $K$ are collinear.\n"
@title "Vietnam TST 2018 P1"
# Separate points in (a) and (b)
# Switch between the two layers and drag each P inside DEF, keeping PO = PO′ in (a).
# Source: https://diendantoanhoc.org/topic/181155-vn-tst-2018/

@layer part_a
@layer part_b [visible=false]

B = (-4, 0)
C = (4, 0)
A = (-2.75, 8.5)
abc = polygon(A, B, C)
D = midpoint(B, C)
E = midpoint(C, A)
F = midpoint(A, B)
O = circumcenter(A, B, C)
O' = circumcenter(D, E, F) [layers=part_a]
w = circle(O, A) [color=gray, layers=part_a]
n = circle(O', D) [color=teal]
def = polygon(D, E, F) [color=teal, opacity=0.6]
P = on(perp_bisector(O, O'), -1/2) [layers=part_a]
D' = intersect(line(D, P), n, other(D)) [label_angle=150, layers=part_a]
E' = intersect(line(E, P), n, other(E)) [layers=part_a]
F' = intersect(line(F, P), n, other(F)) [layers=part_a]
d = segment(D, D') [color=gray, dash=dashed, layers=part_a]
e = segment(E, E') [color=gray, dash=dashed, layers=part_a]
f = segment(F, F') [color=gray, dash=dashed, layers=part_a]
A' = reflect(A, D') [label_angle=245, label_dist=17, layers=part_a]
B' = reflect(B, E') [layers=part_a]
C' = reflect(C, F') [layers=part_a]
P_2 = (-1499/1088, 4081/1088) [label="P", layers=part_b]
D_2 = intersect(line(D, P_2), n, other(D)) [label_angle=150, label="D'", layers=part_b]
E_2 = intersect(line(E, P_2), n, other(E)) [label="E'", layers=part_b]
F_2 = intersect(line(F, P_2), n, other(F)) [label="F'", layers=part_b]
d_2 = segment(D, D_2) [color=gray, dash=dashed, layers=part_b]
e_2 = segment(E, E_2) [color=gray, dash=dashed, layers=part_b]
f_2 = segment(F, F_2) [color=gray, dash=dashed, layers=part_b]
A_2 = reflect(A, D_2) [label_angle=245, label_dist=17, label="A'", layers=part_b]
B_2 = reflect(B, E_2) [label="B'", layers=part_b]
C_2 = reflect(C, F_2) [label="C'", layers=part_b]
a_1 = segment(A, A') [color=blue, layers=part_a]
b_1 = segment(B, B') [color=blue, layers=part_a]
c_1 = segment(C, C') [color=blue, layers=part_a]
u = circumcircle(A', B', C') [color=purple, layers=part_a]
X = reflect(A_2, line(O, D)) [layers=part_b]
Y = reflect(B_2, line(O, E)) [layers=part_b]
Z = reflect(C_2, line(O, F)) [layers=part_b]
ax = segment(A_2, X) [color=gray, layers=part_b]
by = segment(B_2, Y) [color=gray, layers=part_b]
cz = segment(C_2, Z) [color=gray, layers=part_b]
H = orthocenter(A, B, C) [layers=part_b]
M = intersect(line(X, H), line(B, C)) [layers=part_b]
N = intersect(line(Y, H), line(C, A)) [layers=part_b]
K = intersect(line(Z, H), line(A, B)) [layers=part_b]
mb = segment(M, B) [layers=part_b]
nc = segment(N, C) [layers=part_b]
kb = segment(K, B) [layers=part_b]
xm = segment(X, M) [color=blue, layers=part_b]
yn = line(Y, N) [color=blue, layers=part_b]
zk = segment(Z, K) [color=blue, layers=part_b]
mn = line(M, N) [color=purple, layers=part_b]
