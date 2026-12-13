@version 2
@writeup "## IMO 2017 P3\n\nAn invisible rabbit and a hunter start together in the Euclidean plane, at $A_0=B_0$. In round $n$, these events occur in order.\n\n1. The rabbit secretly moves from $A_{n-1}$ to $A_n$, a distance of exactly $1$.\n2. A tracker gives the hunter a point $P_n$. All she knows from this report is that $P_nA_n\\le 1$.\n3. The hunter moves in view of the rabbit from $B_{n-1}$ to $B_n$, also a distance of exactly $1$.\n\nCan the hunter ensure that she is within distance $100$ of the rabbit after $10^9$ rounds, for every possible sequence of rabbit moves and tracker reports?\n"
@title "IMO 2017 P3"

# The first round, with the two starting positions together.
A_0 = (0, 0) [label="A₀ = B₀"]
B_0 = A_0 [hidden]
A_1 = on(circle(A_0, 1), 58) [color=blue]
B_1 = on(circle(B_0, 1), -13) [color=teal]
P_1 = on(segment(A_1, on(circle(A_1, 1), 23)), 3/5) [color=purple]
a = segment(A_0, A_1) [color=blue]
b = segment(B_0, B_1) [color=teal]
p = segment(A_1, P_1) [color=purple, dash=dashed]
g = circle(A_1, 1) [color=gray, dash=dashed]
