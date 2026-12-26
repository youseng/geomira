@version 2
@writeup "## IGO 2015 Intermediate P1\n\nIn the figure below, the points $P, A, B$ lie on a circle. The point $Q$ lies inside the circle such that $\\angle PAQ = 90^\\circ$ and $PQ = BQ$. Prove that the value of $\\angle AQB - \\angle PQA$ is equal to the arc $AB$.\n"
@title "IGO 2015 Intermediate P1"
# A right angle and two equal segments inside a circle

O = (0, 0) [hidden]
ω = circle(O, 5) [color=blue]
P = on(ω, 206)
A = on(ω, 162)
B = on(ω, 71)
Q = intersect(perp(A, line(P, A)), perp_bisector(P, B))
s_1 = segment(P, A)
s_2 = segment(A, Q)
s_3 = segment(P, Q) [color=teal]
s_4 = segment(B, Q) [color=teal]
r = mark_right(P, A, Q)
t = mark_segment(P, Q)
u = mark_segment(B, Q)
