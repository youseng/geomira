@version 2
@writeup "## Iran TST 2016 P10\n\nLet $ABC$ be a triangle with $CA \\neq CB$. Let $D$, $F$, and $G$ be the midpoints of the sides $AB$, $AC$, and $BC$ respectively. A circle $\\Gamma$ passing through $C$ and tangent to $AB$ at $D$ meets the segments $AF$ and $BG$ at $H$ and $I$, respectively. The points $H'$ and $I'$ are symmetric to $H$ and $I$ about $F$ and $G$, respectively. The line $H'I'$ meets $CD$ and $FG$ at $Q$ and $M$, respectively. The line $CM$ meets $\\Gamma$ again at $P$. Prove that $CQ = QP$.\n"
@title "Iran TST 2016 P10"
# A circle tangent at a midpoint and two reflections
# Source: https://artofproblemsolving.com/community/c6h1268908p6622796

# Keep H on AF and I on BG. Check those segment bounds when moving C.

# Test 2, day 2, problem 4.

A = (-4, 0)
B = (4, 0)
C = (-1, 6.125)
abc = polygon(A, B, C)
D = midpoint(A, B)
F = midpoint(A, C)
G = midpoint(B, C)
O = intersect(perp(D, line(A, B)), perp_bisector(C, D)) [hidden]
w = circle(O, D) [color=blue, label="Γ"]
H = apply(inversion(circle(A, D)), C)
I = apply(inversion(circle(B, D)), C)
H' = reflect(H, F)
I' = reflect(I, G) [label_angle=70, label_dist=12]
l = line(H', I') [color=teal]
fg = line(F, G) [color=gray]
cd = segment(C, D) [color=purple]
Q = intersect(l, line(C, D))
M = intersect(l, fg)
P = intersect(line(C, M), w, other(C))
cm = segment(C, M) [color=gray]
qp = segment(Q, P) [color=purple]

claim CQ = QP
