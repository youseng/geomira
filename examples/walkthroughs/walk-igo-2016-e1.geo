@version 2
@writeup "## IGO 2016 Elementary P1\n\nAli wants to move from point $A$ to point $B$. He cannot walk inside the black areas but he is free to move in any direction inside the white areas (not only the grid lines but the whole plane). Help Ali to find the shortest path between $A$ and $B$. Only draw the path and write its length.\n"
@title "IGO 2016 Elementary P1 · Choose which corners to turn at"
@layer grid [visible=true, locked]
@layer givens [visible=true, locked]
@layer shading [visible=true, locked]
@layer high [visible=false]
@layer mixed [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer lower [visible=false]
@view start [layers=main,grid,shading,givens,-high,-mixed,-left,-right,-lower] [ask="Read the grid from the lower left, one unit per cell. If we walk backwards from B, where could a shortest path bend?"] [note="B=(1,3) and A=(12,7). Away from an obstacle, replacing any bend by a straight segment shortens the route. Following a boundary is allowed. Test tight paths around corners, then compare with bounds that cover every path."]
@view high [layers=main,grid,shading,givens,high,-mixed,-left,-right,-lower] [ask="Try going above the rightmost bar. How far must you travel just to get from B to its left edge at height at least 11?"] [note="Reaching x=8 at height at least 11 costs at least √(7²+8²)=√113. Crossing to x=9 costs at least 1. From there at height at least 11 it costs at least 5 more to reach A, a total over 16. For each strip choose the first arrival at its right edge and the last visit to its left edge before that. Between them the path must stay entirely above or entirely below the bar, even if it doubles back elsewhere."]
@view between [layers=main,grid,shading,givens,-high,mixed,-left,-right,-lower] [ask="If we go over the middle bar but under the right one, what lengths are forced by crossings at x=5, 8 and 9?"] [note="At x=5 the crossing height is at least 7. At x=8 and x=9 it is at most 4. The successive lower bounds are 4√2, 3√2, 1 and 3√2, totalling 1+10√2. Now look for a shorter way below both these bars."]
@view first [layers=main,grid,shading,givens,-high,-mixed,left,-right,-lower] [ask="To pass below the middle bar, try crossing the top edge of the little bar. Why can going under the little bar never help?"] [note="Reaching x=4 at height at most 1 by way of x=2 at height at least 3 costs at least 1+2√2. Going below the little bar already costs at least 2 down to x=1 at height at most 1 and then at least 3 across. The middle bar adds at least 1 to reach x=5. The orange path realises 2+2√2 up to (5,1)."]
@view turn [layers=main,grid,shading,givens,-high,-mixed,left,right,-lower] [ask="From (5,1), would a straight segment to A clear the last bar? Which corner can you graze instead?"] [note="The straight segment has height 1+24/7>4 at x=9. Go via (9,4). The first displacement is (4,3) and the last is (3,3), costing 5+3√2. This route lies outside all three interiors."]
@view compare [layers=main,grid,shading,givens,-high,-mixed,-left,right,lower] [ask="Call (5,1) U and (9,4) V. Why can crossing below V at J never beat the route via V?"] [note="Write U=(5,1), V=(9,4), and J=(9,y) with y≤4. If y≤1 the last two parts cost at least 4+√45>5+3√2. Otherwise starting at x=5 at height ≤1 costs at least UJ to reach J. Segment JA meets ray UV at T on or beyond V, since J lies on or below UV and A is above it. Thus UJ+JA≥UT+TA=UV+VT+TA≥UV+VA."]
@view answer [layers=main,grid,shading,givens,-high,-mixed,left,right,-lower] [ask="Now follow the route from A to B. What single exact length belongs beside the drawing?"] [note="Draw A→(9,4)→(5,1)→(4,1)→(2,3)→B. Add 3√2+5+1+2√2+1=7+5√2. This is less than both 1+10√2 and 16. The drawing and length alone suffice for the requested answer."]
# A shortest path around three barriers

# Each square has side one. The grid, barrier corners, A and B stay fixed.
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

r_purple_1 = segment(B, S_2) [width=4, color=purple, z=6, layers=high]
r_purple_2 = segment(S_2, S_3) [width=4, color=purple, z=6, layers=high]
r_purple_3 = segment(S_3, R_3) [width=4, color=purple, z=6, layers=high]
r_purple_4 = segment(R_3, A) [width=4, color=purple, z=6, layers=high]

r_teal_1 = segment(B, S_2) [width=4, color=teal, z=6, layers=mixed]
r_teal_2 = segment(S_2, R_2) [width=4, color=teal, z=6, layers=mixed]
r_teal_3 = segment(R_2, P_3) [width=4, color=teal, z=6, layers=mixed]
r_teal_4 = segment(P_3, Q_3) [width=4, color=teal, z=6, layers=mixed]
r_teal_5 = segment(Q_3, A) [width=4, color=teal, z=6, layers=mixed]

r_orange_1 = segment(B, R_1) [width=4, color=orange, z=6, layers=left]
r_orange_2 = segment(R_1, P_2) [width=4, color=orange, z=6, layers=left]
r_orange_3 = segment(P_2, Q_2) [width=4, color=orange, z=6, layers=left]

r_blue_1 = segment(Q_2, Q_3) [width=4, color=blue, z=6, layers=right]
r_blue_2 = segment(Q_3, A) [width=4, color=blue, z=6, layers=right]

J = translate(Q_3, (0, 2), (0, 0)) [label_angle=300, label_dist=13, layers=lower]
T = intersect(line(Q_2, Q_3), line(J, A)) [label_angle=127, label_dist=12, layers=lower]
uj = segment(Q_2, J) [color=purple, dash=dashed, width=2, layers=lower]
ja = segment(J, A) [color=purple, dash=dashed, width=2, layers=lower]
vt = segment(Q_3, T) [color=blue, dash=dashed, width=2, layers=lower]
