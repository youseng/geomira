@version 2
@writeup "## USA TST 2019 P6\n\nLet $ABC$ be a triangle with incenter $I$, and let $D$ be a point on line $BC$ satisfying $\\angle AID=90^\\circ$. Let the excircle of triangle $ABC$ opposite the vertex $A$ be tangent to $\\overline{BC}$ at point $A_1$. Define points $B_1$ on $\\overline{CA}$ and $C_1$ on $\\overline{AB}$ analogously, using the excircles opposite $B$ and $C$, respectively. Prove that if quadrilateral $AB_1A_1C_1$ is cyclic, then $\\overline{AD}$ is tangent to the circumcircle of $\\triangle DB_1C_1$.\n"
@title "USA TST 2019 P6"
# Both excircle orders
# Choose 0 < t < 1 except 1/2. At the midpoint the line determining D is parallel to BC. Keep all three contacts.
# Source: https://web.evanchen.cc/exams/IMO-2019-TST.pdf

@layer excircles [visible=false]
B = (-4, 0)
C = (4, 0)
t = param(0, 1, 0.28125)
a = dist(B, C)
y = t*a
z = a-y
k = (y*y+z*z)/a
x = (sqrt(k*k+4*y*z)-k)/2
A = intersect(circle(B, x+y), circle(C, x+z), orient(+))
abc = polygon(A, B, C)
I = incenter(A, B, C)
D = intersect(line(B, C), perp(I, line(A, I)))
ai = segment(A, I) [color=gray]
di = segment(D, I) [color=gray]
db = segment(D, B) [color=gray]
m = mark_right(A, I, D)
J = excenter(A, B, C) [layers=excircles]
K = excenter(B, C, A) [layers=excircles]
L = excenter(C, A, B) [layers=excircles]
A_1 = foot(J, B, C)
B_1 = foot(K, C, A)
C_1 = foot(L, A, B) [label_angle=45]
r = circle(J, A_1) [color=gray, layers=excircles]
s = circle(K, B_1) [color=gray, layers=excircles]
v = circle(L, C_1) [color=gray, layers=excircles]
w = circumcircle(A, B_1, C_1) [color=teal]
u = circumcircle(D, B_1, C_1) [color=blue]
ad = segment(A, D) [color=purple]

claim tangent(AD, u)
