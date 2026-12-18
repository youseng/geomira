@version 2
@writeup "## ISL 2023 G1\n\nLet $ABCDE$ be a convex pentagon such that $\\angle ABC=\\angle AED=90^\\circ$. Suppose that the midpoint of $CD$ is the circumcentre of triangle $ABE$. Let $O$ be the circumcentre of triangle $ACD$.\n\nProve that line $AO$ passes through the midpoint of segment $BE$.\n"
@title "ISL 2023 G1"
# Two right angles in a pentagon

C = (4, 0)
D = (-4, 0)
A = (-1, 8)
M = midpoint(C, D)
w = circle(M, A) [color=teal]
B = intersect(w, diameter_circle(A, C), other(A))
E = intersect(w, diameter_circle(A, D), other(A))
q = polygon(A, B, C, D, E)
O = circumcenter(A, C, D)
N = midpoint(B, E) [color=blue]
s_1 = segment(B, E) [color=blue]
v = line(A, O) [color=purple]

claim A, O, N collinear
