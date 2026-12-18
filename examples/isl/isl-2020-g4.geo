@version 2
@writeup "## ISL 2020 G4\n\nIn the plane, there are $n\\ge6$ pairwise disjoint disks $D_1,D_2,\\ldots,D_n$ with radii $R_1\\ge R_2\\ge\\ldots\\ge R_n$. For every $i=1,2,\\ldots,n$, a point $P_i$ is chosen in disk $D_i$. Let $O$ be an arbitrary point in the plane.\n\nProve that $OP_1+OP_2+\\ldots+OP_n$ $\\ge R_6+R_7+\\ldots+R_n$. (A disk is assumed to contain its boundary.)\n"
@title "ISL 2020 G4"
# Points in disjoint disks

# An instance with seven disks. Boundaries are included.
O = (0, 0)
u_1 = circle((4, 0), 2) [color=teal, label="D_1"]
P_1 = (3, 0.5) [color=blue]
u_2 = circle((1.2, 3.6), 1.8) [color=teal, label="D_2"]
P_2 = (0.2, 3.8) [color=blue]
u_3 = circle((-2.8, 3), 1.5) [color=teal, label="D_3"]
P_3 = (-2.3, 2.3) [color=blue]
u_4 = circle((-4, 0), 1.4) [color=teal, label="D_4"]
P_4 = (-4.4, -0.6) [color=blue]
u_5 = circle((-2, -3), 1.2) [color=teal, label="D_5"]
P_5 = (-1.8, -2.4) [color=blue]
u_6 = circle((1, -3), 1) [color=teal, label="D_6"]
P_6 = (1.6, -3.6) [color=blue]
u_7 = circle((4, -3.4), 0.8) [color=teal, label="D_7"]
P_7 = (3.7, -3.1) [color=blue]
s_1 = segment(O, P_1) [color=gray]
s_2 = segment(O, P_2) [color=gray]
s_3 = segment(O, P_3) [color=gray]
s_4 = segment(O, P_4) [color=gray]
s_5 = segment(O, P_5) [color=gray]
s_6 = segment(O, P_6) [color=gray]
s_7 = segment(O, P_7) [color=gray]
