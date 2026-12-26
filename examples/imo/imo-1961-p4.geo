@version 2
@writeup "## IMO 1961 P4\n\nConsider triangle $P_1P_2P_3$ and a point $P$ within the triangle. Lines $P_1P$, $P_2P$, $P_3P$ intersect the opposite sides in points $Q_1$, $Q_2$, $Q_3$ respectively. Prove that, of the numbers\n\n$$\\frac{P_1P}{PQ_1},\\quad\\frac{P_2P}{PQ_2},\\quad\\frac{P_3P}{PQ_3}$$\n\nat least one is $\\le 2$ and at least one is $\\ge 2$.\n"
@title "IMO 1961 P4"
# Three ratios on concurrent cevians

P_1 = (-1, 4)
P_2 = (-5, -2) [label_angle=215]
P_3 = (5, -2) [label_angle=330]
p = polygon(P_1, P_2, P_3)
P = (0.2, 0.4)
Q_1 = intersect(line(P_1, P), segment(P_2, P_3)) [color=blue]
Q_2 = intersect(line(P_2, P), segment(P_3, P_1)) [color=teal]
Q_3 = intersect(line(P_3, P), segment(P_1, P_2)) [color=purple]
s_1 = segment(P_1, Q_1) [color=blue]
s_2 = segment(P_2, Q_2) [color=teal]
s_3 = segment(P_3, Q_3) [color=purple]
