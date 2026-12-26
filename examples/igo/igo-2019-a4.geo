@version 2
@writeup "## IGO 2019 Advanced P4\n\nGiven an acute non-isosceles triangle $ABC$ with circumcircle $\\Gamma$. $M$ is the midpoint of segment $BC$ and $N$ is the midpoint of $\\widehat{BC}$ of $\\Gamma$ (the one that doesn't contain $A$). $X$ and $Y$ are points on $\\Gamma$ such that $BX\\parallel CY\\parallel AM$. Assume there exists point $Z$ on segment $BC$ such that circumcircle of triangle $XYZ$ is tangent to $BC$. Let $\\omega$ be the circumcircle of triangle $ZMN$. Line $AM$ meets $\\omega$ for the second time at $P$. Let $K$ be a point on $\\omega$ such that $KN\\parallel AM$, $\\omega_b$ be a circle that passes through $B$, $X$ and tangents to $BC$ and $\\omega_c$ be a circle that passes through $C$, $Y$ and tangents to $BC$. Prove that circle with center $K$ and radius $KP$ is tangent to 3 circles $\\omega_b$, $\\omega_c$ and $\\Gamma$.\n"
@title "IGO 2019 Advanced P4"
# Parallel chords, a median and three tangencies

B = (-4, 0)
C = (4, 0)
A = (-2.7, 6)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
M = midpoint(B, C) [label_angle=95, label_dist=27]
N = intersect(Γ, perp_bisector(B, C), opposite_side(A, line(B, C)))
am = line(A, M) [color=gray, dash=dashed]
X = intersect(Γ, parallel(B, am), other(B)) [label_angle=200, label_dist=11]
Y = intersect(Γ, parallel(C, am), other(C))
bx = segment(B, X) [color=gray]
cy = segment(C, Y) [color=gray]
T = intersect(line(X, Y), line(B, C)) [hidden]
Z = intersect(segment(B, C), circle(T, sqrt(power(T, Γ))), near(M))
u = circumcircle(X, Y, Z) [color=gray, dash=dashed]
ω = circumcircle(Z, M, N) [color=teal, label="ω"]
P = intersect(am, ω, other(M))
K = intersect(parallel(N, am), ω, other(N))
kn = segment(K, N) [color=teal]
ω_b = circle(intersect(perp(B, line(B, C)), perp_bisector(B, X)), B) [color=orange, label="ω_b", label_angle=25, label_dist=18]
ω_c = circle(intersect(perp(C, line(B, C)), perp_bisector(C, Y)), C) [color=orange, label="ω_c"]
v = circle(K, P) [color=purple, width=2]
kp = segment(K, P) [color=purple]

claim tangent(v, ω_b)
claim tangent(v, ω_c)
claim tangent(v, Γ)
