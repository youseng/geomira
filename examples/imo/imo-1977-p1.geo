@version 2
@writeup "## IMO 1977 P1\n\nEquilateral triangles $ABK,BCL,CDM,DAN$ are constructed inside the square $ABCD$. Prove that the midpoints of the four segments $KL,LM,MN,NK$ and the midpoints of the eight segments $AK,BK,BL,CL,CM,DM,DN,AN$ are the twelve vertices of a regular dodecagon.\n"
@title "IMO 1977 P1"
# Twelve midpoints from four equilateral triangles inside a square

A = (-4, -4)
B = (4, -4)
C = rotate(A, B, -90)
D = translate(A, B, C)
p = polygon(A, B, C, D)
K = rotate(B, A, 60) [label_angle=90]
L = rotate(C, B, 60) [label_angle=180]
M = rotate(D, C, 60) [label_angle=270]
N = rotate(A, D, 60) [label_angle=0]
s_1 = segment(A, K) [color=gray]
s_2 = segment(B, K) [color=gray]
s_3 = segment(B, L) [color=gray]
s_4 = segment(C, L) [color=gray]
s_5 = segment(C, M) [color=gray]
s_6 = segment(D, M) [color=gray]
s_7 = segment(D, N) [color=gray]
s_8 = segment(A, N) [color=gray]
q = polygon(K, L, M, N) [color=teal, dash=dashed]
P_1 = midpoint(C, M) [label="", color=purple, width=3]
P_2 = midpoint(N, K) [label="", color=purple, width=3]
P_3 = midpoint(C, L) [label="", color=purple, width=3]
P_4 = midpoint(D, N) [label="", color=purple, width=3]
P_5 = midpoint(K, L) [label="", color=purple, width=3]
P_6 = midpoint(D, M) [label="", color=purple, width=3]
P_7 = midpoint(A, K) [label="", color=purple, width=3]
P_8 = midpoint(L, M) [label="", color=purple, width=3]
P_9 = midpoint(A, N) [label="", color=purple, width=3]
P_10 = midpoint(B, L) [label="", color=purple, width=3]
P_11 = midpoint(M, N) [label="", color=purple, width=3]
P_12 = midpoint(B, K) [label="", color=purple, width=3]
d = polygon(P_1, P_2, P_3, P_4, P_5, P_6, P_7, P_8, P_9, P_10, P_11, P_12) [color=purple, width=2]
O = circumcenter(P_1, P_2, P_3) [hidden]

claim P_2 = rotate(P_1, O, 30)
claim P_3 = rotate(P_2, O, 30)
claim P_4 = rotate(P_3, O, 30)
claim P_5 = rotate(P_4, O, 30)
claim P_6 = rotate(P_5, O, 30)
claim P_7 = rotate(P_6, O, 30)
claim P_8 = rotate(P_7, O, 30)
claim P_9 = rotate(P_8, O, 30)
claim P_10 = rotate(P_9, O, 30)
claim P_11 = rotate(P_10, O, 30)
claim P_12 = rotate(P_11, O, 30)
