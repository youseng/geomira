@version 2
@writeup "## Iran TST 2018 P18\n\nConsider quadrilateral $ABCD$ inscribed in circle $\\omega$. $P$ is the intersection point of $AC,BD$. Points $E,F$ lie on sides $AB,CD$ respectively such that $\\angle APE=\\angle DPF$. Circles $\\omega_1,\\omega_2$ are tangent to $\\omega$ at $X,Y$ respectively and also both tangent to the circumcircle of triangle $PEF$ at $P$. Prove that $$\\frac{EX}{EY}=\\frac{FX}{FY}.$$\n"
@title "Iran TST 2018 P18"
# Two circles tangent at the diagonal intersection
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Keep the quadrilateral convex with P internal and the two tangent circles distinct.

# Test 3, day 2, problem 6.

# 2018 Team Selection Test, p. 16.

O = (0, 0) [hidden]
w = circle(O, 4) [color=gray, label="ω"]
A = on(w, 125)
B = on(w, 236)
C = on(w, 324)
D = on(w, 51) [label_angle=70, label_dist=7]
abcd = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
P = intersect(ac, bd)
E = on(segment(A, B), 2/3)
F = intersect(reflect(ray(P, E), bisector(A, P, D)), segment(C, D))
ep = segment(E, P)
pf = segment(P, F)
u = circumcircle(P, E, F) [color=purple]
U = center(u) [hidden]
J = homothety(U, P, radius(w) / dist(P, U)) [hidden]
K = reflect(J, P) [hidden]
V = intersect(line(P, U), perp_bisector(O, J)) [hidden]
W = intersect(line(P, U), perp_bisector(O, K)) [hidden]
w_1 = circle(V, P) [color=blue, label="ω_1", label_angle=180, label_dist=8]
w_2 = circle(W, P) [color=teal, label="ω_2", label_angle=70, label_dist=15]
X = exsimilicenter(w, w_1)
Y = exsimilicenter(w, w_2)
ex = segment(E, X) [color=blue, dash=dashed]
fx = segment(F, X) [color=blue, dash=dashed]
ey = segment(E, Y) [color=teal, dash=dashed]
fy = segment(F, Y) [color=teal, dash=dashed]
