@version 2
@writeup "## IGO 2020 Advanced P5\n\nConsider an acute-angled triangle $\\triangle ABC$ ($AC>AB$) with its orthocenter $H$ and circumcircle $\\Gamma$. Points $M$ and $P$ are the midpoints of the segments $BC$ and $AH$, respectively. The line $\\overline{AM}$ meets $\\Gamma$ again at $X$ and point $N$ lies on the line $\\overline{BC}$ so that $\\overline{NX}$ is tangent to $\\Gamma$. Points $J$ and $K$ lie on the circle with diameter $MP$ such that $\\angle AJP=\\angle HNM$ ($B$ and $J$ lie on the same side of $\\overline{AH}$) and circle $\\omega_1$, passing through $K$, $H$, and $J$, and circle $\\omega_2$, passing through $K$, $M$, and $N$, are externally tangent to each other. Prove that the common external tangents of $\\omega_1$ and $\\omega_2$ meet on the line $\\overline{NH}$.\n"
@title "IGO 2020 Advanced P5"
# The external tangents of two touching circles
# Keep the triangle acute with AB < AC. Check the angle and side of J before comparing tangents.

B = (-4, 0)
C = (4, 0)
A = (-2.7, 5.5)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
H = orthocenter(A, B, C) [label_angle=315]
M = midpoint(B, C) [label_angle=20, label_dist=16]
P = midpoint(A, H) [label_angle=170, label_dist=21]
ah = segment(A, H) [color=gray]
X = intersect(line(A, M), Γ, other(A))
ax = segment(A, X) [color=gray]
N = intersect(line(B, C), tangent(X, Γ))
cn = segment(C, N) [color=gray]
nx = segment(N, X) [color=blue]
u = diameter_circle(M, P) [color=gray, dash=dashed]
mp = segment(M, P) [color=gray, dash=dashed]
D = foot(A, B, C) [hidden]
J = intersect(u, diameter_circle(D, H), other(D)) [label_angle=170, label_dist=15]
aj = segment(A, J) [color=gray]
pj = segment(P, J) [color=gray]
K = foot(P, A, M) [label_angle=331, label_dist=11]
ω_1 = circumcircle(K, H, J) [color=teal, label="ω_1", label_angle=165, label_dist=11]
ω_2 = circumcircle(K, M, N) [color=purple, label="ω_2"]
t_1 = tangent(ω_1, ω_2, along(-), orient(+))
t_2 = tangent(ω_1, ω_2, along(-), orient(-))
nh = line(N, H) [color=gray]
T = intersect(t_1, t_2) [label=""]

claim concurrent(t_1, t_2, nh)

assume acute(A, B, C)
assume AB < AC
