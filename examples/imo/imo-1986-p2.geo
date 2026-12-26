@version 2
@writeup "## IMO 1986 P2\n\nA triangle $A_1A_2A_3$ and a point $P_0$ are given in the plane. We define $A_s=A_{s-3}$ for all $s\\geq 4$. We construct a set of points $P_1,P_2,P_3,\\ldots$, such that $P_{k+1}$ is the image of $P_k$ under a rotation with center $A_{k+1}$ through angle $120^\\circ$ clockwise (for $k=0,1,2,\\ldots$). Prove that if $P_{1986}=P_0$, then the triangle $A_1A_2A_3$ is equilateral.\n"
@title "IMO 1986 P2"
# A sequence of clockwise rotations about three vertices
# The arcs show the first three rotations. The last image shares the dot P_0.

A_1 = (-3, 0)
A_2 = (3, 0)
P_0 = (-1.8, 4)
P_1 = rotate(P_0, A_1, -120)
P_2 = rotate(P_1, A_2, -120)
A_3 = intersect(perp_bisector(P_2, P_0), rotate(ray(P_2, P_0), P_2, -30))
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
v_3 = segment(A_3, P_0) [color=purple, dash=dashed]
# Compose the 662 blocks of three rotations.
t_1 = compose(rotate(A_3, -120), compose(rotate(A_2, -120), rotate(A_1, -120)))
t_2 = compose(t_1, t_1)
t_4 = compose(t_2, t_2)
t_8 = compose(t_4, t_4)
t_16 = compose(t_8, t_8)
t_32 = compose(t_16, t_16)
t_64 = compose(t_32, t_32)
t_128 = compose(t_64, t_64)
t_256 = compose(t_128, t_128)
t_512 = compose(t_256, t_256)
t = compose(t_512, compose(t_128, compose(t_16, compose(t_4, t_2))))
P_1986 = apply(t, P_0) [hidden]

claim dist(A_1, A_2) = dist(A_2, A_3)
claim dist(A_2, A_3) = dist(A_3, A_1)
