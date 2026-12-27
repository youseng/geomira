@version 2
@writeup "## ISL 2021 G5\n\nLet $ABCD$ be a cyclic quadrilateral whose sides have pairwise different lengths. Let $O$ be the circumcentre of $ABCD$. The internal angle bisectors of $\\angle ABC$ and $\\angle ADC$ meet $AC$ at $B_1$ and $D_1$, respectively. Let $O_B$ be the centre of the circle which passes through $B$ and is tangent to $AC$ at $D_1$. Similarly, let $O_D$ be the centre of the circle which passes through $D$ and is tangent to $AC$ at $B_1$. Assume that $BD_1\\parallel DB_1$.\n\nProve that $O$ lies on the line $O_BO_D$.\n"
@title "ISL 2021 G5"
# Variable diagonals
# Keep 0 < t₀ < 1 with t₀ ≠ 1/2 and −1 < p < 1. Use pairwise unequal side lengths and check the required parallelism.

# The intersecting chords give ac = bd. p is the cosine of their chosen angle.
s_0 = sqrt(20)
t_0 = param(0, 1, 0.43902914096755197)
p = param(-1, 1, 0.5069700460829493)
b = s_0*t_0/(1-t_0)
d = 20/b
q_0 = 20*p*(b-d)/(b*b+d*d)
a = sqrt(20+q_0*q_0)+q_0
c = 20/a
h = sqrt(1-p*p)
A = point(-a, 0)
C = point(c, 0)
B = point(b*p, -b*h)
D = point(-d*p, d*h)
O = circumcenter(A, B, C)
w = circle(O, A) [color=gray]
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

claim parallel(line(B,D_1), line(D,B_1))
claim O, O_B, O_D collinear
