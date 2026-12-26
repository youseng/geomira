@version 2
@writeup "## Iran TST 2018 P3\n\nIn triangle $ABC$ let $M$ be the midpoint of $BC$. Let $\\omega$ be a circle inside of $ABC$ and tangent to $AB,AC$ at $E,F$, respectively. The tangents from $M$ to $\\omega$ meet this circle at $P,Q$ such that $P$ and $B$ lie on the same side of $AM$. Lines $PM,BF$ cut each other at $X$, and $Y$ is the intersection of $QM,CE$. If $2PM=BC$, prove that $XY$ is tangent to $\\omega$.\n"
@title "Iran TST 2018 P3"
# Two equal tangent lengths from a midpoint
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 1, problem 3.

# 2018 Team Selection Test, p. 13.

B = (-4, 0)
C = (4, 0)
A = (-0.75, 6.75)
abc = polygon(A, B, C)

M = midpoint(B, C)
am = segment(A, M) [color=gray, dash=dashed]
a = dist(B, C)
b = dist(C, A)
c = dist(A, B)
t = (b + c - sqrt(2*a*a - (b-c)*(b-c))) / 2
E = homothety(B, A, t / c)
F = homothety(C, A, t / b) [label_angle=0, label_dist=10]
I = intersect(perpendicular(E, line(A, B)), perpendicular(F, line(A, C))) [hidden]
w = circle(I, E) [color=blue, label="ω", label_angle=205, label_dist=7]
P = tangent_point(M, w, same_side(B, line(A, M)))
Q = tangent_point(M, w, other(P))
mp = segment(M, P) [color=teal]
mq = segment(M, Q) [color=teal]
bf = segment(B, F) [color=gray]
ce = segment(C, E) [color=gray]
X = intersect(line(P, M), line(B, F)) [label_angle=255, label_dist=15]
Y = intersect(line(Q, M), line(C, E)) [label_angle=30, label_dist=10]
xy = segment(X, Y) [color=purple]

claim tangent(XY, w)
