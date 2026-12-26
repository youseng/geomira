@version 2
@writeup "## China TST 2022 P13\n\nIn the plane, circle $\\Gamma_2$ lies inside circle $\\Gamma_1$. Prove that there exists a point $P$ in the plane satisfying the following condition.\n\nIf $\\ell$ is a line not passing through $P$, and $\\ell$ intersects $\\Gamma_1$ at two distinct points $A,B$ and $\\Gamma_2$ at two distinct points $C,D$ (where $A,C,D,B$ lie on $\\ell$ in this order), then $\\angle APC=\\angle DPB$.\n"
@title "China TST 2022 P13"
# A variable secant of two nested circles
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=84
# Test 3, Day 1, Problem 1. English translation from Chinese.

O_1 = (-1, 0) [hidden]
O_2 = (0.65, 0.66) [hidden]
Γ_1 = circle(O_1, 5) [color=blue, label="Γ_1", label_angle=47, label_dist=19]
Γ_2 = circle(O_2, 2.19) [color=teal]
C = on(Γ_2, 197)
D = on(Γ_2, 343)
g = line(C, D)
A = intersect(Γ_1, g, along(-))
B = intersect(Γ_1, g, other(A))
name = text(midpoint(A, C), "ℓ") [label_angle=90, label_dist=14]
name_2 = text(rotate(D, O_2, 142), "Γ_2") [color=teal, label_angle=125, label_dist=18]
