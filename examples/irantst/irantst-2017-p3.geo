@version 2
@writeup "## Iran TST 2017 P3\n\nIn triangle $ABC$ let $I_a$ be the $A$-excenter. Let $\\omega$ be an arbitrary circle that passes through $A$ and $I_a$ and intersects the extensions of sides $AB$ and $AC$ (extended from $B$ and $C$) at $X$ and $Y$, respectively. Let $S$ and $T$ be points on segments $I_aB$ and $I_aC$, respectively, such that $\\angle AXI_a=\\angle BTI_a$ and $\\angle AYI_a=\\angle CSI_a$. Suppose that lines $BT$ and $CS$ intersect at $K$, and lines $KI_a$ and $TS$ intersect at $Z$. Prove that $X,Y,Z$ are collinear.\n"
@title "Iran TST 2017 P3"
# An excenter and two equal-angle constructions
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Keep A–B–X and A–C–Y in order and both named ordinary-angle conditions.

# Test 1, day 1, problem 3.

# 2017 Team Selection Test, p. 13.

B = (-4, 0)
C = (4, 0)
A = (-3.5, 3)
abc = polygon(A, B, C)

I_a = excenter(A, B, C)
# In Layers, show the center to move ω along the perpendicular bisector.
@layer center_control [visible=false]
O = on(perp_bisector(A, I_a), 1/7) [label="", color=gray, layers=center_control]
w = circle(O, A) [color=gray, label="ω"]
X = intersect(ray(A, B), w, other(A))
Y = intersect(ray(A, C), w, other(A))
bx = segment(B, X)
cy = segment(C, Y)
xi = segment(X, I_a) [color=gray, dash=dashed]
yi = segment(Y, I_a) [color=gray, dash=dashed]
bi = segment(B, I_a) [color=gray]
ci = segment(C, I_a) [color=gray]
T = intersect(parallel(B, rotate(line(I_a, C), I_a, -angle(A, X, I_a))), segment(I_a, C))
S = intersect(parallel(C, rotate(line(I_a, B), I_a, angle(A, Y, I_a))), segment(I_a, B))
bt = segment(B, T) [color=blue]
cs = segment(C, S) [color=teal]
K = intersect(bt, cs)
ki = segment(K, I_a) [color=purple]
ts = segment(T, S) [color=purple]
Z = intersect(ki, ts) [label_angle=245, label_dist=8]
xy = segment(X, Y) [color=blue, dash=dashed]

claim XYZ collinear
