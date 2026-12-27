@version 2
@writeup "## USA TSTST 2018 P9\n\nShow that there is an absolute constant $c<1$ with the following property: whenever $\\mathcal{P}$ is a polygon with area 1 in the plane, one can translate it by a distance of $\\frac{1}{100}$ in some direction to obtain a polygon $\\mathcal{Q}$, for which the intersection of the interiors of $\\mathcal{P}$ and $\\mathcal{Q}$ has total area at most $c$.\n"
@title "USA TSTST 2018 P9"
# Nonconvex polygon
# Use the shape layer to edit the simple polygon. Turn the translation with θ and zoom in to compare every component of the overlap.
# Source: https://web.evanchen.cc/exams/TSTST-2018.pdf

@layer shape [visible=false]
@layer vertices [visible=false]
U_1 = (0, 0) [color=gray, layers=shape]
U_2 = (2, 0) [color=gray, layers=shape]
U_3 = (2, 1) [color=gray, layers=shape]
U_4 = (1.5, 1) [color=gray, layers=shape]
U_5 = (1.5, 0.004) [color=gray, layers=shape]
U_6 = (0.5, 0.004) [color=gray, layers=shape]
U_7 = (0.5, 1) [color=gray, layers=shape]
U_8 = (0, 1) [color=gray, layers=shape]
k = 1/sqrt(area(U_1, U_2, U_3, U_4, U_5, U_6, U_7, U_8))
A = homothety(U_1, U_1, k) [label="", layers=vertices]
B = homothety(U_2, U_1, k) [label="", layers=vertices]
C = homothety(U_3, U_1, k) [label="", layers=vertices]
D = homothety(U_4, U_1, k) [label="", layers=vertices]
E = homothety(U_5, U_1, k) [label="", layers=vertices]
F = homothety(U_6, U_1, k) [label="", layers=vertices]
G = homothety(U_7, U_1, k) [label="", layers=vertices]
H = homothety(U_8, U_1, k) [label="", layers=vertices]
p = polygon(A, B, C, D, E, F, G, H) [color=blue, width=2]
θ = param(0, 360, 90)
A' = rotate(divide(A, B, 1/(100*dist(A, B))), A, θ) [label="", layers=vertices]
B' = translate(B, A, A') [label="", layers=vertices]
C' = translate(C, A, A') [label="", layers=vertices]
D' = translate(D, A, A') [label="", layers=vertices]
E' = translate(E, A, A') [label="", layers=vertices]
F' = translate(F, A, A') [label="", layers=vertices]
G' = translate(G, A, A') [label="", layers=vertices]
H' = translate(H, A, A') [label="", layers=vertices]
q = polygon(A', B', C', D', E', F', G', H') [color=purple, width=2]
