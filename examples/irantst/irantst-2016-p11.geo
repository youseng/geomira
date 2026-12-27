@version 2
@writeup "## Iran TST 2016 P11\n\nLet $P$ and $P'$ be two unequal regular $n$-gons and $A$ and $A'$ two points inside $P$ and $P'$, respectively. Suppose $\\{d_1,d_2,\\ldots,d_n\\}$ are the distances from $A$ to the vertices of $P$ and $\\{d'_1,d'_2,\\ldots,d'_n\\}$ are the distances from $A'$ to the vertices of $P'$. Is it possible for $\\{d'_1,d'_2,\\ldots,d'_n\\}$ to be a permutation of $\\{d_1,d_2,\\ldots,d_n\\}$?\n"
@title "Iran TST 2016 P11"
# Distances to the vertices of two regular polygons
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# This drawing uses pentagons. Keep both points interior and the polygon sizes unequal, then compare each list of distances in any order.

# Test 2, day 2, problem 5.

# 2016 Team Selection Test, p. 15, problem 7.

# The diagram shows n = 5. Drag A and A' inside the two pentagons.
O = (-4, 0) [label="", color=gray]
P_1 = (-4, 3.25) [label=""]
A = (-4.875, 0.375)
O' = (3.125, 0) [label="", color=gray]
P_1' = (3.625, 2.5) [label=""]
A' = (3.75, -0.625)
P_2 = rotate(P_1, O, 72) [label=""]
P_3 = rotate(P_1, O, 144) [label=""]
P_4 = rotate(P_1, O, 216) [label=""]
P_5 = rotate(P_1, O, 288) [label=""]
poly = polygon(P_1, P_2, P_3, P_4, P_5) [color=blue]
d_1 = segment(A, P_1) [color=blue, dash=dashed]
d_2 = segment(A, P_2) [color=blue, dash=dashed]
d_3 = segment(A, P_3) [color=blue, dash=dashed]
d_4 = segment(A, P_4) [color=blue, dash=dashed]
d_5 = segment(A, P_5) [color=blue, dash=dashed]
P_2' = rotate(P_1', O', 72) [label=""]
P_3' = rotate(P_1', O', 144) [label=""]
P_4' = rotate(P_1', O', 216) [label=""]
P_5' = rotate(P_1', O', 288) [label=""]
poly' = polygon(P_1', P_2', P_3', P_4', P_5') [color=teal]
d_1' = segment(A', P_1') [color=teal, dash=dashed]
d_2' = segment(A', P_2') [color=teal, dash=dashed]
d_3' = segment(A', P_3') [color=teal, dash=dashed]
d_4' = segment(A', P_4') [color=teal, dash=dashed]
d_5' = segment(A', P_5') [color=teal, dash=dashed]
