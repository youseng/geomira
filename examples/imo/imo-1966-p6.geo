@version 2
@writeup "## IMO 1966 P6\n\nIn the interior of sides $BC,CA,AB$ of triangle $ABC$, any points $K,L,M$, respectively, are selected. Prove that the area of at least one of the triangles $AML,BKM,CLK$ is less than or equal to one quarter of the area of triangle $ABC$.\n"
@title "IMO 1966 P6"
# Three corner triangles cut off by points on the sides

A = (-0.8, 4)
B = (-5, -2)
C = (5, -2)
K = on(segment(B, C), 11/20)
L = on(segment(C, A), 7/20)
M = on(segment(A, B), 9/20)
p = polygon(A, M, L) [color=blue]
q = polygon(B, K, M) [color=teal]
r = polygon(C, L, K) [color=purple]
