@version 2
@writeup "## IGO 2021 Advanced P2\n\nTwo circles $\\Gamma_1$ and $\\Gamma_2$ meet at two distinct points $A$ and $B$. A line passing through $A$ meets $\\Gamma_1$ and $\\Gamma_2$ again at $C$ and $D$ respectively, such that $A$ lies between $C$ and $D$. The tangent at $A$ to $\\Gamma_2$ meets $\\Gamma_1$ again at $E$. Let $F$ be a point on $\\Gamma_2$ such that $F$ and $A$ lie on different sides of $BD$, and $2\\angle AFC=\\angle ABC$. Prove that the tangent at $F$ to $\\Gamma_2$, and lines $BD$ and $CE$ are concurrent.\n"
@title "IGO 2021 Advanced P2"
# Tangents at two points of the second circle
# Keep F opposite A across BD and check the doubled angle. The lesson also treats a parallel exception.

A = (0, 0)
B = (-1.2, 4) [label_angle=25, label_dist=12]
C = (-4, 0)
D = on(ray(A, reflect(C, A)), 13/10)
cd = segment(C, D)
ab = segment(A, B) [color=gray]
bc = segment(B, C) [color=gray]
Γ_1 = circumcircle(A, B, C) [color=blue, label="Γ_1"]
Γ_2 = circumcircle(A, B, D) [color=teal, label="Γ_2"]
E = intersect(tangent(A, Γ_2), Γ_1, other(A))
ae = segment(A, E) [color=teal]

U = arc_midpoint(A, B, C) [hidden]
F = intersect(Γ_2, circle(U, A), other(A))
af = segment(A, F) [color=gray]
cf = segment(C, F) [color=gray]
t = tangent(F, Γ_2)
bd = line(B, D)
ce = line(C, E)

claim concurrent(t, bd, ce)

claim ∠ABC = 2·∠AFC
