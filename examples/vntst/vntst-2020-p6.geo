@version 2
@writeup "## Vietnam TST 2020 P6\n\nIn the scalene acute triangle $ABC$, $O$ is the circumcenter. $AD, BE, CF$ are three altitudes. And $H$ is the orthocenter. Let $G$ be the reflection point of $O$ through $BC$. Draw the diameter $EK$ in $\\odot (GHE)$, and the diameter $FL$ in $\\odot (GHF)$.\n\na) If $AK, AL$ and $DE, DF$ intersect at $U, V$ respectively, prove that $UV\\parallel EF$.\n\nb) Suppose $S$ is the intersection of the two tangents of the circumscribed circle of $\\triangle ABC$ at $B$ and $C$. $T$ is the intersection of $DS$ and $HG$. And $M,N$ are the projection of $H$ on $TE,TF$ respectively. Prove that $M,N,E,F$ are concyclic.\n"
@title "Vietnam TST 2020 P6"
# Reflected circumcenter and diameters through two feet
# Source: https://artofproblemsolving.com/community/c6h2167674p16110032

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

B = (-4, 0)
C = (4, 0)
A = (-0.75, 10.875)
abc = polygon(A, B, C)

D = foot(A, line(B, C)) [label_angle=270]
E = foot(B, line(C, A))
F = foot(C, line(A, B))
ad = segment(A, D) [color=gray]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]

O = circumcenter(A, B, C)
H = orthocenter(A, B, C) [label_angle=115, label_dist=7]
G = reflect(O, line(B, C))
og = segment(O, G) [color=gray, dash=dashed]
u = circumcircle(G, H, E) [color=blue, layers=part_a]
v = circumcircle(G, H, F) [color=teal, layers=part_a]
K = reflect(E, circumcenter(G, H, E)) [layers=part_a]
L = reflect(F, circumcenter(G, H, F)) [layers=part_a]
ek = segment(E, K) [color=blue, dash=dashed, layers=part_a]
fl = segment(F, L) [color=teal, dash=dashed, layers=part_a]
U = intersect(line(A, K), line(D, E)) [layers=part_a]
V = intersect(line(A, L), line(D, F)) [layers=part_a]
ak = segment(A, K) [color=blue, layers=part_a]
al = segment(A, L) [color=teal, layers=part_a]
de = segment(D, E) [color=blue, layers=part_a]
df = segment(D, F) [color=teal, layers=part_a]
uv = segment(U, V) [color=purple, layers=part_a]
ef = segment(E, F) [color=purple, layers=part_a]
w = circle(O, A) [color=gray, layers=part_b]
S = intersect(tangent(B, w), tangent(C, w)) [layers=part_b]
bs = segment(B, S) [layers=part_b]
cs = segment(C, S) [layers=part_b]
ds = segment(D, S) [layers=part_b]
hg = segment(H, G) [layers=part_b]
T = intersect(line(D, S), line(H, G)) [layers=part_b]
te = segment(T, E) [color=blue, layers=part_b]
tf = segment(T, F) [color=teal, layers=part_b]
M = foot(H, line(T, E)) [layers=part_b]
N = foot(H, line(T, F)) [layers=part_b]
hm = segment(H, M) [color=blue, dash=dashed, layers=part_b]
hn = segment(H, N) [color=teal, dash=dashed, layers=part_b]
s = circumcircle(M, N, E) [color=purple, layers=part_b]
