@version 2
@writeup "## ISL 2022 G1\n\nLet $ABCDE$ be a convex pentagon such that $BC=DE$. Assume there is a point $T$ inside $ABCDE$ with $TB=TD$, $TC=TE$ and $\\angle TBA=\\angle AET$. Let lines $CD$ and $CT$ intersect line $AB$ at points $P$ and $Q$, respectively, and let lines $CD$ and $DT$ intersect line $AE$ at points $R$ and $S$, respectively. Assume that points $P,B,A,Q$ and $R,E,A,S$ respectively, are collinear and occur on their lines in this order.\n\nProve that the points $P$, $S$, $Q$, $R$ are concyclic.\n"
@title "ISL 2022 G1"
# A pentagon with two pairs of equal distances
# Choose α so ABCDE is convex with T inside. Check the strict orders P–B–A–Q and R–E–A–S.

T = (0, 0)
B = (-3, 1)
C = (-2, -3)
D = on(circle(T, B), 306)
# Keep the pentagon convex and T inside. The two directed angles at T
# from TB to TC and from TD to TE agree. The similarity is a rotation.
E = spiral(C, T, B, T, D)
α = param(0, 180, 60)
# The quotient gives the orientation sign. Choose a strict interior angle.
θ = α*cos(angle(C, T, rotate(B, T, 90)))/sin(angle(B, T, C))
A = intersect(ray(B, rotate(T, B, θ)), ray(E, rotate(T, E, -θ)))
b = line(B, A) [color=gray]
e = line(E, A) [color=gray]
p = polygon(A, B, C, D, E)
tb = segment(T, B) [color=teal]
te = segment(T, E) [color=teal]
c = line(C, D) [color=gray]
u = line(C, T) [color=blue]
v = line(D, T) [color=blue]
# Use the four exterior rays to enforce the two stated line orders.
P = intersect(ray(B, reflect(A, B)), c) [label_angle=90]
Q = intersect(ray(A, reflect(B, A)), u) [label_angle=0, label_dist=10]
R = intersect(ray(E, reflect(A, E)), c)
S = intersect(ray(A, reflect(E, A)), v) [label_angle=90]

claim PSQR cyclic
