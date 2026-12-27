@version 2
@writeup "## IGO 2016 Elementary P1\n\nAli wants to move from point $A$ to point $B$. He cannot walk inside the black areas but he is free to move in any direction inside the white areas (not only the grid lines but the whole plane). Help Ali to find the shortest path between $A$ and $B$. Only draw the path and write its length.\n"
@title "IGO 2016 Elementary P1"
# A shortest path around three barriers

# Each square has side one. The grid, barrier corners, A and B stay fixed.
@layer grid [locked]
@layer shading [locked]
@layer givens [locked]
B = (1, 3) [label_angle=135, color=blue, z=5, layers=givens]
v_0 = segment((0, 0), (0, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_1 = segment((1, 0), (1, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_2 = segment((2, 0), (2, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_3 = segment((3, 0), (3, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_4 = segment((4, 0), (4, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_5 = segment((5, 0), (5, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_6 = segment((6, 0), (6, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_7 = segment((7, 0), (7, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_8 = segment((8, 0), (8, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_9 = segment((9, 0), (9, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_10 = segment((10, 0), (10, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_11 = segment((11, 0), (11, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_12 = segment((12, 0), (12, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
v_13 = segment((13, 0), (13, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_0 = segment((0, 0), (13, 0)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_1 = segment((0, 1), (13, 1)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_2 = segment((0, 2), (13, 2)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_3 = segment((0, 3), (13, 3)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_4 = segment((0, 4), (13, 4)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_5 = segment((0, 5), (13, 5)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_6 = segment((0, 6), (13, 6)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_7 = segment((0, 7), (13, 7)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_8 = segment((0, 8), (13, 8)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_9 = segment((0, 9), (13, 9)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_10 = segment((0, 10), (13, 10)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_11 = segment((0, 11), (13, 11)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]
h_12 = segment((0, 12), (13, 12)) [color=gray, width=0.8, opacity=0.65, dash=dashed, layers=grid]

P_1 = translate(B, (0, 2), (0, 0)) [label="", width=2]
Q_1 = translate(P_1, (0, 0), (1, 0)) [label="", width=2]
R_1 = translate(Q_1, (0, 0), (0, 2)) [label="", width=2]
wall_1 = polygon(P_1, Q_1, R_1, B) [color=black, width=2]
command shadingLines(P, Q, R, S)
  U = P
  V = S
  W = divide(P, Q, 1/12)
  Z = divide(S, R, 1/12)
  repeat 11
    U = translate(U, P, W)
    V = translate(V, S, Z)
    result h = segment(U, V)
  end
end
s_1_1, s_1_2, s_1_3, s_1_4, s_1_5, s_1_6, s_1_7, s_1_8, s_1_9, s_1_10, s_1_11 = shadingLines(P_1, Q_1, R_1, B) [color=black, width=3, layers=shading]

P_2 = (4, 1) [label="", width=2, layers=givens]
Q_2 = translate(P_2, (0, 0), (1, 0)) [label="", width=2]
R_2 = translate(Q_2, (0, 0), (0, 6)) [label="", width=2]
S_2 = translate(P_2, (0, 0), (0, 6)) [label="", width=2]
wall_2 = polygon(P_2, Q_2, R_2, S_2) [color=black, width=2]
s_2_1, s_2_2, s_2_3, s_2_4, s_2_5, s_2_6, s_2_7, s_2_8, s_2_9, s_2_10, s_2_11 = shadingLines(P_2, Q_2, R_2, S_2) [color=black, width=3, layers=shading]

P_3 = (8, 4) [label="", width=2, layers=givens]
Q_3 = translate(P_3, (0, 0), (1, 0)) [label="", width=2]
R_3 = translate(Q_3, (0, 0), (0, 7)) [label="", width=2]
S_3 = translate(P_3, (0, 0), (0, 7)) [label="", width=2]
wall_3 = polygon(P_3, Q_3, R_3, S_3) [color=black, width=2]
s_3_1, s_3_2, s_3_3, s_3_4, s_3_5, s_3_6, s_3_7, s_3_8, s_3_9, s_3_10, s_3_11 = shadingLines(P_3, Q_3, R_3, S_3) [color=black, width=3, layers=shading]

A = (12, 7) [label_angle=45, color=blue, layers=givens]
