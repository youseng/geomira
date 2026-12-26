@version 2
@writeup "## IMO 1974 P2\n\nIn the triangle $ABC$, prove that there is a point $D$ on side $AB$ such that $CD$ is the geometric mean of $AD$ and $DB$ if and only if\n\n$$\\sin A\\sin B\\le\\sin^2\\frac{C}{2}.$$\n"
@title "IMO 1974 P2"
# A geometric mean on one side of a triangle

A = (-5, -2)
B = (5, -2)
D = on(segment(A, B), 3/5)
k = circle(D, sqrt(dist(A, D)*dist(D, B))) [hidden]
C = on(k, 124)
abc = polygon(A, B, C)
cd = segment(C, D) [color=blue, width=2]
