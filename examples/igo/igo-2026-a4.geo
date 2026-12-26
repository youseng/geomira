@version 2
@writeup "## IGO 2026 Advanced P4\n\nLet $ABCD$ be a circumscribed quadrilateral. Circle $\\omega_1$ is tangent to the lines $AB$ and $CD$, is internally tangent to the circumcircle of triangle $ABD$, and does not intersect $AD$. Circle $\\omega_2$ is tangent to the lines $AD$ and $BC$, is internally tangent to the circumcircle of triangle $ABD$, and does not intersect $AB$. Prove that the radical axis of $\\omega_1$ and $\\omega_2$ passes through the midpoint of arc $BAD$.\n"
@title "IGO 2026 Advanced P4"
# The radical axis and the midpoint of arc BAD

# Show the contacts layer and slide the four points to vary the sides.
@layer contacts [visible=false]
I = (0, 0) [layers=contacts]
k = circle(I, 5) [layers=contacts]
U = on(k, 21) [layers=contacts]
V = on(k, 136) [layers=contacts]
W = on(k, 178) [layers=contacts]
T = on(k, 274) [layers=contacts]
a = tangent(U, k) [hidden]
b = tangent(V, k) [hidden]
c = tangent(W, k) [hidden]
d = tangent(T, k) [hidden]
K = intersect(a, c) [hidden]
L = intersect(b, d) [hidden]

A = intersect(d, a)
B = intersect(a, b)
C = intersect(b, c)
D = intersect(c, d)
q = polygon(A, B, C, D)
Γ = circumcircle(A, B, D) [color=gray]
O = circumcenter(A, B, D) [hidden]
R = dist(O, A)
r = dist(I, U)
# Each pair of tangents scales the incircle about its intersection.
# Choose internal contact with Γ and avoid the third side.
x = power(K, k)
z = power(K, Γ)
y = power(I, Γ) - z - x - r * r + 2 * R * r
s = (-y - sqrt(y * y - 4 * x * z))/(2 * x)
P = homothety(I, K, s) [hidden]
ω_1 = circle(P, s * r) [color=blue, label="ω_1", label_angle=22, label_dist=27]
f = power(L, k)
h = power(L, Γ)
g = power(I, Γ) - h - f - r * r + 2 * R * r
t = (-g - sqrt(g * g - 4 * f * h))/(2 * f)
Q = homothety(I, L, t) [hidden]
ω_2 = circle(Q, t * r) [color=teal, label="ω_2", label_angle=310, label_dist=29]
l = radical_axis(ω_1, ω_2) [color=purple]
M = intersect(Γ, perp_bisector(B, D), same_side(A, line(B, D))) [label=""]

claim M on l
