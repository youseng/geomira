@version 2
@writeup "## Vietnam TST 2022 P3\n\nLet $ABCD$ be a parallelogram with $I$ the intersection of its diagonals $AC$ and $BD$. Consider a point $G$ inside triangle $IAB$ such that $\\angle IAG=\\angle IBG\\ne 45^\\circ-\\dfrac{\\angle AIB}{4}$. Denote by $E$, $F$ the projections of $C$ on $AG$ and of $D$ on $BG$, respectively. The median from $E$ of triangle $BEF$ and the median from $F$ of triangle $AEF$ meet at $H$.\n\na) Prove that $AF$, $BE$ and $IH$ are concurrent. Denote their common point by $L$.\n\nb) Let $K$ be the intersection of the lines $CE$ and $DF$. Let $J$ be the circumcenter of triangle $LAB$, and let $M$, $N$ be the circumcenters of triangles $EIJ$, $FIJ$, respectively. Prove that $EM$, $FN$ and the line joining the circumcenters of triangles $GAB$, $KCD$ are concurrent.\n"
@title "Vietnam TST 2022 P3"
# Two medians formed by projections in a parallelogram
# Source: https://nguyenvanlinh.wordpress.com/wp-content/uploads/2022/04/bai-3-tst-2022.pdf#page=1

# English translation of the Vietnamese text.

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

# Part a uses BE, printed BC in the linked solutions. Compare
# https://artofproblemsolving.com/downloads/printable_post_collections/3034681
A = (-4, 0)
B = (4, 0)
D = (-11, 13.5)
C = translate(D, A, B)
abcd = polygon(A, B, C, D)
I = intersect(line(A, C), line(B, D))
ac = segment(A, C) [color=gray, dash=dashed]
bd = segment(B, D) [color=gray, dash=dashed]
α = param(22, 28, 26)
G = intersect(rotate(ray(A, I), A, -α), rotate(ray(B, I), B, α))
E = foot(C, line(A, G))
F = foot(D, line(B, G))
ae = segment(A, E) [color=blue]
bf = segment(B, F) [color=teal]
ce = segment(C, E) [color=blue]
df = segment(D, F) [color=teal]
U = midpoint(B, F) [label="", layers=part_a]
V = midpoint(A, E) [label="", layers=part_a]
eu = line(E, U) [color=blue, layers=part_a]
fv = line(F, V) [color=teal, layers=part_a]
H = intersect(eu, fv) [layers=part_a]
L = intersect(line(A, F), line(B, E))
fl = segment(F, L) [color=gray]
el = segment(E, L) [color=gray]
ih = line(I, H) [color=purple, layers=part_a]
K = intersect(line(C, E), line(D, F)) [layers=part_b]
ke = segment(K, E) [color=blue, layers=part_b]
kf = segment(K, F) [color=teal, layers=part_b]
J = circumcenter(L, A, B) [layers=part_b]
M = circumcenter(E, I, J) [layers=part_b]
N = circumcenter(F, I, J) [layers=part_b]
P = circumcenter(G, A, B) [label="", color=purple, layers=part_b]
Q = circumcenter(K, C, D) [label="", color=purple, layers=part_b]
em = line(E, M) [color=blue, layers=part_b]
fn = line(F, N) [color=teal, layers=part_b]
pq = line(P, Q) [color=purple, layers=part_b]
T = intersect(em, fn) [label="", color=purple, layers=part_b]
