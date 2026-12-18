@version 2
@writeup "## ISL 2021 G5\n\nLet $ABCD$ be a cyclic quadrilateral whose sides have pairwise different lengths. Let $O$ be the circumcentre of $ABCD$. The internal angle bisectors of $\\angle ABC$ and $\\angle ADC$ meet $AC$ at $B_1$ and $D_1$, respectively. Let $O_B$ be the centre of the circle which passes through $B$ and is tangent to $AC$ at $D_1$. Similarly, let $O_D$ be the centre of the circle which passes through $D$ and is tangent to $AC$ at $B_1$. Assume that $BD_1\\parallel DB_1$.\n\nProve that $O$ lies on the line $O_BO_D$.\n"
@title "ISL 2021 G5"
# Angle bisectors and circles tangent to a diagonal

O = (0, 0)
w = circle(O, 5) [color=gray]
A = on(w, 200)
B = on(w, 250)
C = on(w, 320)
# D is placed numerically. The constraints can change after dragging.
# Move D such that D on w and angle(B, D_1, C) = angle(D, B_1, A)
D = (4.567532899617166, 2.034119763169024)
q = polygon(A, B, C, D)
s_1 = segment(A, C) [color=gray]
B_1 = intersect(bisector(A, B, C), line(A, C))
D_1 = intersect(bisector(A, D, C), line(A, C))
s_2 = segment(B, B_1) [color=gray, dash=dashed]
s_3 = segment(D, D_1) [color=gray, dash=dashed]
O_B = intersect(perp_bisector(B, D_1), perp(D_1, line(A, C))) [color=blue]
O_D = intersect(perp_bisector(D, B_1), perp(B_1, line(A, C))) [color=teal]
u = circle(O_B, B) [color=blue]
z = circle(O_D, D) [color=teal]
s_4 = segment(B, D_1) [color=purple]
s_5 = segment(D, B_1) [color=purple]
m = line(O_B, O_D) [color=gray]

claim O, O_B, O_D collinear
