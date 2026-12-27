@version 2
@writeup "## USA TSTST 2018 P9\n\nShow that there is an absolute constant $c<1$ with the following property: whenever $\\mathcal{P}$ is a polygon with area 1 in the plane, one can translate it by a distance of $\\frac{1}{100}$ in some direction to obtain a polygon $\\mathcal{Q}$, for which the intersection of the interiors of $\\mathcal{P}$ and $\\mathcal{Q}$ has total area at most $c$.\n"
@title "USA TSTST 2018 P9"
# Translating a unit-area polygon
# Source: https://web.evanchen.cc/exams/TSTST-2018.pdf

# The six vertices may also form a simple nonconvex polygon. Show shape to move them, keeping the boundary simple.

# Show the shape layer to move the original vertices.
@layer shape [visible=false]
G = (0, 0) [layers=shape]
H = (1, 0) [layers=shape]
I = (1.37, 0.49) [layers=shape]
J = (1.13, 0.9) [layers=shape]
K = (0.53, 1.04) [layers=shape]
L = (-0.09, 0.74) [layers=shape]
k = 1/sqrt(area(G, H, I, J, K, L))
A = homothety(G, G, k) [hidden]
B = homothety(H, G, k) [hidden]
C = homothety(I, G, k) [hidden]
D = homothety(J, G, k) [hidden]
E = homothety(K, G, k) [hidden]
F = homothety(L, G, k) [hidden]
p = polygon(A, B, C, D, E, F) [color=blue, width=2]
θ = param(0, 360, 53)
A' = rotate(divide(A, B, 1/(100*dist(A,B))), A, θ) [hidden]
B' = translate(B, A, A') [hidden]
C' = translate(C, A, A') [hidden]
D' = translate(D, A, A') [hidden]
E' = translate(E, A, A') [hidden]
F' = translate(F, A, A') [hidden]
q = polygon(A', B', C', D', E', F') [color=purple, width=2]
name_1 = text(midpoint(A, B), "P") [color=blue, label_angle=270, label_dist=18]
name_2 = text(midpoint(D', E'), "Q") [color=purple, label_angle=80, label_dist=18]
