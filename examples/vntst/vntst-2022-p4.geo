@version 2
@writeup "## Vietnam TST 2022 P4\n\nAn acute, non-isosceles triangle $ABC$ is inscribed in a circle with centre $O$. A line go through $O$ and midpoint $I$ of $BC$ intersects $AB, AC$ at $E, F$ respectively. Let $D, G$ be reflections to $A$ over $O$ and circumcentre of $(AEF)$, respectively. Let $K$ be the reflection of $O$ over circumcentre of $(OBC)$.\n\n$a)$ Prove that $D, G, K$ are collinear.\n\n$b)$ Let $M, N$ are points on $KB, KC$ that $IM\\perp AC$, $IN\\perp AB$. The midperpendiculars of $IK$ intersects $MN$ at $H$. Assume that $IH$ intersects $AB, AC$ at $P, Q$ respectively. Prove that the circumcircle of $\\triangle APQ$ intersects $(O)$ the second time at a point on $AI$.\n"
@title "Vietnam TST 2022 P4"
# Three point reflections and a chord through a midpoint
# Source: https://artofproblemsolving.com/community/c6h2832981p25073453

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

B = (-4, 0)
C = (4, 0)
A = (-1.625, 6) [label_angle=150]
abc = polygon(A, B, C)

O = circumcenter(A, B, C)
w = circle(O, A) [color=gray]
I = midpoint(B, C) [label_angle=149, label_dist=9]
oi = line(O, I) [color=gray]
E = intersect(oi, line(A, B)) [layers=part_a]
F = intersect(oi, line(A, C)) [layers=part_a]
ae = segment(A, E) [layers=part_a]
U = circumcenter(A, E, F) [label="", color=blue, layers=part_a]
V = circumcenter(O, B, C) [label="", color=teal, layers=part_a]
u = circle(U, A) [color=blue, layers=part_a]
v = circle(V, O) [color=teal, layers=part_a]
D = reflect(A, O) [layers=part_a]
G = reflect(A, U) [layers=part_a]
K = reflect(O, V)
ad = segment(A, D) [color=gray, layers=part_a]
ag = segment(A, G) [color=blue, layers=part_a]
ok = segment(O, K) [color=teal, layers=part_a]
dg = line(D, G) [color=purple, layers=part_a]
M = intersect(line(K, B), perp(I, line(A, C))) [layers=part_b]
N = intersect(line(K, C), perp(I, line(A, B))) [layers=part_b]
kb = segment(K, B) [layers=part_b]
kc = segment(K, C) [layers=part_b]
im = segment(I, M) [color=blue, layers=part_b]
in = segment(I, N) [color=blue, layers=part_b]
mn = line(M, N) [color=teal, layers=part_b]
l = perp_bisector(I, K) [color=gray, dash=dashed, layers=part_b]
H = intersect(mn, l) [layers=part_b]
ih = line(I, H) [color=teal, layers=part_b]
P = intersect(ih, line(A, B)) [layers=part_b]
Q = intersect(ih, line(A, C)) [layers=part_b]
bp = segment(B, P) [layers=part_b]
s = circumcircle(A, P, Q) [color=purple, layers=part_b]
ai = line(A, I) [color=purple, layers=part_b]
L = intersect(s, w, other(A)) [label="", color=purple, layers=part_b]
