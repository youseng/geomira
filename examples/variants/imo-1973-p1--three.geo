@version 2
@writeup "## IMO 1973 P1\n\nPoint $O$ lies on line $g$; $\\overrightarrow{OP_1},\\overrightarrow{OP_2},\\ldots,\\overrightarrow{OP_n}$ are unit vectors such that points $P_1,P_2,\\ldots,P_n$ all lie in a plane containing $g$ and on one side of $g$. Prove that if $n$ is odd,\n\n$$\\left|\\overrightarrow{OP_1}+\\overrightarrow{OP_2}+\\cdots+\\overrightarrow{OP_n}\\right|\\ge 1.$$\n\nHere $\\left|\\overrightarrow{OM}\\right|$ denotes the length of vector $\\overrightarrow{OM}$.\n"
@title "IMO 1973 P1"
# Three unit vectors
# Drag the three tips in the open semicircle. The purple segment joins O to their vector sum.

O = (0, 0) [label_angle=270, label_dist=13]
T = translate(O, (0, 0), (1, 0)) [hidden]
g = line(O, T) [color=gray]
l = text(T, "g") [label_angle=290, label_dist=10]
k = arc(T, rotate(T, O, 90), reflect(T, O)) [hidden]
P_1 = on(k, 160) [label_angle=160, label_dist=16, color=blue, width=1.5]
v_1 = segment(O, P_1) [color=blue, width=1.8]
H_1 = divide(P_1, O, 1/18) [hidden]
h_1 = polygon(P_1, rotate(H_1, P_1, 21), rotate(H_1, P_1, -21)) [color=blue]
P_2 = on(k, 28) [label_angle=28, label_dist=16, color=blue, width=1.5]
v_2 = segment(O, P_2) [color=blue, width=1.8]
H_2 = divide(P_2, O, 1/18) [hidden]
h_2 = polygon(P_2, rotate(H_2, P_2, 21), rotate(H_2, P_2, -21)) [color=blue]
P_3 = on(k, 85) [label_angle=85, label_dist=16, color=blue, width=1.5]
v_3 = segment(O, P_3) [color=blue, width=1.8]
H_3 = divide(P_3, O, 1/18) [hidden]
h_3 = polygon(P_3, rotate(H_3, P_3, 21), rotate(H_3, P_3, -21)) [color=blue]

S_2 = translate(P_1, O, P_2) [hidden]
S_3 = translate(S_2, O, P_3) [color=purple, label="S"]
sumVector = segment(O, S_3) [color=purple, width=2]
magnitude = dist(O, S_3)
