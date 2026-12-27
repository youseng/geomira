@version 2
@writeup "## IMO 1974 P2\n\nIn the triangle $ABC$, prove that there is a point $D$ on side $AB$ such that $CD$ is the geometric mean of $AD$ and $DB$ if and only if\n\n$$\\sin A\\sin B\\le\\sin^2\\frac{C}{2}.$$\n"
@title "IMO 1974 P2"
# A geometric mean on one side of a triangle
# Drag C. Negative margin means no cut, zero gives a repeated cut, and positive margin gives two cuts.

A = (-5, -2)
B = (5, -2)
# Move C freely. The scalar margin determines whether AB meets the auxiliary circle.
# A negative margin means no D. A zero margin gives one repeated root.
C = (-1.7394745625774752, 2.061438060710879)
M = midpoint(A, B) [hidden]
N = midpoint(C, M) [hidden]
F = foot(N, A, B) [hidden]
r_2 = dist(A, B)*dist(A, B)/8 - dist(C, M)*dist(C, M)/4
margin = r_2 - dist(N, F)*dist(N, F)
k = circle(N, sqrt(r_2)) [hidden]
D = intersect(segment(A, B), k, along(+))
D_2 = reflect(D, F) [label="D₂", color=teal, label_angle=250, label_dist=12]
abc = polygon(A, B, C)
cd = segment(C, D) [color=blue, width=2]

cd_2 = segment(C, D_2) [color=teal, dash=dashed]
# The sign of the original trigonometric test is evaluated separately.
excess = sin(angle(B,A,C))*sin(angle(A,B,C)) - sin(angle(A,C,B)/2)*sin(angle(A,C,B)/2)
claim dist(C,D)*dist(C,D) = dist(A,D)*dist(D,B)
claim dist(C,D_2)*dist(C,D_2) = dist(A,D_2)*dist(D_2,B)
