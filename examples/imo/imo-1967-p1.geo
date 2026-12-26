@version 2
@writeup "## IMO 1967 P1\n\nLet $ABCD$ be a parallelogram with side lengths $AB=a$, $AD=1$, and with $\\angle BAD=\\alpha$. If $\\triangle ABD$ is acute, prove that the four circles of radius $1$ with centers $A,B,C,D$ cover the parallelogram if and only if\n\n$$a\\le\\cos\\alpha+\\sqrt{3}\\sin\\alpha.$$\n"
@title "IMO 1967 P1"
# Four unit circles centered at the vertices of a parallelogram
# Drag B to vary a and D to vary α.

A = (-1, -0.5)
T = translate(A, (0, 0), (1, 0)) [hidden]
B = on(segment(homothety(T, A, 3/5), homothety(T, A, 9/4)), 2/3)
k = arc(rotate(T, A, 64), rotate(T, A, 75), rotate(T, A, 86)) [hidden]
D = on(k, 69)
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
