@version 2
@writeup "## USA TSTST 2018 P9\n\nShow that there is an absolute constant $c<1$ with the following property: whenever $\\mathcal{P}$ is a polygon with area 1 in the plane, one can translate it by a distance of $\\frac{1}{100}$ in some direction to obtain a polygon $\\mathcal{Q}$, for which the intersection of the interiors of $\\mathcal{P}$ and $\\mathcal{Q}$ has total area at most $c$.\n"
@title "USA TSTST 2018 P9"
# Nonconvex polygon
# Use θ to turn the translation through all directions and compare every component of the overlap.
# Source: https://web.evanchen.cc/exams/TSTST-2018.pdf

@layer shape [visible=false]
U_1 = (0, 0) [color=gray, layers=shape]
U_2 = (2, 0) [color=gray, layers=shape]
U_3 = (2, 1) [color=gray, layers=shape]
U_4 = (1.5, 1) [color=gray, layers=shape]
U_5 = (1.5, 0.004) [color=gray, layers=shape]
U_6 = (0.5, 0.004) [color=gray, layers=shape]
U_7 = (0.5, 1) [color=gray, layers=shape]
U_8 = (0, 1) [color=gray, layers=shape]
k = 1/sqrt(area(U_1, U_2, U_3, U_4, U_5, U_6, U_7, U_8))
A = homothety(U_1, U_1, k) [label=""]
B = homothety(U_2, U_1, k) [label=""]
C = homothety(U_3, U_1, k) [label=""]
D = homothety(U_4, U_1, k) [label=""]
E = homothety(U_5, U_1, k) [label=""]
F = homothety(U_6, U_1, k) [label=""]
G = homothety(U_7, U_1, k) [label=""]
H = homothety(U_8, U_1, k) [label=""]
p = polygon(A, B, C, D, E, F, G, H) [color=blue, width=2]
θ = param(0, 360, 90)
A' = rotate(divide(A, B, 1/(100*dist(A, B))), A, θ) [label=""]
B' = translate(B, A, A') [label=""]
C' = translate(C, A, A') [label=""]
D' = translate(D, A, A') [label=""]
E' = translate(E, A, A') [label=""]
F' = translate(F, A, A') [label=""]
G' = translate(G, A, A') [label=""]
H' = translate(H, A, A') [label=""]
q = polygon(A', B', C', D', E', F', G', H') [color=purple, width=2]
