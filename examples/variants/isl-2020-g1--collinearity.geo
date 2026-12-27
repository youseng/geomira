@version 2
@writeup "## ISL 2020 G1\n\nLet $ABC$ be an isosceles triangle with $BC=CA$, and let $D$ be a point inside side $AB$ such that $AD<DB$. Let $P$ and $Q$ be two points inside sides $BC$ and $CA$, respectively, such that $\\angle DPB=\\angle DQA=90^\\circ$. Let the perpendicular bisector of $PQ$ meet line segment $CQ$ at $E$, and let the circumcircles of triangles $ABC$ and $CPQ$ meet again at point $F$, different from $C$. Suppose that $P,E,F$ are collinear.\n\nProve that $\\angle ACB=90^\\circ$.\n"
@title "ISL 2020 G1"
# Solve the collinearity condition
# Move D strictly inside AM. The signed area of PEF determines the height of C. Check both feet, E on CQ and P, E, F collinear before looking at the angle.

A = (-4, 0)
B = (4, 0)
M = midpoint(A, B) [hidden]
D = on(segment(A, M), 1/2)
d = dist(D, M) / dist(B, M)

# In coordinates with A = (-1,0), B = (1,0), C = (0,h), D = (-d,0),
# write s = h² and divide vertical coordinates by h. The formulas use
# projection for P, the bisector for E and the radical axis for F.
# Clearing the denominators of det(E-P,F-P) leaves a quadratic in s.
command determinant(d: number, s: number)
  u = 1+s
  v = 1+d*d*s
  p = (s-d)/u
  q = (1+d)/u
  x = -d/(1+d)
  y = 1/(1+d)
  j = -d*u/v
  k = 1+d*j
  result f = ((x-p)*(k-q)-(y-q)*(j-p))*u*v
end

# Evaluate the polynomial at three distinct arguments and take its positive root.
c = determinant(d, 0)
r = determinant(d, 2)
a = (determinant(d, 4)-2*r+c)/8
b = (r-c)/2-2*a
s = (sqrt(b*b-4*a*c)-b)/(2*a)
C = divide(M, rotate(B, M, 90), sqrt(s))
abc = polygon(A, B, C)
P = foot(D, B, C)
Q = foot(D, C, A)
s_1 = segment(D, P) [color=teal]
s_2 = segment(D, Q) [color=teal]
s_3 = segment(P, Q) [color=gray]
m = perp_bisector(P, Q) [color=gray]
E = intersect(m, segment(C, Q))
u = circumcircle(A, B, C) [color=blue]
v = circumcircle(C, P, Q) [color=teal]
F = intersect(u, v, other(C))
z = line(P, F) [color=purple]

claim collinear(P, E, F)
claim ∠ACB = 90°
