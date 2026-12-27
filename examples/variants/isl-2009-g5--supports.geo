@version 2
@writeup "## ISL 2009 G5\n\nLet $P$ be a polygon that is convex and symmetric to some point $O$.\n\nProve that for some parallelogram $R$ satisfying $P\\subset R$ we have $\\frac{|R|}{|P|}\\le\\sqrt{2}$ where $|R|$ and $|P|$ denote the area of the sets $R$ and $P$, respectively.\n"
@title "ISL 2009 G5"
# Octagon and supports
# Keep the octagon convex and OU and OV nonparallel. Inspect quotient after changing either direction.

O = (0, 0)
A = (-4, -2)
B = (-2, -4)
C = (2, -4)
D = (4, -2)
E = reflect(A, O)
F = reflect(B, O)
G = reflect(C, O)
H = reflect(D, O)
P = polygon(A, B, C, D, E, F, G, H) [color=blue]
U = (5, 0) [color=gray]
V = (0, 5) [color=gray]
ou = segment(O, U) [color=gray, dash=dashed]
ov = segment(O, V) [color=gray, dash=dashed]

# For each direction, the furthest vertex determines both parallel support lines.
command greater(x: number, y: number)
  result m = (x + y + sqrt((x-y)*(x-y)))/2
end
command support(O, A, B, C, D, U)
  m = line(O, U)
  r = greater(dist(A, m), dist(B, m))
  s = greater(dist(C, m), dist(D, m))
  N = homothety(rotate(U, O, 90), O, greater(r, s)/dist(O, U))
  result h = parallel(N, m)
end
u = support(O, A, B, C, D, U) [hidden]
v = support(O, A, B, C, D, V) [hidden]
W = intersect(u, v)
X = intersect(u, reflect(v, O))
Y = reflect(W, O)
Z = reflect(X, O)
R = polygon(W, X, Y, Z) [color=teal, width=2]
quotient = area(R)/area(P)
