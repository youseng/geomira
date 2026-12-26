@version 2
@writeup "## Iran TST 2019 P15\n\nLet $M,N$ and $P$ be the midpoints of the sides $BC,AC$ and $AB$ in triangle $ABC$, respectively. Suppose that the point $K$ lies on the segment $NP$ such that $AK$ be angle bisector of $\\angle BKC$. The lines $BK$ and $MN$ meet at a point $E$ and the lines $CK$ and $MP$ meet at a point $F$. Let $H$ be the foot of the altitude from $A$ to $BC$ and circumcircle of the triangle $AKH$ intersects the circumcircle of the triangle $EFH$ for the second time at $L$. Prove that lines $EF,MK$ and $HL$ are concurrent.\n"
@title "Iran TST 2019 P15"
# An angle bisector on a midsegment
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 1, problem 3.

# 2019 Team Selection Test, p. 16.

B = (-4, 0)
C = (4, 0)
K = (-2, 1.75) [label_angle=20, label_dist=17]
G = intersect(bisector(B, K, C), segment(B, C)) [hidden]
A = reflect(G, K)
abc = polygon(A, B, C)
M = midpoint(B, C) [label_angle=270, label_dist=19]
N = midpoint(A, C) [label_angle=20, label_dist=12]
P = midpoint(A, B) [label_angle=200, label_dist=12]
np = segment(N, P) [color=gray]
ak = segment(A, K) [color=teal]
E = intersect(line(B, K), line(M, N))
F = intersect(line(C, K), line(M, P))
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
me = segment(M, E) [color=gray]
mf = segment(M, F) [color=gray]
H = foot(A, line(B, C)) [label_angle=315, label_dist=13]
ah = segment(A, H)
u = circumcircle(A, K, H) [color=blue]
v = circumcircle(E, F, H) [color=teal]
L = intersect(u, v, other(H)) [label_angle=20, label_dist=12]
ef = line(E, F) [color=purple]
mk = line(M, K) [color=purple]
hl = line(H, L) [color=purple]
T = intersect(ef, mk) [hidden]

claim concurrent(ef, mk, hl)
