@version 2
@writeup "## IGO 2018 Elementary P4\n\nThere are two circles with centers $O_1,O_2$ lie inside of circle $\\omega$ and are tangent to it. Chord $AB$ of $\\omega$ is tangent to these two circles such that they lie on opposite sides of this chord. Prove that $\\angle O_1AO_2 + \\angle O_1BO_2 > 90^\\circ$.\n"
@title "IGO 2018 Elementary P4"
# Two inscribed circles tangent to opposite sides of a chord

O = (0, 0) [hidden]
r = param(3, 7, 5)
ω = circle(O, r) [label="ω", color=blue]
A = on(ω, 189)
B = on(ω, 351)
s = segment(A, B)
P = on(s, 19/50) [label=""]
Q = on(s, 3/5) [label=""]

# Lay off the outer radius from each contact along the corresponding normal.
g = perp(O, s) [hidden]
U = intersect(g, ω, along(+)) [hidden]
V = intersect(g, ω, along(-)) [hidden]
O_1 = intersect(perp(P, s), perp_bisector(O, translate(P, O, U)))
O_2 = intersect(perp(Q, s), perp_bisector(O, translate(Q, O, V)))
u = circle(O_1, P) [color=teal]
v = circle(O_2, Q) [color=purple]
s_1 = segment(A, O_1) [color=teal]
s_2 = segment(B, O_1) [color=teal]
s_3 = segment(A, O_2) [color=purple]
s_4 = segment(B, O_2) [color=purple]
