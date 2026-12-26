@version 2
@writeup "## IMO 1965 P5\n\nConsider $\\triangle OAB$ with acute angle $AOB$. Through a point $M\\ne O$ perpendiculars are drawn to $OA$ and $OB$, the feet of which are $P$ and $Q$ respectively. The point of intersection of the altitudes of $\\triangle OPQ$ is $H$. What is the locus of $H$ if $M$ is permitted to range over\n\n(a) the side $AB$,\n\n(b) the interior of $\\triangle OAB$?\n"
@title "IMO 1965 P5"
# The orthocenter of a triangle formed by two projections

# Slide M on AB when λ is 1. Decrease λ to move its path into the interior.
O = (-4, -3.5)
A = (5, -3.5)
B = (-1, 4.1)
p = polygon(O, A, B)
λ = param(0.01, 1, 1)
M = on(segment(homothety(A, O, λ), homothety(B, O, λ)), 11/20) [color=teal]
P = foot(M, O, A)
Q = foot(M, O, B)
q = polygon(O, P, Q) [color=blue]
mp = segment(M, P) [color=teal]
mq = segment(M, Q) [color=teal]
r_1 = mark_right(M, P, A) [color=teal]
r_2 = mark_right(M, Q, B) [color=teal]
h_1 = segment(P, foot(P, O, Q)) [color=gray, dash=dashed]
h_2 = segment(Q, foot(Q, O, P)) [color=gray, dash=dashed]
h_3 = segment(O, foot(O, P, Q)) [color=gray, dash=dashed]
H = orthocenter(O, P, Q) [color=purple, width=3.5]
