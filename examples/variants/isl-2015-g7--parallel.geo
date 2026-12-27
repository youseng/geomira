@version 2
@writeup "## ISL 2015 G7\n\nLet $ABCD$ be a convex quadrilateral, and let $P$, $Q$, $R$, and $S$ be points on the sides $AB$, $BC$, $CD$, and $DA$, respectively. Let the line segments $PR$ and $QS$ meet at $O$. Suppose that each of the quadrilaterals $APOS$, $BQOP$, $CROQ$, and $DSOR$ has an incircle.\n\nProve that the lines $AC$, $PQ$, and $RS$ are either concurrent or parallel to each other.\n"
@title "ISL 2015 G7"
# Parallel lines
# The opposite centers U and W are reflections in O. V and Z move independently. Vary θ while all four cells stay convex. Compare all three directions.

# Open Layers and select centres to adjust the incircles.
@layer centres [visible=false]
O = (0, 0)
a = line(O, (1, 0)) [hidden]
θ = param(0, 180, 72)
b = rotate(a, O, θ) [hidden]
i = rotate(a, O, θ/2) [hidden]
j = perp(O, i) [hidden]
U = on(i, 2.5) [layers=centres]
V = on(j, 1.5) [layers=centres]
W = reflect(U, O) [layers=centres]
Z = on(j, -1.9) [layers=centres]
u = circle(U, foot(U, a)) [color=blue]
v = circle(V, foot(V, a)) [color=teal]
w = circle(W, foot(W, a)) [color=blue]
z = circle(Z, foot(Z, a)) [color=teal]
x_1 = tangent(u, v, along(-), far_from(O)) [hidden]
x_2 = tangent(v, w, along(-), far_from(O)) [hidden]
x_3 = tangent(w, z, along(-), far_from(O)) [hidden]
x_4 = tangent(z, u, along(-), far_from(O)) [hidden]
A = intersect(x_4, x_1)
B = intersect(x_1, x_2)
C = intersect(x_2, x_3)
D = intersect(x_3, x_4)
P = intersect(x_1, b)
Q = intersect(x_2, a)
R = intersect(x_3, b)
S = intersect(x_4, a)
q = polygon(A, B, C, D)
s_1 = segment(P, R) [color=gray]
s_2 = segment(Q, S) [color=gray]
m = line(A, C) [color=purple]
n = line(P, Q) [color=purple]
r = line(R, S) [color=purple]

claim parallel(n, r)
claim parallel(m, n)
