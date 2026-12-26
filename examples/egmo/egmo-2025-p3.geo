@version 2
@writeup "## EGMO 2025 P3\n\nLet $ABC$ be an acute triangle. Points $B$, $D$, $E$, and $C$ lie on a line in this order and satisfy $BD = DE = EC$. Let $M$ and $N$ be the midpoints of $AD$ and $AE$, respectively. Suppose triangle $ADE$ is acute, and let $H$ be its orthocentre. Points $P$ and $Q$ lie on lines $BM$ and $CN$, respectively, such that $D$, $H$, $M$, and $P$ are concyclic and pairwise different, and $E$, $H$, $N$, and $Q$ are concyclic and pairwise different. Prove that $P$, $Q$, $N$, and $M$ are concyclic.\n\nThe orthocentre of a triangle is the point of intersection of its altitudes.\n"
@title "EGMO 2025 P3"
# Thirds of a side and circles through an orthocentre

A = (-0.7, 6.2)
B = (-6, 0)
C = (6, 0)
abc = polygon(A, B, C)
D = homothety(C, B, 1/3)
E = homothety(B, C, 1/3)
M = midpoint(A, D)
N = midpoint(A, E)
H = orthocenter(A, D, E)
a = segment(A, D) [color=gray]
b = segment(A, E) [color=gray]
u = circumcircle(D, H, M) [color=teal]
v = circumcircle(E, H, N) [color=blue]
s = line(B, M) [color=purple]
t = line(C, N) [color=purple]
P = intersect(s, u, other(M))
Q = intersect(t, v, other(N))

claim PQNM cyclic
