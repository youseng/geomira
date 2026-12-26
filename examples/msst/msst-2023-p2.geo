@version 2
@writeup "## Malaysian Squad Selection Test 2023 P2\n\nLet $ABC$ be a triangle with orthocenter $H$. Let $\\ell_b, \\ell_c$ be the reflection of lines $AB$ and $AC$ about $AH$ respectively. Suppose $\\ell_b$ intersect $CH$ at $P$, and $\\ell_c$ intersect $BH$ at $Q$. Prove that $AH, PQ, BC$ are concurrent.\n"
@title "Malaysian Squad Selection Test 2023 P2"
# Two reflections in an altitude
# Source: https://artofproblemsolving.com/community/c6h3145959p28561392

# Day 1, August 26, 2023.

A = (-0.75, 5.875)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
ah = line(A, H) [color=gray, dash=dashed]
l_b = reflect(line(A, B), ah) [label="ℓ_b", color=blue, label_angle=70, label_dist=15]
l_c = reflect(line(A, C), ah) [label="ℓ_c", color=teal, label_angle=115, label_dist=7]
P = intersect(l_b, line(C, H))
Q = intersect(l_c, line(B, H))
ch = segment(C, H) [color=blue]
bh = segment(B, H) [color=teal]
bq = segment(B, Q) [color=teal]
pq = line(P, Q) [color=purple]

claim concurrent(ah, pq, line(B, C))
