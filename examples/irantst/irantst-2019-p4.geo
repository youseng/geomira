@version 2
@writeup "## Iran TST 2019 P4\n\nConsider triangle $ABC$ with orthocenter $H$. Let points $M$ and $N$ be the midpoints of segments $BC$ and $AH$. Point $D$ lies on line $MH$ so that $AD\\parallel BC$ and point $K$ lies on line $AH$ so that $DNMK$ is cyclic. Points $E$ and $F$ lie on lines $AC$ and $AB$ such that $\\angle EHM=\\angle C$ and $\\angle FHM=\\angle B$. Prove that points $D,E,F$ and $K$ lie on a circle.\n"
@title "Iran TST 2019 P4"
# Two angle conditions at the orthocenter
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 2, problem 4.

# 2019 Team Selection Test, p. 13.

# This branch uses directed angles modulo 180°. Check the rays separately for the ordinary-angle reading.
B = (-4, 0)
C = (4, 0)
A = (-1.5, 7)
abc = polygon(A, B, C)

H = orthocenter(A, B, C) [label_angle=180, label_dist=10]
M = midpoint(B, C)
N = midpoint(A, H)
D = intersect(line(M, H), parallel(A, line(B, C)))
ad = segment(A, D)
dm = segment(D, M) [color=gray]
u = circumcircle(D, N, M) [color=teal]
K = intersect(line(A, H), u, other(N))
ak = segment(A, K) [color=gray]
U = rotate(M, H, dangle(A, C, B)) [hidden]
V = rotate(M, H, -dangle(C, B, A)) [hidden]
E = intersect(line(A, C), line(H, U))
F = intersect(line(A, B), line(H, V))
bf = segment(B, F)
he = segment(H, E) [color=blue]
hf = segment(H, F) [color=blue]
v = circumcircle(D, E, F) [color=purple]

claim K on v
