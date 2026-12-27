@version 2
@writeup "## IMO 1973 P1\n\nPoint $O$ lies on line $g$; $\\overrightarrow{OP_1},\\overrightarrow{OP_2},\\ldots,\\overrightarrow{OP_n}$ are unit vectors such that points $P_1,P_2,\\ldots,P_n$ all lie in a plane containing $g$ and on one side of $g$. Prove that if $n$ is odd,\n\n$$\\left|\\overrightarrow{OP_1}+\\overrightarrow{OP_2}+\\cdots+\\overrightarrow{OP_n}\\right|\\ge 1.$$\n\nHere $\\left|\\overrightarrow{OM}\\right|$ denotes the length of vector $\\overrightarrow{OM}$.\n"
@title "IMO 1973 P1"
# An odd number of unit vectors in one half-plane
# Keep the five tips in the open semicircle. Inspect the magnitude of the sum in Objects.
# This representative has five unit vectors.

O = (0, 0) [label_angle=270, label_dist=13]
T = translate(O, (0, 0), (1, 0)) [hidden]
g = line(O, T) [color=gray]
l = text(T, "g") [label_angle=290, label_dist=10]
k = arc(T, rotate(T, O, 90), reflect(T, O)) [hidden]
P_1 = on(k, 160) [label_angle=160, label_dist=16, color=blue, width=1.5]
v_1 = segment(O, P_1) [color=blue, width=1.8]
H_1 = divide(P_1, O, 1/18) [hidden]
h_1 = polygon(P_1, rotate(H_1, P_1, 21), rotate(H_1, P_1, -21)) [color=blue]
P_2 = on(k, 124) [label_angle=124, label_dist=16, color=blue, width=1.5]
v_2 = segment(O, P_2) [color=blue, width=1.8]
H_2 = divide(P_2, O, 1/18) [hidden]
h_2 = polygon(P_2, rotate(H_2, P_2, 21), rotate(H_2, P_2, -21)) [color=blue]
P_3 = on(k, 85) [label_angle=85, label_dist=16, color=blue, width=1.5]
v_3 = segment(O, P_3) [color=blue, width=1.8]
H_3 = divide(P_3, O, 1/18) [hidden]
h_3 = polygon(P_3, rotate(H_3, P_3, 21), rotate(H_3, P_3, -21)) [color=blue]
P_4 = on(k, 47) [label_angle=47, label_dist=16, color=blue, width=1.5]
v_4 = segment(O, P_4) [color=blue, width=1.8]
H_4 = divide(P_4, O, 1/18) [hidden]
h_4 = polygon(P_4, rotate(H_4, P_4, 21), rotate(H_4, P_4, -21)) [color=blue]
P_5 = on(k, 16) [label_angle=16, label_dist=16, color=blue, width=1.5]
v_5 = segment(O, P_5) [color=blue, width=1.8]
H_5 = divide(P_5, O, 1/18) [hidden]
h_5 = polygon(P_5, rotate(H_5, P_5, 21), rotate(H_5, P_5, -21)) [color=blue]

S_2 = translate(P_1, O, P_2) [hidden]
S_3 = translate(S_2, O, P_3) [hidden]
S_4 = translate(S_3, O, P_4) [hidden]
S_5 = translate(S_4, O, P_5) [hidden]
magnitude = dist(O, S_5)
