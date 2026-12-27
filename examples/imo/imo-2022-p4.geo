@version 2
@writeup "## IMO 2022 P4\n\nLet $ABCDE$ be a convex pentagon such that $BC = DE$. Assume that there is a point $T$ inside $ABCDE$ with $TB = TD$, $TC = TE$ and $\\angle ABT = \\angle TEA$. Let line $AB$ intersect lines $CD$ and $CT$ at points $P$ and $Q$, respectively. Assume that the points $P$, $B$, $A$, $Q$ occur on their line in that order. Let line $AE$ intersect lines $CD$ and $DT$ at points $R$ and $S$, respectively. Assume that the points $R$, $E$, $A$, $S$ occur on their line in that order.\n\nProve that the points $P$, $S$, $Q$, $R$ lie on a circle.\n"
@title "IMO 2022 P4"
# A convex pentagon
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
