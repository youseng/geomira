@version 1
@title "The focus and the moving chord"
O = (0, 0) [label_angle=210]
F = (2, 0)
w = circle(O, 4) [color=gray]
P = on(w, 138) [color=orange]
m = perp_bisector(F, P) [color=teal]
r = segment(O, P)
X = intersect(m, r) [color=blue]
q = segment(X, F) [color=purple]
k = trace(X, P) [color=blue]
