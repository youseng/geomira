@version 2
@writeup "## Iran TST 2015 P13\n\nFrom a point $A$ outside circle $\\omega$, tangents $AS$ and $AT$ are drawn to the circle. Points $X$ and $Y$ are the midpoints of segments $AT$ and $AS$, respectively. Tangent $XR$ is drawn from point $X$ to the circle and $P$ and $Q$ are the midpoints of segments $XT$ and $XR$, respectively. If $XY$ and $PQ$ intersect each other at $K$, and $SX$ and $TK$ intersect at $L$, prove that $KRLQ$ is an inscribed quadrilateral.\n"
@title "Iran TST 2015 P13"
# Three tangents and four midpoints
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 1, problem 1.

# 2015 Team Selection Test, p. 21.

O = (0, 0) [label=""]
w = circle(O, 4) [color=gray, label="ω", label_angle=220, label_dist=22]
A = (0, 13)
S = tangent_point(A, w, orient(+))
T = tangent_point(A, w, orient(-))
sa = segment(S, A)
ta = segment(T, A)
X = midpoint(A, T)
Y = midpoint(A, S)
R = tangent_point(X, w, other(T)) [label_angle=105, label_dist=8]
xr = segment(X, R) [color=teal]
P = midpoint(X, T)
Q = midpoint(X, R)
K = intersect(line(X, Y), line(P, Q))
kx = segment(K, X) [color=blue]
kp = segment(K, P) [color=blue]
L = intersect(line(S, X), line(T, K))
sx = segment(S, X) [color=teal]
tk = segment(T, K) [color=teal]
v = circumcircle(K, R, L) [color=purple]

claim Q on v
