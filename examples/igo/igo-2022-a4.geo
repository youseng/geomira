@version 2
@writeup "## IGO 2022 Advanced P4\n\nLet $ABCD$ be a trapezoid with $AB\\parallel CD$. Its diagonals intersect at a point $P$. The line passing through $P$ parallel to $AB$ intersects $AD$ and $BC$ at $Q$ and $R$, respectively. Exterior angle bisectors of angles $DBA$, $DCA$ intersect at $X$. Let $S$ be the foot of $X$ onto $BC$. Prove that if quadrilaterals $ABPQ$, $CDQP$ are circumscribed, then $PR=PS$.\n"
@title "IGO 2022 Advanced P4"
# Exterior angle bisectors in a trapezoid with two incircles

# Show the parameters layer and slide U along AB to change the top base.
@layer parameters [visible=false]
A = (0, 0)
B = (8, 0)
U = on(ray(A, B), 9/20) [layers=parameters]
a = dist(A, B)
c = dist(A, U)
k = (a * a + c * c) * (a + c) / (a * a + a * c + c * c)
D = intersect(circle(A, k), circle(B, a + 2 * c - k), orient(+))
C = translate(D, A, U)
quad = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
P = intersect(ac, bd) [label_angle=155, label_dist=13]
m = parallel(P, line(A, B)) [hidden]
Q = intersect(m, line(A, D))
R = intersect(m, line(B, C))
qr = segment(Q, R)
I = intersect(bisector(Q, A, B), bisector(A, B, P)) [hidden]
J = intersect(bisector(P, C, D), bisector(C, D, Q)) [hidden]
u = circle(I, foot(I, line(A, B))) [color=teal]
v = circle(J, foot(J, line(C, D))) [color=teal]
X = intersect(ext_bisector(D, B, A), ext_bisector(D, C, A))
xb = segment(X, B) [color=blue]
xc = segment(X, C) [color=blue]
S = foot(X, line(B, C)) [label_angle=135]
xs = segment(X, S) [color=gray]
r = mark_right(X, S, B)
ps = segment(P, S) [color=purple]

claim PR = PS
