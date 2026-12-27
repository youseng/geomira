@version 2
@writeup "## Vietnam TST 2021 P5\n\nGiven a fixed circle $(O)$ and two fixed points $B, C$ on that circle, let $A$ be a moving point on $(O)$ such that $\\triangle ABC$ is acute and scalene. Let $I$ be the midpoint of $BC$ and let $AD, BE, CF$ be the three heights of $\\triangle ABC$. In two rays $\\overrightarrow{FA}, \\overrightarrow{EA}$, we pick respectively $M,N$ such that $FM = CE, EN = BF$. Let $L$ be the intersection of $MN$ and $EF$, and let $G \\neq L$ be the second intersection of $(LEN)$ and $(LFM)$.\n\na) Show that the circle $(MNG)$ always goes through a fixed point.\n\nb) Let $AD$ intersects $(O)$ at $K \\neq A$. In the tangent line through $D$ of $(DKI)$, we pick $P,Q$ such that $GP \\parallel AB, GQ \\parallel AC$. Let $T$ be the center of $(GPQ)$. Show that $GT$ always goes through a fixed point.\n"
@title "Vietnam TST 2021 P5"
# Moving vertices, crossed lengths and a tangent
# Source: https://artofproblemsolving.com/community/c6h2512747p21276817

# For the fixed-point comparisons hold B,C and the circle fixed and vary A.

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

B = (-4, 0)
C = (4, 0)
O = on(perp_bisector(B, C), 21/32)
w = circle(O, B) [color=gray]
A = on(w, 102)
abc = polygon(A, B, C)
I = midpoint(B, C)

D = foot(A, line(B, C))
E = foot(B, line(C, A))
F = foot(C, line(A, B))
ad = segment(A, D) [color=gray]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]

M = divide(F, A, ratio(C, E, F, A))
N = divide(E, A, ratio(B, F, E, A)) [label_angle=245, label_dist=11]
L = intersect(line(M, N), line(E, F)) [layers=part_a]
ml = segment(M, L) [layers=part_a]
fl = segment(F, L) [layers=part_a]
u = circumcircle(L, E, N) [color=blue, layers=part_a]
v = circumcircle(L, F, M) [color=teal, layers=part_a]
G = intersect(u, v, other(L))
s = circumcircle(M, N, G) [color=purple, layers=part_a]
K = intersect(line(A, D), w, other(A)) [layers=part_b]
dk = segment(D, K) [color=gray, layers=part_b]
z = circumcircle(D, K, I) [color=blue, layers=part_b]
l = tangent(D, z) [color=blue, layers=part_b]
P = intersect(l, parallel(G, line(A, B))) [layers=part_b]
Q = intersect(l, parallel(G, line(A, C))) [layers=part_b]
gp = segment(G, P) [color=teal, layers=part_b]
gq = segment(G, Q) [color=teal, layers=part_b]
T = circumcenter(G, P, Q) [layers=part_b]
t = circle(T, G) [color=teal, layers=part_b]
gt = line(G, T) [color=purple, layers=part_b]
