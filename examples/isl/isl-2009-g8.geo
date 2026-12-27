@version 2
@writeup "## ISL 2009 G8\n\nLet $ABCD$ be a circumscribed quadrilateral. Let $g$ be a line through $A$ which meets the segment $BC$ in $M$ and the line $CD$ in $N$. Denote by $I_1$, $I_2$, and $I_3$ the incenters of $\\triangle ABM$, $\\triangle MNC$, and $\\triangle NDA$, respectively.\n\nShow that the orthocenter of $\\triangle I_1I_2I_3$ lies on $g$.\n"
@title "ISL 2009 G8"
# A transversal across a circumscribed quadrilateral
# Drag the grey contact points in convex order. Keep M inside BC and note the order of A, M and N.


w = circle((0, 0), 3) [color=gray, dash=dashed]
T_1 = on(w, 268) [color=gray, label=""]
T_2 = on(w, 16) [color=gray, label=""]
T_3 = on(w, 90) [color=gray, label=""]
T_4 = on(w, 189) [color=gray, label=""]
a = tangent(T_1, w) [hidden]
b = tangent(T_2, w) [hidden]
c = tangent(T_3, w) [hidden]
d = tangent(T_4, w) [hidden]
A = intersect(d, a)
B = intersect(a, b)
C = intersect(b, c)
D = intersect(c, d)
q = polygon(A, B, C, D)
M = on(segment(B, C), 0.68) [label_angle=15, label_dist=9]
g = line(A, M) [color=gray]
N = intersect(g, c)
s_1 = segment(C, N) [color=gray]
I_1 = incenter(A, B, M)
I_2 = incenter(M, N, C)
I_3 = incenter(N, D, A)
w_1 = incircle(A, B, M) [color=blue]
w_2 = incircle(M, N, C) [color=teal]
w_3 = incircle(N, D, A) [color=purple]
u = polygon(I_1, I_2, I_3) [color=gray, dash=dashed]
H = orthocenter(I_1, I_2, I_3)

claim H on g
