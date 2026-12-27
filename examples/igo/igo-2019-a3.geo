@version 2
@writeup "## IGO 2019 Advanced P3\n\nCircles $\\omega_1$ and $\\omega_2$ have centres $O_1$ and $O_2$, respectively. These two circles intersect at points $X$ and $Y$. $AB$ is common tangent line of these two circles such that $A$ lies on $\\omega_1$ and $B$ lies on $\\omega_2$. Let tangents to $\\omega_1$ and $\\omega_2$ at $X$ intersect $O_1O_2$ at points $K$ and $L$, respectively. Suppose that line $BL$ intersects $\\omega_2$ for the second time at $M$ and line $AK$ intersects $\\omega_1$ for the second time at $N$. Prove that lines $AM, BN$ and $O_1O_2$ concur.\n"
@title "IGO 2019 Advanced P3"
# A common tangent and the tangents at a crossing
# Drag X off the line of centres to vary both radii. Keep the tangents at X meeting that line and require two distinct cuts on each secant.

O_1 = (-2, 0)
O_2 = (2, 0)
X = (0.25124999999999975, 2.6799017589269947)
ω_1 = circle(O_1, X) [color=blue, label="ω_1", label_angle=270, label_dist=6]
ω_2 = circle(O_2, X) [color=teal, label="ω_2"]
Y = intersect(ω_1, ω_2, other(X)) [label_angle=260, label_dist=5]
A = tangent_point(ω_1, ω_2, same_side(Y, line(O_1, O_2)))
B = foot(O_2, tangent(A, ω_1))
ab = line(A, B) [color=gray]
g = line(O_1, O_2)
K = intersect(g, tangent(X, ω_1))
L = intersect(g, tangent(X, ω_2))
kx = segment(K, X) [color=blue]
lx = segment(L, X) [color=teal]
bl = line(B, L) [color=teal, dash=dashed]
ak = line(A, K) [color=blue, dash=dashed]
M = intersect(bl, ω_2, other(B)) [label_angle=200, label_dist=13]
N = intersect(ak, ω_1, other(A))
am = line(A, M) [color=purple]
bn = line(B, N) [color=purple]

claim concurrent(am, bn, g)
