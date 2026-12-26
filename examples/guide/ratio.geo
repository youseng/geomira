@version 1
@title "Circle of Apollonius"
command apollonius(A: point, B: point, k: number = 2) "Points X with XA = k·XB"
  P = divide(A, B, k / (1 + k))
  Q = divide(A, B, k / (k - 1))
  result c = diameter_circle(P, Q)
end
A = (-3, 0)
B = (1, 0)
c = apollonius(A, B, 2) [color=blue]
X = on(c, 54) [color=red]
u = segment(X, A)
v = segment(X, B)
