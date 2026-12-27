@version 2
@writeup "## Vietnam TST 2024 P5\n\nLet incircle $(I)$ of triangle $ABC$ touch the sides $BC,CA,AB$ at $D,E,F$ respectively. Let $(O)$ be the circumcircle of $ABC$. Ray $EF$ meets $(O)$ at $M$. Tangents at $M$ and $A$ of $(O)$ meet at $S$. Tangents at $B$ and $C$ of $(O)$ meet at $T$. Line $TI$ meets $OA$ at $J$. Prove that $\\angle ASJ=\\angle IST$.\n"
@title "Vietnam TST 2024 P5"
# Tangents from two points and a contact chord
# Source: https://artofproblemsolving.com/community/c6h3286639p30284280

# Directed angles are taken modulo 180°. The ordinary-angle claim can fail for a valid placement.

B = (-4, 0)
C = (4, 0)
A = (-1.875, 10.875)
abc = polygon(A, B, C)

I = incenter(A, B, C)
i = incircle(A, B, C) [color=teal]
D = foot(I, line(B, C)) [label_angle=115, label_dist=7]
E = foot(I, line(C, A))
F = foot(I, line(A, B))

O = circumcenter(A, B, C)
w = circle(O, A) [color=gray]
M = intersect(ray(E, F), w, near(F))
em = segment(E, M) [color=teal]
S = intersect(tangent(M, w), tangent(A, w))
T = intersect(tangent(B, w), tangent(C, w))
sm = segment(S, M) [color=blue]
sa = segment(S, A) [color=blue]
tb = segment(T, B) [color=teal]
tc = segment(T, C) [color=teal]
J = intersect(line(T, I), line(O, A)) [label_angle=205, label_dist=7]
tj = segment(T, J) [color=gray, dash=dashed]
oa = segment(O, A) [color=gray, dash=dashed]
sj = segment(S, J) [color=blue]
si = segment(S, I) [color=purple]
st = segment(S, T) [color=purple]

claim angle(A, S, J) = angle(I, S, T)
α = dangle(A, S, J)
β = dangle(I, S, T)
g = rotate(line(S, A), S, β) [hidden]
claim J on g
