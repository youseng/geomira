@version 2
@writeup "## Iran TST 2023 P2\n\nGiven a cyclic quadrilateral $ABCD$ with circumcenter $O$. Let $E$ be the intersection of $AD$ and $BC$, and $F$ be the intersection of $AC$ and $BD$. Circle $\\omega$ is tangent to $BD$ and $AC$. $QP$ is a diameter of $\\omega$ such that $F$ is the orthocenter of triangle $QEP$. Prove that $EO$ passes through the center of $\\omega$.\n"
@title "Iran TST 2023 P2 · Project along both diagonals"
@layer radii [visible=false]
@layer coords [visible=false]
@layer projections [visible=false]
@layer sides [visible=false]
@layer result [visible=false]
@view start [layers=main,-radii,-coords,-projections,-sides,-result] [ask="Name the small center U. Since F is the orthocenter, which dot product encodes the radius r of ω?"] [note="Take F as origin. Write P = U+v and Q = U−v with |v| = r. The altitude EF is perpendicular to PQ, so E·v = 0. The other altitude gives P·(E−Q) = 0. Hence U·E = P·Q = |U|²−r²."]
@view touch [layers=main,radii,-coords,-projections,-sides,-result] [ask="Choose unit directions i,j along AC,BD toward the contact points. What are the two scalar projections of U?"] [note="The right triangles to the contacts have equal leg w = √(|U|²−r²) > 0 from F. Thus U·i = U·j = w. Write E = xi+yj. The previous identity becomes (x+y)w = w², or w = x+y."]
@view goal [layers=main,-radii,coords,-projections,-sides,-result] [ask="Put t = i·j. Compute the ordered pair of projections of U−E onto i,j. What must the projections of O−E satisfy?"] [note="The pair is (w−x−ty,w−tx−y) = (1−t)(y,x). Projections on two nonparallel directions form an invertible linear map. Thus collinearity follows if x(O−E)·i = y(O−E)·j. This remains valid when a coordinate is zero."]
@view chords [layers=main,-radii,-coords,projections,-sides,-result] [ask="Write A = ai, C = ci, B = bj, D = dj with signed coefficients. Use the two chord midpoints to remove O."] [note="The perpendicular bisectors give 2O·i = a+c and 2O·j = b+d. Expand the previous target. Both sides contain −2txy, leaving x(a+c)−y(b+d) = 2(x²−y²)."]
@view sides [layers=main,-radii,coords,-projections,sides,-result] [ask="Intersecting chords give ac = bd = p. What do the two intercept equations for AD and BC say after multiplying by p?"] [note="Since E lies on both lines, x/a+y/d = 1 and x/c+y/b = 1. Multiplying by p gives cx+by = p and ax+dy = p. Addition yields x(a+c)+y(b+d) = 2p. We also need their product form."]
@view finish [layers=main,-radii,-coords,-projections,sides,result] [ask="Multiply x = a(1−y/d) and x = c(1−y/b). How does this recover the difference in the target?"] [note="Since ac = bd, x² = (d−y)(b−y), so x²−y² = p−y(b+d). Twice this equals x(a+c)−y(b+d) by the sum identity. Hence the two pairs of projections are proportional, proving E,U,O collinear for either bisector."]
# A diameter and the orthocenter of an auxiliary triangle
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Exam 1, problem 2.

# 2023 Team Selection Test, p. 13.

O = (0, 0)
w = circle(O, 4) [color=gray]
A = on(w, 109)
B = on(w, 230)
C = on(w, 319) [label_angle=105, label_dist=5]
D = on(w, 359) [label_angle=120, label_dist=9]
abcd = polygon(A, B, C, D)
E = intersect(line(A, D), line(B, C))
de = segment(D, E)
ce = segment(C, E)
ac = line(A, C) [color=gray]
bd = line(B, D) [color=gray]
F = intersect(ac, bd)
H = foot(E, bisector(A, F, B)) [hidden]
T = foot(H, ac) [hidden]
k = dist(F, H) / dist(F, T)
U = homothety(H, F, k*k) [label="U", color=teal]
u = circle(U, dist(U, ac)) [color=teal, label="ω"]
g = perpendicular(U, line(E, F)) [hidden]
Q = intersect(u, g, same_side(C, line(E, F)))
P = intersect(u, g, other(Q))
qep = polygon(Q, E, P) [color=blue]
eo = line(E, O) [color=purple, layers=result]
ef = segment(E, F) [color=gray, dash=dashed]

L = foot(U, ac) [color=orange, layers=radii]
N = foot(U, bd) [color=orange, layers=radii]
ul = segment(U, L) [color=orange, layers=radii]
un = segment(U, N) [color=orange, layers=radii]
fu = segment(F, U) [color=blue, layers=radii]

G = intersect(parallel(E, bd), ac) [color=orange, layers=coords]
J = intersect(parallel(E, ac), bd) [color=orange, layers=coords]
eij = polygon(F, G, E, J) [color=orange, layers=coords]

M = midpoint(A, C) [color=blue, label_angle=90, label_dist=5, layers=projections]
W = midpoint(B, D) [color=teal, label_angle=335, label_dist=5, layers=projections]
om = segment(O, M) [color=blue, layers=projections]
ow = segment(O, W) [color=teal, layers=projections]

ae = segment(A, E) [color=orange, layers=sides]
be = segment(B, E) [color=orange, layers=sides]
