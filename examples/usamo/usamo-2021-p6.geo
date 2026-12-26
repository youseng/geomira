@version 2
@writeup "## USAMO 2021 P6\n\nLet $ABCDEF$ be a convex hexagon satisfying $\\overline{AB} \\parallel \\overline{DE}$, $\\overline{BC} \\parallel \\overline{EF}$, $\\overline{CD} \\parallel \\overline{FA}$, and\n\n$$\nAB \\cdot DE = BC \\cdot EF = CD \\cdot FA.\n$$\n\nLet $X$, $Y$, and $Z$ be the midpoints of $\\overline{AD}$, $\\overline{BE}$, and $\\overline{CF}$. Prove that the circumcenter of $\\triangle ACE$, the circumcenter of $\\triangle BDF$, and the orthocenter of $\\triangle XYZ$ are collinear.\n"
@title "USAMO 2021 P6"
# The midpoints of three diagonals of a hexagon
# Source: https://web.evanchen.cc/exams/USAMO-2021-notes.pdf#page=3

A = (-4, 0)
R = (-3, 0) [hidden]
α = param(16, 54, 20)
β = param(107, 157, 145)
k = param(2, 6, 4)
U = rotate(R, A, α) [hidden]
V = rotate(R, A, β) [hidden]
x = k*sin(β-α)
y = -k*sin(β)
z = k*sin(α)
p = (sqrt(16+x*x)+x)/2
q = (sqrt(16+y*y)+y)/2
r = (sqrt(16+z*z)+z)/2
B = divide(A, R, p)
C = translate(B, A, divide(A, U, q))
D = translate(C, A, divide(A, V, r))
E = translate(D, divide(A, R, 4/p), A)
F = translate(E, divide(A, U, 4/q), A)
h = polygon(A, B, C, D, E, F)
ad = segment(A, D) [color=gray]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
X = midpoint(A, D)
Y = midpoint(B, E)
Z = midpoint(C, F)
xyz = polygon(X, Y, Z) [color=teal]
@layer circles [visible=false]
u = circumcircle(A, C, E) [color=blue, layers=circles]
v = circumcircle(B, D, F) [color=teal, layers=circles]
P = circumcenter(A, C, E)
Q = circumcenter(B, D, F)
H = orthocenter(X, Y, Z)
pq = line(P, Q) [color=purple]

claim P, Q, H collinear
