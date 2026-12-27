@version 2
@writeup "## IMO 1967 P1\n\nLet $ABCD$ be a parallelogram with side lengths $AB=a$, $AD=1$, and with $\\angle BAD=\\alpha$. If $\\triangle ABD$ is acute, prove that the four circles of radius $1$ with centers $A,B,C,D$ cover the parallelogram if and only if\n\n$$a\\le\\cos\\alpha+\\sqrt{3}\\sin\\alpha.$$\n"
@title "IMO 1967 P1"
# Four unit circles centered at the vertices of a parallelogram
# Use interior B and D to vary a and α. Endpoints give right or collapsed triangles.

A = (-1, -0.5)
T = translate(A, (0, 0), (1, 0)) [hidden]
# D moves through the open unit quadrant. F and G give the two right-angle limits.
k = arc(T, rotate(T,A,45), rotate(T,A,90)) [hidden]
D = on(k, 69)
F = foot(D,A,T) [hidden]
G = intersect(line(A,T), perp(D,line(A,D))) [hidden]
B = on(segment(F,G), 0.5516442695276704)
C = translate(B, A, D)
ab = segment(A, B) [label="a", label_angle=270]
bc = segment(B, C)
cd = segment(C, D)
da = segment(D, A) [label="1", label_angle=160]
bd = segment(B, D) [color=gray, dash=dashed]
m = mark_angle(B, A, D) [label="α", label_dist=21]
u = circle(A, 1) [color=blue]
v = circle(B, 1) [color=teal]
w = circle(C, 1) [color=purple]
z = circle(D, 1) [color=orange]

# The two acute halves ABD and CDB have the same covering radius.
# Compare the sign of each excess, allowing equality.
reach = radius(circumcircle(A,B,D)) - 1
bound = dist(A,B) - dist(A,F) - sqrt(3)*dist(D,F)
