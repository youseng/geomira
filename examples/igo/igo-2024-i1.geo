@version 2
@writeup "## IGO 2024 Intermediate P1\n\nIn the figure below points $A,B$ are the centers of the circles $\\omega_1, \\omega_2$. Starting from the line $BC$ points $E,F,G,H,I$ are obtained respectively. Find the angle $\\angle IBE$.\n"
@title "IGO 2024 Intermediate P1"
# A chain of secants through two congruent circles

A = (-2, 0)
B = (2, 0)
ω_1 = circle(A, B) [color=teal, label="ω_1"]
ω_2 = circle(B, A) [color=blue, label="ω_2"]
C = rotate(B, A, -60)
D = intersect(ω_1, ω_2, other(C))
E = intersect(line(B, C), ω_2, other(C))
F = intersect(line(E, A), ω_1, far_from(E))
G = intersect(line(F, C), ω_2, other(C))
H = intersect(line(G, A), ω_1, far_from(G))
I = intersect(line(H, D), ω_2, other(D))
ab = segment(A, B) [color=gray, dash=dashed]
ce = segment(C, E)
ef = segment(E, F)
fg = segment(F, G)
gh = segment(G, H)
hi = segment(H, I)
ib = segment(I, B) [color=purple]
b = mark_angle(I, B, E) [color=purple]
