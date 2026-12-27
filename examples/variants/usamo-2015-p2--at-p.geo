@version 2
@writeup "## USAMO 2015 P2\n\nQuadrilateral $APBQ$ is inscribed in circle $\\omega$ with $\\angle P = \\angle Q = 90^\\circ$ and $AP = AQ < BP$. Let $X$ be a variable point on segment $\\overline{PQ}$. Line $AX$ meets $\\omega$ again at $S$ (other than $A$). Point $T$ lies on arc $AQB$ of $\\omega$ such that $\\overline{XT}$ is perpendicular to $\\overline{AX}$. Let $M$ denote the midpoint of chord $\\overline{ST}$. As $X$ varies on segment $\\overline{PQ}$, show that $M$ moves along a circle.\n"
@title "USAMO 2015 P2"
# Arc endpoint P
# If the endpoints of the arc are included, set X = P. Check the remaining cut and the perpendicularity separately.
# Source: https://web.evanchen.cc/exams/USAMO-2015-notes.pdf#page=2

A = (-4, 0)
B = (4, 0) [label="B=T"]
ω = diameter_circle(A, B) [color=blue, label="ω"]
P = on(ω, 116)
Q = reflect(P, line(A, B))
q = polygon(A, P, B, Q)
pq = segment(P, Q) [color=gray]
X = on(pq, 0) [label="X=S=P"]
S = intersect(line(A, X), ω, other(A)) [hidden]
T = intersect(perp(X, line(A, X)), ω, far_from(X)) [hidden]
ax = segment(A, S) [color=teal]
xt = segment(X, T) [color=teal]
st = segment(S, T) [color=purple]
M = midpoint(S, T)
a = mark_right(A, P, B)
b = mark_right(A, Q, B)
c = mark_right(A, X, T)
# This is an endpoint case.
