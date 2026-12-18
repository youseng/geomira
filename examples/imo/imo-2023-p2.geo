@version 2
@writeup "## IMO 2023 P2\n\nTake an acute triangle $ABC$ with $AB<AC$ and circumcircle $\\Omega$. Mark $S$ halfway along the arc from $C$ to $B$ that passes through $A$.\n\nDraw the perpendicular to $BC$ through $A$. It cuts $BS$ at $D$ and returns to $\\Omega$ at $E\\ne A$. Through $D$, draw a parallel to $BC$ and call its intersection with $BE$ the point $L$.\n\nThe circle $\\omega$ through $B,D,L$ meets $\\Omega$ a second time at $P\\ne B$.\n\nShow that the tangent at $P$ to $\\omega$ intersects $BS$ at a point on the internal bisector of $\\angle BAC$.\n"
@title "IMO 2023 P2"

A = (-11/5, 11/2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
S = intersect(perp_bisector(B, C), Ω, same_side(A, line(B, C)))
s = line(B, S) [color=gray]
h = perp(A, line(B, C)) [color=gray]
D = intersect(h, s)
E = intersect(h, Ω, other(A))
l = parallel(D, line(B, C)) [color=gray]
e = line(B, E) [color=gray]
L = intersect(l, e)
ω = circumcircle(B, D, L) [color=teal, label="ω"]
P = intersect(ω, Ω, other(B))
t = tangent(P, ω) [color=purple]
a = bisector(B, A, C) [color=purple]

claim t, BS, a concurrent
