@version 1
@title "Two conics with the same foci"
F = (-4, 0)
G = (4, 0)
P = (3, 12/5) [color=orange]
e = ellipse(F, G, P) [color=blue]
h = hyperbola(F, G, P) [color=teal]
a = segment(F, P) [color=gray, dash=dashed]
b = segment(G, P) [color=gray, dash=dashed]
t = tangent(P, e) [color=blue, dash=dashed]
u = tangent(P, h) [color=teal, dash=dashed]
claim on(P, e)
claim on(P, h)
claim perpendicular(t, u)
