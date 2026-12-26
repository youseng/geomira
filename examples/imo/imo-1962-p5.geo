@version 2
@writeup "## IMO 1962 P5\n\nOn the circle $K$ there are given three distinct points $A,B,C$. Construct (using only straightedge and compasses) a fourth point $D$ on $K$ such that a circle can be inscribed in the quadrilateral thus obtained.\n"
@title "IMO 1962 P5"
# Three prescribed vertices on a circle

O = (0, 0) [hidden]
A = (-3.2, -2.4)
k = circle(O, A) [label="K", label_angle=45, label_dist=14, color=blue]
B = on(k, -32)
C = on(k, 66)
