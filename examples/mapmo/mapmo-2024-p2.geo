@version 2
@writeup "## Malaysian APMO Camp Selection Test 2024 P2\n\nLet $k>1$. Fix a circle $\\omega$ with center $O$ and radius $r$, and fix a point $A$ with $OA=kr$.\n\nLet $AB$, $AC$ be tangents to $\\omega$. Choose a variable point $P$ on the minor arc $BC$ in $\\omega$. Lines $AB$ and $CP$ intersect at $X$ and lines $AC$ and $BP$ intersect at $Y$. The circles $(BPX)$ and $(CPY)$ meet at another point $Z$.\n\nProve that the line $PZ$ always passes through a fixed point except for one value of $k>1$, and determine this value.\n"
@title "Malaysian APMO Camp Selection Test 2024 P2"
# Tangents and a variable point on the minor arc
# Slide A outwards for k > 1. Hold A and the circle fixed, then move P strictly inside the minor arc BC.
# Source: https://artofproblemsolving.com/community/c6h3262788p29991267

O = (0, 0) [label_angle=310, label_dist=10]
r = 4
ω = circle(O, r) [color=gray]
S = on(ω, 30) [hidden]
A = on(ray(S, reflect(O, S)), 1.2)
k = ratio(O, A, O, S)
B = tangent_point(A, ω, orient(+))
C = tangent_point(A, ω, other(B))
name = text(rotate(C, O, 80), "ω") [color=gray, label_angle=174, label_dist=16]
ab = segment(A, B)
ac = segment(A, C)
P = on(arc(B, S, C), 46) [label_angle=180, label_dist=18]
X = intersect(line(A, B), line(C, P))
Y = intersect(line(A, C), line(B, P))
cx = segment(C, X) [color=teal]
by = segment(B, Y) [color=blue]
u = circumcircle(B, P, X) [color=blue]
v = circumcircle(C, P, Y) [color=teal]
Z = intersect(u, v, other(P))
pz = line(P, Z) [color=purple]
