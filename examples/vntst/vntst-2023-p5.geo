@version 2
@writeup "## Vietnam TST 2023 P5\n\nLet $ABCD$ be a convex quadrilateral with $\\angle B < \\angle A < 90^{o}$.  Let $I$ be the midpoint of $AB$ and $S$ the intersection of $AD$ and $BC$. Let $R$ be a variable point inside the triangle $SAB$ such that $\\angle ASR = \\angle BSR$. On the straight lines $AR, BR$ , take the points $E, F$, respectively so that $BE , AF$ are parallel to $RS$. Suppose that $EF$ intersects the circumcircle of triangle $SAB$ at points $H, K$. On the segment $AB$, take points $M , N$ such that $\\angle AHM =\\angle BHI$ , $\\angle BKN = \\angle AKI$.\n\na) Prove that the center $J$ of the circumcircle of triangle $SMN$ lies on a fixed line.\n\nb) On $BE, AF$ , take the points $P, Q$ respectively so that $CP$ is parallel to $SE$ and $DQ$ is parallel to $SF$. The lines $SE, SF$ intersect the circle $(SAB)$, respectively, at $U, V$. Let $G$ be the intersection of $AU$ and $BV$. Prove that the median of vertex $G$ of the triangle $GPQ$ always passes through a fixed point .\n"
@title "Vietnam TST 2023 P5"
# A moving angle bisector point in a quadrilateral
# Source: https://artofproblemsolving.com/community/c6h3052614p27506327

# Freeze ABCD while varying R on the selected bisector segment.

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

A = (-4, 0)
B = (4, 0)
C = (-17/16, 141/16)
D = (-201/64, 517/64)
abcd = polygon(A, B, C, D)
I = midpoint(A, B) [layers=part_a]
S = intersect(line(A, D), line(B, C))
ds = segment(D, S)
cs = segment(C, S)
T = intersect(bisector(A, S, B), segment(A, B)) [hidden]
R = on(segment(S, T), 11/16)
sr = segment(S, T) [color=gray, dash=dashed]
E = intersect(line(A, R), parallel(B, line(R, S)))
F = intersect(line(B, R), parallel(A, line(R, S)))
ae = segment(A, E) [color=gray]
bf = segment(B, F) [color=gray]
be = segment(B, E) [color=blue]
af = segment(A, F) [color=teal]
w = circumcircle(S, A, B) [color=gray]
ef = line(E, F) [layers=part_a]
H = intersect(ef, w, along(+)) [layers=part_a]
K = intersect(ef, w, other(H)) [layers=part_a]
M = intersect(symmedian(H, A, B), segment(A, B)) [layers=part_a]
N = intersect(symmedian(K, A, B), segment(A, B)) [layers=part_a]
ha = segment(H, A) [color=gray, layers=part_a]
hb = segment(H, B) [color=gray, layers=part_a]
ka = segment(K, A) [color=gray, layers=part_a]
kb = segment(K, B) [color=gray, layers=part_a]
hm = segment(H, M) [color=blue, layers=part_a]
hi = segment(H, I) [color=blue, layers=part_a]
kn = segment(K, N) [color=teal, layers=part_a]
ki = segment(K, I) [color=teal, layers=part_a]
J = circumcenter(S, M, N) [color=purple, layers=part_a]
j = circle(J, M) [color=purple, layers=part_a]
P = intersect(line(B, E), parallel(C, line(S, E))) [layers=part_b]
Q = intersect(line(A, F), parallel(D, line(S, F))) [label_angle=155, label_dist=10, layers=part_b]
cp = segment(C, P) [color=blue, dash=dashed, layers=part_b]
dq = segment(D, Q) [color=teal, dash=dashed, layers=part_b]
U = intersect(line(S, E), w, other(S)) [layers=part_b]
V = intersect(line(S, F), w, other(S)) [layers=part_b]
su = segment(S, U) [color=blue, layers=part_b]
sv = segment(S, V) [color=teal, layers=part_b]
au = segment(A, U) [layers=part_b]
bv = segment(B, V) [layers=part_b]
G = intersect(line(A, U), line(B, V)) [layers=part_b]
gpq = polygon(G, P, Q) [layers=part_b]
W = midpoint(P, Q) [label="", color=purple, layers=part_b]
gw = line(G, W) [color=purple, layers=part_b]
