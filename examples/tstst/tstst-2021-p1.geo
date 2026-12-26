@version 2
@writeup "## USA TSTST 2021 P1\n\nLet $ABCD$ be a quadrilateral inscribed in a circle with center $O$. Points $X$ and $Y$ lie on sides $AB$ and $CD$, respectively. Suppose the circumcircles of $ADX$ and $BCY$ meet line $XY$ again at $P$ and $Q$, respectively. Show that $OP=OQ$.\n"
@title "USA TSTST 2021 P1"
# Two auxiliary circles through points on opposite sides
# Source: https://web.evanchen.cc/exams/TSTST-2021.pdf

O = (0, 0)
w = circle(O, 4) [color=gray]
A = on(w, 40)
B = on(w, 127)
C = on(w, 161)
D = on(w, 267)
t = polygon(A, B, C, D)
X = on(segment(A, B), 39/100)
Y = on(segment(C, D), 1/4)
u = circumcircle(A, D, X) [color=blue]
v = circumcircle(B, C, Y) [color=teal]
xy = line(X, Y)
P = intersect(xy, u, other(X))
Q = intersect(xy, v, other(Y))
op = segment(O, P) [color=purple]
oq = segment(O, Q) [color=purple]

claim OP = OQ
