@version 2
@writeup "## Iran TST 2021 P1\n\nConsider an acute scalene triangle $ABC$ with circumcircle $\\Gamma$. The external angle bisector of $\\angle BAC$ meets $BC$ at $X$. Lines $\\ell_b$ and $\\ell_c$ are tangent lines from $B$ and $C$ to $\\Gamma$. A line passes through $X$ and intersects $\\ell_b$ and $\\ell_c$ at points $Y$ and $Z$, such that $X,Y$ and $Z$ lie on this order. Suppose that the circumcircle of triangles $AYB$ and $AZC$ intersect at $N$, for the second time. If $D$ is the intersection point of $\\ell_b$ and $\\ell_c$, show that $ND$ is the angle bisector of $\\angle YNZ$.\n"
@title "Iran TST 2021 P1"
# Three lines meeting a pair of tangents
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Equal distances test both bisector lines. If Y and Z are on the same side of ND, the bisector is external and the ordinary-angle claim can fail.

# Test 1, day 1, problem 1.

# 2021 Team Selection Test, p. 13.

B = (-4, 0)
C = (4, 0)
A = (-3, 6.25)
abc = polygon(A, B, C)

w = circumcircle(A, B, C) [color=gray, label="Γ"]
X = intersect(ext_bisector(B, A, C), line(B, C))
xa = segment(X, A) [color=gray]
xb = segment(X, B)
l_b = tangent(B, w) [color=blue, label="ℓ_b", label_angle=210, label_dist=23]
l_c = tangent(C, w) [color=teal]
Y = on(l_b, -7/8) [label_angle=225, label_dist=8]
Z = intersect(line(X, Y), l_c)
xz = segment(X, Z)
u = circumcircle(A, Y, B) [color=blue]
v = circumcircle(A, Z, C) [color=teal]
N = intersect(u, v, other(A))
D = intersect(l_b, l_c)
dc = segment(D, C) [color=teal, label="ℓ_c", label_angle=0, label_dist=15]
yn = segment(Y, N) [color=gray, dash=dashed]
zn = segment(Z, N) [color=gray, dash=dashed]
nd = line(N, D) [color=purple]
H = reflect(D, N) [hidden]

claim angle(Y, N, H) = angle(H, N, Z)
D_1 = foot(D, N, Y) [hidden]
D_2 = foot(D, N, Z) [hidden]
claim dist(D, D_1) = dist(D, D_2)
