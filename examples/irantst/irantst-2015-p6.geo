@version 2
@writeup "## Iran TST 2015 P6\n\nQuadrilateral $ABCD$ is both inscribed and circumscribed. Let $E$ be the intersection point of $AD$ and $BC$, $F$ the intersection point of $AB$ and $CD$, $S$ the intersection point of $AC$ and $BD$ and $O$ the circumcenter of quadrilateral $ABCD$. $E'$ and $F'$ are selected on $AB$ and $AD$ such that $\\angle BEE'=\\angle AEE'$ and $\\angle AFF'=\\angle DFF'$. Let $M$ be the midpoint of arc $BAD$ of the circumcircle of the quadrilateral and $X$ a point collinear with $O$ and $E'$ such that $\\dfrac{XA}{XB}=\\dfrac{EA}{EB}$. Also let $Y$ be a point collinear with $O$ and $F'$ such that $\\dfrac{YA}{YD}=\\dfrac{FA}{FD}$. Prove that the circle with diameter $OS$, the circumcircle of triangle $OAM$ and the circumcircle of triangle $OXY$ are co-axis.\n"
@title "Iran TST 2015 P6"
# Angle bisectors and three circles through the circumcenter
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 2, problem 6.

# 2015 Team Selection Test, p. 20.

# Show contacts in Layers to slide the first three tangency points.
@layer contacts [visible=false]
J = (0, 0) [hidden]
i = circle(J, 4) [color=gray]
T_1 = on(i, 234) [label="", layers=contacts]
T_2 = on(i, 349) [label="", layers=contacts]
T_3 = on(i, 71) [label="", layers=contacts]
T_4 = rotate(T_3, J, 180 - angle(T_1, J, T_2)) [label="", layers=contacts]
a = tangent(T_1, i) [hidden]
b = tangent(T_2, i) [hidden]
c = tangent(T_3, i) [hidden]
d = tangent(T_4, i) [hidden]
A = intersect(d, a)
B = intersect(a, b)
C = intersect(b, c)
D = intersect(c, d)
abcd = polygon(A, B, C, D)
E = intersect(d, b)
F = intersect(a, c)
S = intersect(line(A, C), line(B, D)) [label_angle=155, label_dist=12]
O = circumcenter(A, B, C) [label_angle=180, label_dist=20]
w = circle(O, A) [color=gray]
de = segment(D, E)
ce = segment(C, E)
af = segment(A, F)
df = segment(D, F)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
E' = intersect(bisector(A, E, B), segment(A, B)) [label_angle=190, label_dist=14]
F' = intersect(bisector(A, F, D), segment(A, D)) [label_angle=200, label_dist=7]
ee = segment(E, E') [color=blue, dash=dashed]
ff = segment(F, F') [color=teal, dash=dashed]
M = intersect(perp_bisector(B, D), w, same_side(A, line(B, D)))
P = intersect(ext_bisector(A, E, B), a) [hidden]
Q = intersect(ext_bisector(A, F, D), d) [hidden]
X = intersect(line(O, E'), diameter_circle(E', P), other(E'))
Y = intersect(line(O, F'), diameter_circle(F', Q), other(F')) [label_angle=132, label_dist=14]
ox = segment(O, X) [color=blue]
oy = segment(O, Y) [color=teal]
u = diameter_circle(O, S) [color=purple]
v = circumcircle(O, A, M) [color=blue]
z = circumcircle(O, X, Y) [color=teal]
