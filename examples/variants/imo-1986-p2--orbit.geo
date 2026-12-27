@version 2
@writeup "## IMO 1986 P2\n\nA triangle $A_1A_2A_3$ and a point $P_0$ are given in the plane. We define $A_s=A_{s-3}$ for all $s\\geq 4$. We construct a set of points $P_1,P_2,P_3,\\ldots$, such that $P_{k+1}$ is the image of $P_k$ under a rotation with center $A_{k+1}$ through angle $120^\\circ$ clockwise (for $k=0,1,2,\\ldots$). Prove that if $P_{1986}=P_0$, then the triangle $A_1A_2A_3$ is equilateral.\n"
@title "IMO 1986 P2"
# Independent third vertex
# Drag the vertices and P₀. Check the numerical return gap in Objects before comparing the three sides.

A_1 = (-3, 0)
A_2 = (3, 0)
P_0 = (-1.8, 4)
P_1 = rotate(P_0, A_1, -120)
P_2 = rotate(P_1, A_2, -120)
# The decimal opening is an approximate solution. All three vertices can move.
A_3 = (0, 5.196152422706632)
P_3 = rotate(P_2, A_3, -120) [hidden]
abc = polygon(A_1, A_2, A_3)
a = arc(P_0, rotate(P_0, A_1, -60), P_1) [color=blue]
b = arc(P_1, rotate(P_1, A_2, -60), P_2) [color=teal]
c = arc(P_2, rotate(P_2, A_3, -60), P_3) [color=purple]
u_1 = segment(A_1, P_0) [color=blue, dash=dashed]
v_1 = segment(A_1, P_1) [color=blue, dash=dashed]
u_2 = segment(A_2, P_1) [color=teal, dash=dashed]
v_2 = segment(A_2, P_2) [color=teal, dash=dashed]
u_3 = segment(A_3, P_2) [color=purple, dash=dashed]
v_3 = segment(A_3, P_3) [color=purple, dash=dashed]
# Each three-turn block translates by the vector P_0 P_3.
# A rotation fixing its input has no arc or radius segments to display.
P_1986 = divide(P_0, P_3, 662) [hidden]

returnGap = dist(P_1986, P_0)
sideDifference = dist(A_1, A_2) - dist(A_2, A_3)
otherDifference = dist(A_2, A_3) - dist(A_3, A_1)
