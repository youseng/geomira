@version 2
@writeup "## USAMO 2015 P2\n\nQuadrilateral $APBQ$ is inscribed in circle $\\omega$ with $\\angle P = \\angle Q = 90^\\circ$ and $AP = AQ < BP$. Let $X$ be a variable point on segment $\\overline{PQ}$. Line $AX$ meets $\\omega$ again at $S$ (other than $A$). Point $T$ lies on arc $AQB$ of $\\omega$ such that $\\overline{XT}$ is perpendicular to $\\overline{AX}$. Let $M$ denote the midpoint of chord $\\overline{ST}$. As $X$ varies on segment $\\overline{PQ}$, show that $M$ moves along a circle.\n"
@title "USAMO 2015 P2"
# A moving perpendicular and the midpoint of a chord
# Keep X inside the arc. The endpoint constructions cover the closed-arc interpretation separately.
# Source: https://web.evanchen.cc/exams/USAMO-2015-notes.pdf#page=2

A = (-4, 0)
B = (4, 0)
ω = diameter_circle(A, B) [color=blue, label="ω"]
P = on(ω, 116)
Q = reflect(P, line(A, B))
q = polygon(A, P, B, Q)
pq = segment(P, Q) [color=gray]
X = on(pq, 7/20)
h_0 = line(A, X) [hidden]
S = intersect(h_0, ω, other(A))
T = intersect(perp(X, h_0), ω, same_side(Q, line(A, B)))
ax = segment(A, S) [color=teal]
xt = segment(X, T) [color=teal]
st = segment(S, T) [color=purple]
M = midpoint(S, T)
a = mark_right(A, P, B)
b = mark_right(A, Q, B)
c = mark_right(A, X, T)
# Slide X along PQ to follow M.
