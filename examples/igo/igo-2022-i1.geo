@version 2
@writeup "## IGO 2022 Intermediate P1\n\nIn the figure below we have $AX = BY$. Prove that $\\angle XDA = \\angle CDY$.\n"
@title "IGO 2022 Intermediate P1"
# Three tangents and two equal lengths along one of them

O = (0, 0) [hidden]
Y = (0, 4) [label_angle=90]
ω = circle(O, Y) [color=blue]
name = text(rotate(Y, O, -135), "ω") [color=blue, label_angle=315, label_dist=12]
D = rotate(Y, O, 90)
A = intersect(tangent(D, ω), tangent(Y, ω)) [label_angle=90]
X = on(segment(A, Y), 9/20) [label_angle=90]
B = translate(X, A, Y) [label_angle=90]
C = intersect(ω, diameter_circle(B, O), other(Y))
ab = segment(A, B)
ad = segment(A, D)
bc = segment(B, C)
dx = segment(D, X) [color=teal]
dy = segment(D, Y) [color=teal]
dc = segment(D, C) [color=teal]
u = mark_segment(A, X)
v = mark_segment(B, Y)
r = mark_right(D, A, B)

claim ∠XDA = ∠CDY
