@version 2
@writeup "## IMO 2022 P4\n\nLet $ABCDE$ be a convex pentagon such that $BC = DE$. Assume that there is a point $T$ inside $ABCDE$ with $TB = TD$, $TC = TE$ and $\\angle ABT = \\angle TEA$. Let line $AB$ intersect lines $CD$ and $CT$ at points $P$ and $Q$, respectively. Assume that the points $P$, $B$, $A$, $Q$ occur on their line in that order. Let line $AE$ intersect lines $CD$ and $DT$ at points $R$ and $S$, respectively. Assume that the points $R$, $E$, $A$, $S$ occur on their line in that order.\n\nProve that the points $P$, $S$, $Q$, $R$ lie on a circle.\n"
@title "IMO 2022 P4"
# A convex pentagon
# Keep B, C, D, E in convex order around T. Set 0 < t < 1. The angle adapts to both line orders.

T = (0, 0)
B = (-3, 1)
C = (-2, -3)
D = on(circle(T, B), 306)
# Keep the pentagon convex and T inside. The two directed angles at T
# from TB to TC and from TD to TE agree. The similarity is a rotation.
E = spiral(C, T, B, T, D)
# A valid angle must be less than β so the cuts Q and S are forward.
# Going back to CD bounds the difference by the two base angles of CTD.
# The two rays must also meet beyond the chord BE. See ADR-0316.
t = param(0, 1, 0.703801396801515)
β = angle(B, T, C)
u_0 = angle(T, C, D)
v_0 = angle(C, D, T)
h = angle(T, B, E) - angle(T, E, B)
i = sqrt((u_0-v_0)*(u_0-v_0))
j = sqrt(h*h)
k = (i+j+sqrt((i-j)*(i-j)))/2
l = β-(u_0+v_0-k)/2
low = (l+sqrt(l*l))/2
α = low + t*(β-low)
# The orientation sign follows a reflection.
θ = α*cos(angle(C, T, rotate(B, T, 90)))/sin(β)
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
