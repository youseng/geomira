@version 2
@writeup "## Iran TST 2021 P11\n\nPoint $X$ is chosen inside of a non-trapezoid quadrilateral $ABCD$ such that $\\angle AXD+\\angle BXC=180$. Suppose the angle bisector of $\\angle ABX$ meets the $D$-altitude of triangle $ADX$ at $K$, and the angle bisector of $\\angle DCX$ meets the $A$-altitude of triangle $ADX$ at $L$. Let $BK\\perp CX$ and $CL\\perp BX$. If the circumcenter of $ADX$ lies on the line $KL$, prove that $KL\\perp AD$.\n"
@title "Iran TST 2021 P11"
# Angle bisectors crossing two altitudes
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 2, problem 5.

# 2021 Team Selection Test, p. 15.

# The sliders set AB/CD and the cosine of angle BXC.
X = (0, 0)
U = (5, 0) [hidden]
t = param(7/10, 21/25, 4/5)
x = param(-53/100, -101/200, -51/100)
m = 1 + 2*x*(t + 2*x) / (t*t - 1)
n = 2 - 4*x*x - m
Y = homothety(U, X, x) [hidden]
V = intersect(perpendicular(Y, line(X, U)), circle(X, U), near(rotate(U, X, 90))) [hidden]
B = homothety(U, X, m*t)
C = homothety(V, X, n)
R = reflect(X, perpendicular(B, line(C, X))) [hidden]
S = reflect(X, perpendicular(C, line(B, X))) [hidden]
A = homothety(R, B, 1 / m) [label_angle=205, label_dist=8]
D = homothety(S, C, 1 / n) [label_angle=205, label_dist=8]
abcd = polygon(A, B, C, D)
ax = segment(A, X) [color=gray]
dx = segment(D, X) [color=gray]
bx = segment(B, X) [color=gray]
cx = segment(C, X) [color=gray]
K = intersect(bisector(A, B, X), perpendicular(D, line(A, X)))
L = intersect(bisector(D, C, X), perpendicular(A, line(D, X)))
bk = segment(B, K) [color=blue]
cl = segment(C, L) [color=blue]
dk = segment(D, K) [color=teal]
al = segment(A, L) [color=teal]
q = segment(K, foot(D, line(A, X))) [color=teal]
p = segment(L, foot(A, line(D, X))) [color=teal]
r = segment(X, foot(C, line(B, X))) [color=gray, dash=dashed]
s = segment(X, foot(B, line(C, X))) [color=gray, dash=dashed]
O = circumcenter(A, D, X) [label="", color=purple]
kl = line(K, L) [color=purple]

claim KL perp AD
