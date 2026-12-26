@version 2
@writeup "## Iran TST 2016 P3\n\nLet $ABCD$ be a convex quadrilateral, and let $P$, $Q$, $R$, and $S$ be points on the sides $AB$, $BC$, $CD$, and $DA$, respectively. Let the line segment $PR$ and $QS$ meet at $O$. Suppose that each of the quadrilaterals $APOS$, $BQOP$, $CROQ$, and $DSOR$ has an incircle. Prove that the lines $AC$, $PQ$, and $RS$ are either concurrent or parallel to each other.\n"
@title "Iran TST 2016 P3"
# Four incircles around a crossing of segments
# Source: https://artofproblemsolving.com/community/c6h1268837p6622082

# Test 1, day 1, problem 3.

# Move P or Q and use the two sliders to vary the four incircles.
O = (0, 0) [label_angle=45, label_dist=15]
P = (4, 0)
Q = (-2.25, 5.875)
k = param(1/4, 3/4, 7/16)
h = param(1/4, 3/4, 1/2)
t_1 = k * dist(O, P)
t_2 = dist(O, Q) - t_1
t_3 = h * dist(O, P)
t_4 = dist(O, P) - t_1
R = homothety(P, O, -(t_2 + t_3) / dist(O, P))
S = homothety(Q, O, -(t_3 + t_4) / dist(O, Q))
pr = segment(P, R) [color=gray]
qs = segment(Q, S) [color=gray]
T_1 = divide(O, P, k) [hidden]
T_2 = divide(O, Q, t_2 / dist(O, Q)) [hidden]
T_3 = divide(O, R, t_3 / dist(O, R)) [hidden]
T_4 = divide(O, S, t_4 / dist(O, S)) [hidden]
I_1 = intersect(bisector(P, O, Q), perp(T_1, line(O, P))) [hidden]
I_2 = intersect(bisector(Q, O, R), perp(T_2, line(O, Q))) [hidden]
I_3 = intersect(bisector(R, O, S), perp(T_3, line(O, R))) [hidden]
I_4 = intersect(bisector(S, O, P), perp(T_4, line(O, S))) [hidden]
u = circle(I_4, T_4) [color=blue]
v = circle(I_1, T_1) [color=teal]
w = circle(I_2, T_2) [color=blue]
z = circle(I_3, T_3) [color=teal]
a = reflect(line(O, P), line(P, I_1)) [hidden]
b = reflect(line(O, Q), line(Q, I_2)) [hidden]
c = reflect(line(O, R), line(R, I_3)) [hidden]
d = reflect(line(O, S), line(S, I_4)) [hidden]
A = intersect(d, a)
B = intersect(a, b)
C = intersect(b, c)
D = intersect(c, d)
abcd = polygon(A, B, C, D)
ac = line(A, C) [color=purple]
pq = line(P, Q) [color=purple]
rs = line(R, S) [color=purple]
T = intersect(pq, rs) [label="", color=purple]
