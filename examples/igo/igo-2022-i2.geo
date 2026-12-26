@version 2
@writeup "## IGO 2022 Intermediate P2\n\nTwo circles $\\omega_1$ and $\\omega_2$ with equal radius intersect at two points $E$ and $X$. Arbitrary points $C, D$ lies on $\\omega_1, \\omega_2$. Parallel lines to $XC, XD$ from $E$ intersect $\\omega_2, \\omega_1$ at $A, B$, respectively. Suppose that $CD$ intersect $\\omega_1, \\omega_2$ again at $P, Q$, respectively. Prove that $ABPQ$ is concyclic.\n"
@title "IGO 2022 Intermediate P2"
# Parallel chords of two circles of equal radius

# Show the centres layer to adjust the two equal circles.
@layer centres [visible=false]
U = (-1.8, 0) [layers=centres]
V = (1.8, 0) [layers=centres]
ω_1 = circle(U, 4) [color=blue, label="ω_1"]
ω_2 = circle(V, 4) [color=teal, label="ω_2"]
E = intersect(ω_1, ω_2, orient(+))
X = intersect(ω_1, ω_2, orient(-))
C = on(ω_1, 5)
D = on(ω_2, 333)
xc = segment(X, C) [color=blue]
xd = segment(X, D) [color=teal]
A = intersect(ω_2, parallel(E, xc), other(E))
B = intersect(ω_1, parallel(E, xd), other(E))
ea = segment(E, A) [color=blue]
eb = segment(E, B) [color=teal]
cd = line(C, D)
P = intersect(cd, ω_1, other(C))
Q = intersect(cd, ω_2, other(D)) [label_angle=190, label_dist=12]

claim concyclic(A, B, P, Q)
