@version 2
@writeup "## ISL 2009 G5\n\nLet $P$ be a polygon that is convex and symmetric to some point $O$.\n\nProve that for some parallelogram $R$ satisfying $P\\subset R$ we have $\\frac{|R|}{|P|}\\le\\sqrt{2}$ where $|R|$ and $|P|$ denote the area of the sets $R$ and $P$, respectively.\n"
@title "ISL 2009 G5"
# A centrally symmetric polygon in a parallelogram
# Keep the hexagon convex. In Objects check coverage ≤ 1 for containment, then compare quotient with √2.

O = (0, 0)
A = (-4, -2)
B = (-1.5, -3)
C = (3, -2)
D = reflect(A, O)
E = reflect(B, O)
F = reflect(C, O)
P = polygon(A, B, C, D, E, F) [color=blue]
U = (-4.4, -3.1)
V = (3.2, -3.1)
W = reflect(U, O)
X = reflect(V, O)
R = polygon(U, V, W, X) [color=teal]

# Symmetry makes the opposite supports equally distant from O.
# Measure each pair of sides against all three antipodal vertex pairs.
command greater(x: number, y: number)
  result m = (x + y + sqrt((x-y)*(x-y)))/2
end
command span(O, A, B, C, U, V)
  m = parallel(O, line(U, V))
  result h = greater(greater(dist(A, m), dist(B, m)), dist(C, m))/dist(O, line(U, V))
end
coverage = greater(span(O, A, B, C, U, V), span(O, A, B, C, V, W))
quotient = area(R)/area(P)
