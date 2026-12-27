@version 2
@writeup "## Vietnam TST 2019 P3\n\nGiven an acute scalene triangle $ABC$ inscribed in circle $(O)$. Let $H$ be its orthocenter and $M$ be the midpoint of $BC$. Let $D$ lie on the opposite rays of $HA$ so that $BC=2DM$. Let $D'$ be the reflection of $D$ through line $BC$ and $X$ be the intersection of $AO$ and $MD$.\n\na) Show that $AM$ bisects $D'X$.\n\nb) Similarly, we define the points $E,F$ like $D$ and $Y,Z$ like $X$. Let $S$ be the intersection of tangent lines from $B,C$ with respect to $(O)$. Let $G$ be the projection of the midpoint of $AS$ to the line $AO$. Show that there exists a point with the same power to all the circles $(BEY),(CFZ),(SGO)$ and $(O)$.\n"
@title "Vietnam TST 2019 P3"
# A reflected point and the powers of four circles
# Source: https://artofproblemsolving.com/community/c6h1812776p12082777

# The optional power_circles layer includes W, the candidate for the equal powers in part (b).

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

B = (-4, 0)
C = (4, 0)
A = (-1.25, 9.375)
abc = polygon(A, B, C)

O = circumcenter(A, B, C) [label_angle=45, label_dist=8]
w = circle(O, A) [color=gray]
H = orthocenter(A, B, C) [label_angle=240, label_dist=11]
M = midpoint(B, C) [layers=part_a]
u_1 = diameter_circle(B, C) [color=gray, dash=dashed, layers=part_a]
D = intersect(ray(H, reflect(A, H)), u_1, opposite_side(A, line(B, C))) [label_angle=315, label_dist=11, layers=part_a]
D' = reflect(D, line(B, C)) [layers=part_a]
ad = segment(A, D) [layers=part_a]
ao = line(A, O) [color=blue]
md = line(M, D) [color=teal, layers=part_a]
X = intersect(ao, md) [layers=part_a]
dx = segment(D', X) [color=blue, layers=part_a]
am = line(A, M) [color=purple, layers=part_a]
J = midpoint(D', X) [color=purple, label="", layers=part_a]
N = midpoint(C, A) [hidden]
P = midpoint(A, B) [hidden]
E = intersect(ray(H, reflect(B, H)), circle(N, C), opposite_side(B, line(C, A))) [layers=part_b]
F = intersect(ray(H, reflect(C, H)), circle(P, A), opposite_side(C, line(A, B))) [layers=part_b]
Y = intersect(line(B, O), line(N, E)) [label_angle=90, label_dist=7, layers=part_b]
Z = intersect(line(C, O), line(P, F)) [label_angle=130, label_dist=9, layers=part_b]
be = segment(B, E) [color=gray, layers=part_b]
cf = segment(C, F) [color=gray, layers=part_b]
ey = segment(E, Y) [color=gray, layers=part_b]
fz = segment(F, Z) [color=gray, layers=part_b]
by = segment(B, Y) [color=gray, layers=part_b]
cz = segment(C, Z) [color=gray, layers=part_b]
S = pole(line(B, C), w) [layers=part_b]
bs = segment(B, S) [layers=part_b]
cs = segment(C, S) [layers=part_b]
T = midpoint(A, S) [label="", layers=part_b]
as = segment(A, S) [layers=part_b]
G = foot(T, ao) [label_angle=305, label_dist=21, layers=part_b]
tg = segment(T, G) [color=gray, layers=part_b]
# Show power_circles in part b to add all three circles to (O).
@layer power_circles [visible=false]
u = circumcircle(B, E, Y) [color=teal, layers=power_circles]
v = circumcircle(C, F, Z) [color=blue, layers=power_circles]
s = circumcircle(S, G, O) [color=purple, layers=power_circles]
W = radical_center(u, v, w) [color=purple, layers=power_circles]
a_1 = radical_axis(s, w) [hidden]
claim W on a_1
