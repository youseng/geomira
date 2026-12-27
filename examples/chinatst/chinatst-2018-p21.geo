@version 2
@writeup "## China TST 2018 P21\n\nIn isosceles $\\triangle ABC$, $AB=AC$, points $D,E,F$ lie on segments $BC,AC,AB$ such that $DE\\parallel AB$, $DF\\parallel AC$. The circumcircle of $\\triangle ABC$ $\\omega_1$ and the circumcircle of $\\triangle AEF$ $\\omega_2$ intersect at $A,G$. Let $DE$ meet $\\omega_2$ at $K\\neq E$. Points $L,M$ lie on $\\omega_1,\\omega_2$ respectively such that $LG\\perp KG, MG\\perp CG$. Let $P,Q$ be the circumcenters of $\\triangle DGL$ and $\\triangle DGM$ respectively. Prove that $A,G,P,Q$ are concyclic.\n"
@title "China TST 2018 P21"
# Two circles in an isosceles triangle and two circumcenters
# Source: https://artofproblemsolving.com/community/c6h1615910p10101783
# Test 4, Day 1, Problem 3.

# Keep A off BC and all the second cuts distinct. A right isosceles triangle can give P equal to Q.

@layer chords
B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 61/80) [label_angle=65]
abc = polygon(A, B, C)
D = on(segment(B, C), 11/50)
E = intersect(line(A, C), parallel(D, line(A, B)))
F = translate(A, E, D) [label_angle=205, label_dist=17]
de = segment(D, E)
df = segment(D, F)
ω_1 = circumcircle(A, B, C) [color=blue, label="ω_1"]
ω_2 = circumcircle(A, E, F) [color=teal, label="ω_2", label_angle=50, label_dist=17]
G = intersect(ω_1, ω_2, other(A)) [label_angle=225]
K = intersect(ω_2, line(D, E), other(E)) [color=teal]
L = intersect(ω_1, perp(G, line(K, G)), other(G)) [color=blue, label_angle=90]
M = intersect(ω_2, perp(G, line(C, G)), other(G)) [color=teal]
lg = segment(L, G) [color=blue]
mg = segment(M, G) [color=teal]
kg = segment(K, G)
cg = segment(C, G)
dg = segment(D, G) [color=gray, dash=dashed, layers=chords]
dl = segment(D, L) [color=blue, dash=dashed, layers=chords]
dm = segment(D, M) [color=teal, dash=dashed, layers=chords]
P = circumcenter(D, G, L) [color=purple, label_angle=270]
Q = circumcenter(D, G, M) [color=purple, label_angle=145]

claim AGPQ cyclic
