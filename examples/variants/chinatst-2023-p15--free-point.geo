@version 2
@writeup "## China TST 2023 P15\n\nFor a convex quadrilateral $ABCD$, call a point $P$ in its interior balanced if\n\n(1) $P$ lies on neither $AC$ nor $BD$,\n\n(2) letting $AP,BP,CP,DP$ meet the boundary of $ABCD$ again at $A',B',C',D'$, respectively, we have\n\n$$AP\\cdot PA'=BP\\cdot PB'=CP\\cdot PC'=DP\\cdot PD'.$$\n\nFind the maximum possible number of balanced points.\n"
@title "China TST 2023 P15"
# Free interior point
# Keep P inside the convex quadrilateral and off both diagonals, then compare all four products.
# Source: https://cdn.gaokzx.com/zixunzhan/202403/2c1e1679-a868-4b68-9cd1-6781b81e7bda.pdf#page=1

A = (-1.316388843911296, 3.5056959891113086)
B = (-3.64, -4)
C = (5.16, -4)
D = (1.316388843911296, 3.5056959891113086)
P = (0, 0) [color=purple]
p = polygon(A, B, C, D)
A' = otherwise(intersect(ray(A, P), segment(B, C)), intersect(ray(A, P), segment(C, D))) [color=blue]
aa = segment(A, A') [color=blue]
k_A = dist(A, P)*dist(P, A')
B' = otherwise(intersect(ray(B, P), segment(C, D)), intersect(ray(B, P), segment(D, A))) [color=teal]
bb = segment(B, B') [color=teal]
k_B = dist(B, P)*dist(P, B')
C' = otherwise(intersect(ray(C, P), segment(D, A)), intersect(ray(C, P), segment(A, B))) [color=teal]
cc = segment(C, C') [color=teal]
k_C = dist(C, P)*dist(P, C')
D' = otherwise(intersect(ray(D, P), segment(A, B)), intersect(ray(D, P), segment(B, C))) [color=blue]
dd = segment(D, D') [color=blue]
k_D = dist(D, P)*dist(P, D')
